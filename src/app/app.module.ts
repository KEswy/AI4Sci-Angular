import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { Injectable } from '@angular/core';  
import { AppComponent } from './app.component';
import { TopBarComponent } from './top-bar/top-bar.component';
import { ProductListComponent } from './model-list/product-list.component';
import { ProductAlertsComponent } from './model-alerts/product-alerts.component';
import { ProductDetailsComponent } from './model-details/product-details.component';
import { CartComponent } from './cart/cart.component';
import { HttpClientModule } from '@angular/common/http';
import { ShippingComponent } from './shipping/shipping.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import {MatIconModule} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {MatButtonModule} from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { NgxChartsModule } from '@swimlane/ngx-charts'
import { HighchartsChartModule } from 'highcharts-angular';
import { FormsModule } from "@angular/forms";
import {MatInputModule} from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { ProgressSpinnerMode, MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {MatSliderModule} from '@angular/material/slider';
import * as highchartsHeatmap from 'highcharts/modules/heatmap';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { AfterViewInit } from '@angular/core';
import { MarkdownModule } from 'ngx-markdown';
import { ModernProductDetailsComponent } from './modern-product-details/modern-product-details.component';
// import {FormsModule} from '@angular/forms';
// import {FormsModule} from '@angular/forms';
import { matchLegacyIds, matchModernIds } from './routes/details-shunt';
import { HighlightTermsPipe } from './pipes/highlight-terms.pipe';

import { MatTabsModule } from '@angular/material/tabs';
import { MatSortModule } from '@angular/material/sort';
import { AppRoutingModule } from './app-routing.module';
import { ModelLeaderboardComponent } from './leaderboard/model-leaderboard.component';
// import { NgChartsModule } from 'ng2-charts';
//import { GaugeChartComponent } from './gauge-chart/gauge-chart.component';
@NgModule({
  imports: [
    BrowserModule,
    MatTabsModule,
    MatSortModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    NgxChartsModule,
    MatProgressBarModule,
    HighchartsChartModule,
  
    MatInputModule,
    MarkdownModule.forRoot(),
    MatFormFieldModule,
    MatRadioModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatProgressSpinnerModule,
    MatSliderModule,
    AppRoutingModule
    // Injectable,
 
  ],
  declarations: [
    AppComponent,
    TopBarComponent,
    ProductListComponent,
    ProductAlertsComponent,
    ProductDetailsComponent,
    CartComponent,
    ShippingComponent,
    ModernProductDetailsComponent,
    HighlightTermsPipe,
    ModelLeaderboardComponent,
   // GaugeChartComponent
  ],
  bootstrap: [
    AppComponent
  ],
  providers: [
    provideAnimationsAsync()
  ]
})
export class AppModule { }


/*
Copyright Google LLC. All Rights Reserved.
Use of this source code is governed by an MIT-style license that
can be found in the LICENSE file at https://angular.io/license
*/