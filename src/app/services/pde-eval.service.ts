import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, catchError } from 'rxjs';

/** JSON 文件的行结构 */
export interface PDENNEvalRow {
  Model: string;
  Category?: string;
  Tasks: string;
  Metric: string;   // L2RE / Max Error / 训练时间 / 推理时间 / 收敛时间
  data: number;
}

/** JSON 顶层结构 */
export interface PDENNEvalFile {
  resultData: PDENNEvalRow[];
}

/** 详情页表格行（已聚合好一行一个 Task） */
export interface TaskRow {
  task: string;
  L2RE?: number;      // 越低越好
  MaxError?: number;  // 越低越好
  trainTime?: number; // s
  inferTime?: number; // s
  convTime?: number;  // s
}

/** getModelEval 返回结构 */
export interface ModelEvalResponse {
  rows: PDENNEvalRow[];
  tasksOrder: string[];
  category?: string;
}

@Injectable({ providedIn: 'root' })
export class PdeEvalService {
  constructor(private http: HttpClient) {}

  /**
   * 读取 JSON 文件
   * - 新规则：assets/<key>.json（默认 key='pdenn' => assets/pdenn.json）
   * - 兼容回退：assets/PDENNEval.<key>.json -> assets/PDENNEval.json
   */
  loadFile(datasetKey: string = 'pdenn'): Observable<PDENNEvalFile> {
    const key = (datasetKey || 'pdenn').trim().toLowerCase();

    const primary = `assets/${key}.json`;                        // 新规则
    const legacyWithKey = `assets/PDENNEval.${key}.json`;        // 旧：带 key
    const legacyDefault = `assets/PDENNEval.json`;               // 旧：默认

    return this.http.get<PDENNEvalFile>(primary).pipe(
      catchError(() => this.http.get<PDENNEvalFile>(legacyWithKey)),
      catchError(() => this.http.get<PDENNEvalFile>(legacyDefault))
    );
  }

  /**
   * 按“模型名”获取该模型的所有记录
   * - 名称归一：去括号、去空格、小写
   * - 可指定数据集 key（默认 'pdenn'）
   */
  getModelEval(modelName: string, datasetKey: string = 'pdenn'): Observable<ModelEvalResponse> {
    const keyName = this.canon(modelName);
    return this.loadFile(datasetKey).pipe(
      map(file => {
        const all = file?.resultData || [];
        const rows = all.filter(r => this.canon(r.Model) === keyName);
        const taskSet = new Set(rows.map(r => r.Tasks).filter(Boolean));
        const tasksOrder = Array.from(taskSet).sort(this.taskSorter);
        const category = rows.find(r => !!r.Category)?.Category;
        return { rows, tasksOrder, category };
      })
    );
  }

  /** 把原始行聚合成“任务一行”的表格（数值取平均） */
  toTaskTable(rows: PDENNEvalRow[], tasksOrder: string[]): TaskRow[] {
    type Agg = {
      L2RE: number[]; MaxError: number[];
      trainTime: number[]; inferTime: number[]; convTime: number[];
    };
    const byTask = new Map<string, Agg>();

    const normMetric = (m: string) => {
      const s = (m || '').trim().toLowerCase();
      if (s === 'l2re') return 'L2RE';
      if (s === 'max error' || s === 'maxerror') return 'MaxError';
      if (s.includes('训练')) return 'trainTime';
      if (s.includes('推理') || s.includes('infer')) return 'inferTime';
      if (s.includes('收敛') || s.includes('conver')) return 'convTime';
      return m;
    };

    for (const r of rows) {
      const t = r.Tasks;
      if (!t || !Number.isFinite(r.data)) continue;
      if (!byTask.has(t)) {
        byTask.set(t, { L2RE: [], MaxError: [], trainTime: [], inferTime: [], convTime: [] });
      }
      const agg = byTask.get(t)!;
      const k = normMetric(r.Metric);
      const v = Number(r.data);
      if (k === 'L2RE') agg.L2RE.push(v);
      else if (k === 'MaxError') agg.MaxError.push(v);
      else if (k === 'trainTime') agg.trainTime.push(v);
      else if (k === 'inferTime') agg.inferTime.push(v);
      else if (k === 'convTime') agg.convTime.push(v);
    }

    const avg = (xs: number[]) => xs.length ? xs.reduce((a,b)=>a+b,0) / xs.length : undefined;

    const order = tasksOrder?.length ? tasksOrder : Array.from(byTask.keys()).sort(this.taskSorter);
    const out: TaskRow[] = [];
    for (const t of order) {
      const agg = byTask.get(t);
      if (!agg) continue;
      out.push({
        task: t,
        L2RE: avg(agg.L2RE),
        MaxError: avg(agg.MaxError),
        trainTime: avg(agg.trainTime),
        inferTime: avg(agg.inferTime),
        convTime: avg(agg.convTime),
      });
    }
    return out;
  }

  // —— 工具函数 —— //
  private canon(s: string): string {
    return (s || '')
      .replace(/\(.*?\)/g, '') // 去括号
      .replace(/\s+/g, '')     // 去空白
      .toLowerCase();
  }

  /** 任务排序：先按维度、再 S<M<L、最后字典序 */
  private taskSorter = (a: string, b: string) => {
    const parse = (x: string) => {
      const dim = /(\d)D/.exec(x)?.[1] ?? '9';
      const size = /\((S|M|L)\)/i.exec(x)?.[1]?.toUpperCase() ?? 'Z';
      return { dim: +dim, size, raw: x };
    };
    const sa = parse(a), sb = parse(b);
    if (sa.dim !== sb.dim) return sa.dim - sb.dim;
    const rank = (z: string) => ({ 'S': 1, 'M': 2, 'L': 3 }[z] ?? 9);
    if (rank(sa.size) !== rank(sb.size)) return rank(sa.size) - rank(sb.size);
    return sa.raw.localeCompare(sb.raw, 'zh-Hans-CN');
  };
}
