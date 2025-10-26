import { CanMatchFn, UrlSegment } from '@angular/router';

// /product/123 -> 取最后一段作为 id
function idFrom(segments: UrlSegment[]): number {
  const last = segments[segments.length - 1]?.path ?? '';
  const n = Number(last);
  return Number.isFinite(n) ? n : NaN;
}

// 1/2/3 走老详情
export const matchLegacyIds: CanMatchFn = (_route, segments) => {
  const id = idFrom(segments);
  return [1, 2, 3].includes(id);
};

// 其余走新详情
export const matchModernIds: CanMatchFn = (_route, segments) => {
  const id = idFrom(segments);
  return ![1, 2, 3].includes(id);
};
