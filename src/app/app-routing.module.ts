import { NgModule } from '@angular/core';
import { RouterModule, Routes, CanMatchFn } from '@angular/router';

import { ProductListComponent } from './model-list/product-list.component';
import { ProductDetailsComponent } from './model-details/product-details.component';
import { ModernProductDetailsComponent } from './modern-product-details/modern-product-details.component';
import { CartComponent } from './cart/cart.component';
import { ShippingComponent } from './shipping/shipping.component';
import { ModelLeaderboardComponent } from './leaderboard/model-leaderboard.component';
import { matchLegacyIds, matchModernIds } from './routes/details-shunt';

const routes: Routes = [
  { path: '', component: ProductListComponent },

  // 分流（1/2/3 走老详情，其余走新详情）
  { path: 'product/:productId', component: ProductDetailsComponent, canMatch: [matchLegacyIds] },
  { path: 'product/:productId', component: ModernProductDetailsComponent, canMatch: [matchModernIds] },

  // ✅ 排行榜（无参 & 带参）
  { path: 'leaderboard', component: ModelLeaderboardComponent },
  { path: 'leaderboard/:datasetKey', component: ModelLeaderboardComponent },

  { path: 'cart', component: CartComponent },
  { path: 'shipping', component: ShippingComponent },

  // 兜底必须最后
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { bindToComponentInputs: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
