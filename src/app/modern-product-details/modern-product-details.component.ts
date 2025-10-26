import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PdeEvalService, TaskRow } from '../services/pde-eval.service';

interface ProductView {
  id: number;
  name: string;
  // 页面上会用到的字段都定义成可选，避免严格模板报错
  price?: number | null;
  introduction?: string | null;
  description?: string | null;
  duration?: number | null;

  cpu_percent?: number | null;
  gpu_utilization?: number | null;
  memory_utilization?: number | null;
  memory_percent?: number | null;
  power_usage?: number | null;

  Params?: number | null;
  FLOPs?: number | null;
}

interface ModelMeta {
  category?: string;
  metrics: string[]; // 该模型在 JSON 中出现过的指标（L2RE/Max Error/训练时间/推理时间/收敛时间）
  tasks: string[];   // 该模型覆盖到的任务列表
  l2reStats?: { min: number; p50: number; max: number }; // 可选：对 L2RE 的一个统计
}

@Component({
  selector: 'app-modern-product-details',
  templateUrl: './modern-product-details.component.html',
  styleUrls: ['./modern-product-details.component.css']
})
export class ModernProductDetailsComponent implements OnInit {
  id!: number;
  product!: ProductView;

  // —— PDENNEval 相关 —— //
  hasEval = false;
  evalLoading = true;
  evalError = '';
  category?: string;
  taskRows: TaskRow[] = [];

  // 基本信息（来自 JSON）
  isZhongda = false;
  metrics: string[] = [];
  tasks: string[] = [];
  meta?: ModelMeta;

  constructor(
    private route: ActivatedRoute,
    private evalSvc: PdeEvalService,
  ) {}

  ngOnInit(): void {
    // 读取路由参数
    const routeParams = this.route.snapshot.paramMap;
    const productIdFromRoute = Number(routeParams.get('productId'));
    this.id = productIdFromRoute;

    // id → 模型名（与 PDENNEval.json 保持一致）
    const idToName: Record<number, string> = {
      4:  'FNO',
      5:  'DeepONet',
      6:  'U-Net',
      7:  'U-NO',
      8:  'MPNN',
      9:  'PINO',
      10: 'PINN',
      11: 'DFVM',
      12: 'RFM',
      13: 'WAN',
      14: 'DRM',
      15: 'Omniarch',
    };

    const name = idToName[this.id] ?? `模型 #${this.id}`;
    this.isZhongda = !!idToName[this.id];

    // 先构造一个最小可用的 product（真实系统指标后续接入即可）
    this.product = {
      id: this.id,
      name,
      price: null,
      introduction: null,
      description: null,
      duration: null,
      cpu_percent: null,
      gpu_utilization: null,
      memory_utilization: null,
      memory_percent: null,
      power_usage: null,
      Params: null,
      FLOPs: null,
    };

    // 读取 PDENNEval（服务内部会 canonical 处理）
    this.evalSvc.getModelEval(this.product.name).subscribe({
      next: ({ rows, tasksOrder, category }) => {
        this.evalLoading = false;
        this.hasEval = rows.length > 0;
        this.category = category;
        this.taskRows = this.evalSvc.toTaskTable(rows, tasksOrder);

        // —— 计算“基本信息”所需的维度与统计 —— //
        if (rows.length > 0) {
          const uniq = <T>(arr: T[]) => Array.from(new Set(arr));
          const metrics = uniq(rows.map((r: any) => r.Metric).filter(Boolean));
          const taskSet = new Set<string>(rows.map((r: any) => r.Tasks).filter(Boolean));
          const allTasks = Array.from(taskSet);
          const tasks = (tasksOrder?.length ? tasksOrder.filter(t => taskSet.has(t)) : allTasks.sort());

          // L2RE 统计（若存在）
          const l2 = rows
            .filter((r: any) => r.Metric === 'L2RE' && Number.isFinite(r.data))
            .map((r: any) => Number(r.data));
          let l2reStats: ModelMeta['l2reStats'] | undefined;
          if (l2.length > 0) {
            const s = l2.slice().sort((a, b) => a - b);
            const mid = Math.floor(s.length / 2);
            const p50 = s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
            l2reStats = { min: s[0], p50, max: s[s.length - 1] };
          }

          this.metrics = metrics;
          this.tasks = tasks;
          this.meta = { category, metrics, tasks, l2reStats };
        } else {
          this.metrics = [];
          this.tasks = [];
          this.meta = { metrics: [], tasks: [] };
        }
      },
      error: (err) => {
        this.evalLoading = false;
        this.evalError = String(err);
        this.metrics = [];
        this.tasks = [];
        this.meta = { metrics: [], tasks: [] };
      }
    });
  }

  // —— 模板辅助：判断数值/转 0~100 —— //
  hasNum(v: any): v is number {
    return typeof v === 'number' && Number.isFinite(v);
  }

  pct(v: any): number {
    const n = Number(v);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(100, n));
  }

  // —— 是否存在任一系统指标 —— //
  get hasSysMetrics(): boolean {
    const p = this.product || {};
    return this.hasNum((p as any).cpu_percent)
        || this.hasNum((p as any).gpu_utilization)
        || this.hasNum((p as any).memory_utilization)
        || this.hasNum((p as any).memory_percent)
        || this.hasNum((p as any).power_usage);
  }

  // —— 给“模型简介（自动高亮）”卡片用的文本 —— //
  get zhDesc(): string {
    const name = this.product?.name ?? '';
    const cat  = this.category ?? '—';
    const metrics = this.metrics?.length ? this.metrics.join('、') : '—';
    const tasks  = this.tasks?.length
      ? (this.tasks.length <= 12
          ? this.tasks.join('、')
          : this.tasks.slice(0, 12).join('、') + ` 等（共 ${this.tasks.length} 个）`)
      : '—';

    return `${name} 属于 ${cat} 范畴的模型。在 PDENNEval 中覆盖的指标包括 ${metrics}；覆盖的任务包括 ${tasks}。本页面提供了 L2RE 等指标的任务级对比，以及训练/推理/收敛时间等效率指标，便于跨范式比较与选型。`;
  }
}
