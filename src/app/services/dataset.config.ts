export interface DatasetInfo {
  key: string;       // 路由和代码里用的短键
  label: string;     // 页面上显示的人类可读名称
  assetPath: string; // 对应的 JSON 路径（放在 assets/ 下）
}

export const DATASET_REGISTRY: Record<string, DatasetInfo> = {
  // 你现有的中大评测
  pdenn: {
    key: 'pdenn',
    label: '中大 · PDENNEval',
    assetPath: 'assets/PDENNEval.json',
  },

  // 以后新增的数据集，照着加一行即可：
  // newset: {
  //   key: 'newset',
  //   label: '某某实验室 · 2025评测',
  //   assetPath: 'assets/NewSetEval.json',
  // },
};

// 提供一个安全的默认键
export const DEFAULT_DATASET_KEY = 'pdenn';
