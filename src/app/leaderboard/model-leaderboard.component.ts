import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { PdeEvalService, PDENNEvalFile } from '../services/pde-eval.service';
import * as Highcharts from 'highcharts';

type Num = number | undefined;

interface Agg {
  model: string;
  category?: string;
  tasks: Set<string>;
  l2re: number[];
  infer: number[];
  train: number[];
}

interface AccRow {
  rank: number;
  model: string;
  category?: string;
  avgL2RE?: Num;
  minL2RE?: Num;
  taskCoverage: number;
}

interface InferRow {
  rank: number;
  model: string;
  category?: string;
  medInfer?: Num;
  avgL2RE?: Num;
  taskCoverage: number;
}

interface TrainRow {
  rank: number;
  model: string;
  category?: string;
  medTrain?: Num;
  avgL2RE?: Num;
  taskCoverage: number;
}

interface RobustRow {
  rank: number;
  model: string;
  category?: string;
  iqrL2RE?: Num;
  stdL2RE?: Num;
  samples: number;
}

interface CoverRow {
  rank: number;
  model: string;
  category?: string;
  taskCoverage: number;
  avgL2RE?: Num;
}

/** 任务榜表行：同一 Tasks 下对各模型聚合后的指标 */
interface TaskLBRow {
  rank: number;
  task: string;
  model: string;
  category?: string;
  avgL2RE?: Num;
  minL2RE?: Num;
  medInfer?: Num;
  medTrain?: Num;
  samples: number;
}

@Component({
  selector: 'app-model-leaderboard',
  templateUrl: './model-leaderboard.component.html',
  styleUrls: ['./model-leaderboard.component.css']
})
export class ModelLeaderboardComponent implements OnInit, AfterViewInit {

  // —— 当前数据集键（用于支持多 JSON 文件）—— //
  datasetKey = 'pdenn';

  // —— 表头列 —— //
  accCols   = ['rank','model','category','avgL2RE','minL2RE','taskCoverage'];
  inferCols = ['rank','model','category','medInfer','avgL2RE','taskCoverage'];
  trainCols = ['rank','model','category','medTrain','avgL2RE','taskCoverage'];
  robustCols= ['rank','model','category','iqrL2RE','stdL2RE','samples'];
  coverCols = ['rank','model','category','taskCoverage','avgL2RE'];

  // 任务榜
  taskCols = ['rank','model','category','avgL2RE','minL2RE','medInfer','medTrain','samples'];

  // —— 数据源 —— //
  accData   = new MatTableDataSource<AccRow>([]);
  inferData = new MatTableDataSource<InferRow>([]);
  trainData = new MatTableDataSource<TrainRow>([]);
  robustData= new MatTableDataSource<RobustRow>([]);
  coverData = new MatTableDataSource<CoverRow>([]);
  taskData  = new MatTableDataSource<TaskLBRow>([]);

  // —— 加载状态 —— //
  loading = true;
  error = '';

  // —— 所有任务 & 当前选择 —— //
  allTasks: string[] = [];
  selectedTask: string | null = null;

  // —— 完整文件缓存（任务榜要用） —— //
  private file?: PDENNEvalFile;

  // —— 每个表的排序实例 —— //
  @ViewChild('sortAcc',   {static: false}) sortAcc!: MatSort;
  @ViewChild('sortInfer', {static: false}) sortInfer!: MatSort;
  @ViewChild('sortTrain', {static: false}) sortTrain!: MatSort;
  @ViewChild('sortRobust',{static: false}) sortRobust!: MatSort;
  @ViewChild('sortCover', {static: false}) sortCover!: MatSort;
  @ViewChild('sortTask',  {static: false}) sortTask!: MatSort;

  // ==========================
  // Highcharts
  // ==========================
  Highcharts: typeof Highcharts = Highcharts;

  accChartOpts: Highcharts.Options = {};
  inferChartOpts: Highcharts.Options = {};
  trainChartOpts: Highcharts.Options = {};
  robustChartOpts: Highcharts.Options = {};
  coverChartOpts: Highcharts.Options = {};
  taskChartOpts: Highcharts.Options = {};

