import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({ name: 'hlTerms' })
export class HighlightTermsPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  // 仍然复用之前的术语表；你也可以按需增删
  private readonly ops = [
    'FNO','DeepONet','U-Net','U-NO','MPNN','PINO','PINN','DFVM','RFM','WAN','DRM','Omniarch',
    '算子学习','函数学习','傅里叶','Fourier','Physics-Informed','物理约束',
    '弱形式','对抗','能量泛函','Ritz','谱','核','消息传递','图','收敛','推理','训练'
  ];
  private readonly metrics = ['L2RE','Max Error','训练时间','推理时间','收敛时间'];

  private esc(s: string) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  transform(text: string | null | undefined): SafeHtml {
    if (!text) return this.sanitizer.bypassSecurityTrustHtml('');
    // 长词优先，避免子串先被替换
    const terms = [...this.ops, ...this.metrics].sort((a,b)=>b.length-a.length);
    if (terms.length === 0) return this.sanitizer.bypassSecurityTrustHtml(text);

    const pattern = terms.map(this.esc).join('|');
    const regex = new RegExp(pattern, 'gi');

    // 只加粗，不上底色
    const html = text.replace(regex, (m) => `<b class="hl-b">${m}</b>`);
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