  accChartUpdate = false;
  inferChartUpdate = false;
  trainChartUpdate = false;
  robustChartUpdate = false;
  coverChartUpdate = false;
  taskChartUpdate = false;

  constructor(
    private evalSvc: PdeEvalService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // 读取路由的 datasetKey（优先 param，其次 data，最后默认 'pdenn'）
    const fromParam = this.route.snapshot.paramMap.get('datasetKey') || undefined;
    const fromData  = (this.route.snapshot.data?.['datasetKey'] as string | undefined);
    this.datasetKey = fromParam || fromData || 'pdenn';

    this.loadAndBuild();
  }

  private loadAndBuild(): void {
    this.loading = true;
    this.error = '';
    this.evalSvc.loadFile(this.datasetKey).subscribe({
      next: (file: PDENNEvalFile) => {
        try {
          this.file = file;

          // 1) 构建五大榜
          const aggs = this.aggregateByModel(file);
          this.buildLeaderboards(aggs);
          this.buildAllCharts(); // <- 图表也一起构建

          // 2) 任务列表
          const tset = new Set<string>();
          for (const r of file.resultData || []) {
            if (r.Tasks) tset.add(r.Tasks);
          }
          this.allTasks = Array.from(tset).sort();
          this.selectedTask = this.allTasks[0] || null;

          // 3) 构建任务榜 + 图表
          this.buildTaskLeaderboard();
          this.buildTaskChart();

          this.loading = false;
        } catch (e: any) {
          this.error = String(e?.message || e);
          this.loading = false;
        }
      },
      error: (err) => {
        this.error = String(err);
        this.loading = false;
      }
    });
  }

  ngAfterViewInit(): void {
    // 等模板渲染完再绑定 sort
    setTimeout(() => {
      if (this.sortAcc)   this.accData.sort   = this.sortAcc;
      if (this.sortInfer) this.inferData.sort = this.sortInfer;
      if (this.sortTrain) this.trainData.sort = this.sortTrain;
      if (this.sortRobust)this.robustData.sort= this.sortRobust;
      if (this.sortCover) this.coverData.sort = this.sortCover;
      if (this.sortTask)  this.taskData.sort  = this.sortTask;
    });
  }

  // ==========================
  // 数据聚合与统计（五大榜公用）
  // ==========================
  private aggregateByModel(file: PDENNEvalFile): Agg[] {
    const map = new Map<string, Agg>();

    const isL2   = (m: string) => (m || '').trim().toLowerCase() === 'l2re';
    const isInf  = (m: string) => m === '推理时间' || (m || '').toLowerCase().includes('infer');
    const isTrain= (m: string) => m === '训练时间' || (m || '').toLowerCase().includes('train');

    for (const r of file.resultData || []) {
      const model = r.Model;
      if (!map.has(model)) {
        map.set(model, { model, category: r.Category, tasks: new Set<string>(), l2re: [], infer: [], train: [] });
      }
      const agg = map.get(model)!;
      if (r.Tasks) agg.tasks.add(r.Tasks);
      if (Number.isFinite(r.data)) {
        if (isL2(r.Metric))   agg.l2re.push(+r.data);
        if (isInf(r.Metric))  agg.infer.push(+r.data);
        if (isTrain(r.Metric))agg.train.push(+r.data);
      }
    }

    return Array.from(map.values());
  }

  private mean(xs: number[]): Num {
    return xs.length ? xs.reduce((a,b)=>a+b,0) / xs.length : undefined;
  }
  private median(xs: number[]): Num {
    if (!xs.length) return undefined;
    const s = xs.slice().sort((a,b)=>a-b);
    const mid = Math.floor(s.length/2);
    return s.length % 2 ? s[mid] : (s[mid-1] + s[mid]) / 2;
  }
  private percentile(xs: number[], p: number): Num {
    if (!xs.length) return undefined;
    const s = xs.slice().sort((a,b)=>a-b);
    if (s.length === 1) return s[0];
    const idx = (s.length - 1) * p;
    const lo = Math.floor(idx), hi = Math.ceil(idx);
    if (lo === hi) return s[lo];
    const t = idx - lo;
    return s[lo]*(1-t) + s[hi]*t;
  }
  private iqr(xs: number[]): Num {
    if (xs.length < 2) return undefined;
    const p25 = this.percentile(xs, 0.25);
    const p75 = this.percentile(xs, 0.75);
    if (p25 === undefined || p75 === undefined) return undefined;
    return Math.max(0, p75 - p25);
  }
  private std(xs: number[]): Num {
    if (xs.length < 2) return undefined;
    const mu = this.mean(xs)!;
    const v = xs.reduce((acc, x)=> acc + (x - mu)*(x - mu), 0) / xs.length; // population std
    return Math.sqrt(v);
  }

  // ==========================
  // 构建 5 大排行榜（表格）
  // ==========================
  private buildLeaderboards(aggs: Agg[]): void {
    // 1) 精度（Avg L2RE）
    const accRows: AccRow[] = aggs.map(a => ({
      rank: 0,
      model: a.model,
      category: a.category,
      avgL2RE: this.mean(a.l2re),
      minL2RE: a.l2re.length ? Math.min(...a.l2re) : undefined,
      taskCoverage: a.tasks.size
    }));
    accRows.sort((a,b) => this.asc(a.avgL2RE, b.avgL2RE) || this.asc(a.minL2RE, b.minL2RE));
    accRows.forEach((r, i) => r.rank = i + 1);
    this.accData.data = accRows;

    // 2) 推理速度（Median 推理时间）
    const inferRows: InferRow[] = aggs.map(a => ({
      rank: 0,
      model: a.model,
      category: a.category,
      medInfer: this.median(a.infer),
      avgL2RE: this.mean(a.l2re),
      taskCoverage: a.tasks.size
    }));
    inferRows.sort((a,b) => this.asc(a.medInfer, b.medInfer) || this.asc(a.avgL2RE, b.avgL2RE));
    inferRows.forEach((r, i) => r.rank = i + 1);
    this.inferData.data = inferRows;

    // 3) 训练效率（Median 训练时间）
    const trainRows: TrainRow[] = aggs.map(a => ({
      rank: 0,
      model: a.model,
      category: a.category,
      medTrain: this.median(a.train),
      avgL2RE: this.mean(a.l2re),
      taskCoverage: a.tasks.size
    }));
    trainRows.sort((a,b) => this.asc(a.medTrain, b.medTrain) || this.asc(a.avgL2RE, b.avgL2RE));
    trainRows.forEach((r, i) => r.rank = i + 1);
    this.trainData.data = trainRows;

    // 4) 稳健性（L2RE IQR；越小越稳），参考 Std
    const robustRows: RobustRow[] = aggs.map(a => ({
      rank: 0,
      model: a.model,
      category: a.category,
      iqrL2RE: this.iqr(a.l2re),
      stdL2RE: this.std(a.l2re),
      samples: a.l2re.length
    }));
    robustRows.sort((a,b) => this.asc(a.iqrL2RE, b.iqrL2RE) || this.asc(a.stdL2RE, b.stdL2RE) || this.desc(a.samples, b.samples));
    robustRows.forEach((r, i) => r.rank = i + 1);
    this.robustData.data = robustRows;

    // 5) 任务覆盖（任务数降序），参考 Avg L2RE
    const coverRows: CoverRow[] = aggs.map(a => ({
      rank: 0,
      model: a.model,
      category: a.category,
      taskCoverage: a.tasks.size,
      avgL2RE: this.mean(a.l2re)
    }));
    coverRows.sort((a,b) => this.desc(a.taskCoverage, b.taskCoverage) || this.asc(a.avgL2RE, b.avgL2RE));
    coverRows.forEach((r, i) => r.rank = i + 1);
    this.coverData.data = coverRows;
  }

  // ==========================
  // 构建 5 张柱状图
  // ==========================
  private buildAllCharts(): void {
    this.buildAccChart();
    this.buildInferChart();
    this.buildTrainChart();
    this.buildRobustChart();
    this.buildCoverChart();
  }

  private baseColumnOpts(title: string, yTitle: string, categories: string[]): Highcharts.Options {
  return {
    chart: { type: 'column', height: 420, animation: false }, // ← 关动画
    title: { text: title },
    xAxis: { categories, crosshair: true },
    yAxis: { title: { text: yTitle }, min: 0 },
    legend: { enabled: false },
    credits: { enabled: false },
    tooltip: {
      shared: true,
      useHTML: true,
      formatter: function () {
        // @ts-ignore
        const p = this.points?.[0]?.point || this.point;
        const cat = p.category || '';
        const model = (p as any).model || cat;
        const extra = (p as any).extra || [];
        const lines = [
          `<b>${model}</b>`,
          // @ts-ignore
          `值：<b>${this.y}</b>`
        ].concat(extra.map((kv: string) => `<span style="opacity:.8">${kv}</span>`));
        return lines.join('<br/>');
      }
    },
    plotOptions: {
      series: {
        animation: false,                 // ← 再次明确 series 级别关动画
        dataLabels: { enabled: true, style: { fontSize: '11px' } }
      },
      column: {
        pointPadding: 0.05,
        groupPadding: 0.12
      }
    },
    series: []
  };
}


  private buildAccChart(): void {
    const rows = this.accData.data;
    const categories = rows.map(r => r.model);
    const data = rows.map(r => ({
      y: r.avgL2RE ?? null,
      model: r.model,
      extra: [
        `Min L2RE：${r.minL2RE ?? '—'}`,
        `覆盖任务：${r.taskCoverage}`
      ]
    }));
    this.accChartOpts = this.baseColumnOpts('精度（Avg L2RE，越低越好）', 'Avg L2RE', categories);
    (this.accChartOpts.series as Highcharts.SeriesOptionsType[]) = [{
      type: 'column',
      data
    }];
    this.accChartUpdate = true;
  }

  private buildInferChart(): void {
    const rows = this.inferData.data;
    const categories = rows.map(r => r.model);
    const data = rows.map(r => ({
      y: r.medInfer ?? null,
      model: r.model,
      extra: [
        `Avg L2RE：${r.avgL2RE ?? '—'}`,
        `覆盖任务：${r.taskCoverage}`
      ]
    }));
    this.inferChartOpts = this.baseColumnOpts('推理速度（Median 推理时间，越低越好）', '秒 (s)', categories);
    (this.inferChartOpts.series as Highcharts.SeriesOptionsType[]) = [{
      type: 'column',
      data
    }];
    this.inferChartUpdate = true;
  }

  private buildTrainChart(): void {
    const rows = this.trainData.data;
    const categories = rows.map(r => r.model);
    const data = rows.map(r => ({
      y: r.medTrain ?? null,
      model: r.model,
      extra: [
        `Avg L2RE：${r.avgL2RE ?? '—'}`,
        `覆盖任务：${r.taskCoverage}`
      ]
    }));
    this.trainChartOpts = this.baseColumnOpts('训练效率（Median 训练时间，越低越好）', '秒 (s)', categories);
    (this.trainChartOpts.series as Highcharts.SeriesOptionsType[]) = [{
      type: 'column',
      data
    }];
    this.trainChartUpdate = true;
  }

  private buildRobustChart(): void {
    const rows = this.robustData.data;
    const categories = rows.map(r => r.model);
    const data = rows.map(r => ({
      y: r.iqrL2RE ?? null,
      model: r.model,
      extra: [
        `Std(L2RE)：${r.stdL2RE ?? '—'}`,
        `样本数：${r.samples}`
      ]
    }));
    this.robustChartOpts = this.baseColumnOpts('稳健性（L2RE IQR，越低越好）', 'IQR (L2RE)', categories);
    (this.robustChartOpts.series as Highcharts.SeriesOptionsType[]) = [{
      type: 'column',
      data
    }];
    this.robustChartUpdate = true;
  }

  private buildCoverChart(): void {
    const rows = this.coverData.data;
    const categories = rows.map(r => r.model);
    const data = rows.map(r => ({
      y: r.taskCoverage ?? 0,
      model: r.model,
      extra: [
        `Avg L2RE：${r.avgL2RE ?? '—'}`
      ]
    }));
    this.coverChartOpts = this.baseColumnOpts('任务覆盖（覆盖任务数，越高越好）', '覆盖任务数', categories);
    (this.coverChartOpts.series as Highcharts.SeriesOptionsType[]) = [{
      type: 'column',
      data
    }];
    this.coverChartUpdate = true;
  }

  // ==========================
  // 构建「按任务排行」（表格 + 图表）
  // ==========================
  onTaskChange(task: string) {
    this.selectedTask = task;
    this.buildTaskLeaderboard();
    this.buildTaskChart();
  }

  private buildTaskLeaderboard(): void {
    if (!this.file || !this.selectedTask) {
      this.taskData.data = [];
      return;
    }
    const rows = this.file.resultData || [];

    const isL2   = (m: string) => (m || '').trim().toLowerCase() === 'l2re';
    const isInf  = (m: string) => m === '推理时间' || (m || '').toLowerCase().includes('infer');
    const isTrain= (m: string) => m === '训练时间' || (m || '').toLowerCase().includes('train');

    // 同一任务下，按模型聚合
    const g = new Map<string, { category?: string; l2: number[]; inf: number[]; tr: number[] }>();
    for (const r of rows) {
      if (r.Tasks !== this.selectedTask) continue;
      if (!g.has(r.Model)) g.set(r.Model, { category: r.Category, l2: [], inf: [], tr: [] });
      const o = g.get(r.Model)!;
      if (Number.isFinite(r.data)) {
        if (isL2(r.Metric))    o.l2.push(+r.data);
        if (isInf(r.Metric))   o.inf.push(+r.data);
        if (isTrain(r.Metric)) o.tr.push(+r.data);
      }
    }

    // 生成表行
    const rowsOut: TaskLBRow[] = Array.from(g.entries()).map(([model, o]) => ({
      rank: 0,
      task: this.selectedTask!,
      model,
      category: o.category,
      avgL2RE: this.mean(o.l2),
      minL2RE: o.l2.length ? Math.min(...o.l2) : undefined,
      medInfer: this.median(o.inf),
      medTrain: this.median(o.tr),
      samples: o.l2.length
    }));

    // 默认：按 Avg L2RE 升序，次序按 minL2RE 升序
    rowsOut.sort((a,b) => this.asc(a.avgL2RE, b.avgL2RE) || this.asc(a.minL2RE, b.minL2RE));
    rowsOut.forEach((r, i) => r.rank = i + 1);

    this.taskData.data = rowsOut;

    // 重新绑定排序
    setTimeout(() => {
      if (this.sortTask) this.taskData.sort = this.sortTask;
    });
  }

  private buildTaskChart(): void {
    const rows = this.taskData.data;
    const categories = rows.map(r => r.model);
    const data = rows.map(r => ({
      y: r.avgL2RE ?? null,
      model: r.model,
      extra: [
        `Min L2RE：${r.minL2RE ?? '—'}`,
        `Median 推理：${r.medInfer ?? '—'} s`,
        `Median 训练：${r.medTrain ?? '—'} s`,
        `样本数：${r.samples}`
      ]
    }));
    this.taskChartOpts = this.baseColumnOpts(
      `按任务排行：${this.selectedTask || ''}（Avg L2RE，越低越好）`,
      'Avg L2RE',
      categories
    );
    (this.taskChartOpts.series as Highcharts.SeriesOptionsType[]) = [{
      type: 'column',
      data
    }];
    this.taskChartUpdate = true;
  }

  // —— 排序辅助：把 undefined 视作 +Infinity（升序时靠后），降序相反 —— //
  private asc(a?: number, b?: number): number {
    const aa = Number.isFinite(a!) ? (a as number) : Number.POSITIVE_INFINITY;
    const bb = Number.isFinite(b!) ? (b as number) : Number.POSITIVE_INFINITY;
    return aa - bb;
  }
  private desc(a?: number, b?: number): number {
    const aa = Number.isFinite(a!) ? (a as number) : Number.NEGATIVE_INFINITY;
    const bb = Number.isFinite(b!) ? (b as number) : Number.NEGATIVE_INFINITY;
    return bb - aa;
  }
}
