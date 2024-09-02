import { Component, OnInit } from '@angular/core';

import { Observable } from 'rxjs';
import { CartService } from '../cart.service';
import { ThemePalette } from '@angular/material/core';
import * as Highcharts from 'highcharts';
import * as Highcharts_add from 'highcharts';
import {ProgressSpinnerMode, MatProgressSpinnerModule} from '@angular/material/progress-spinner';
// highchartsHeatmap(Highcharts_map);
@Component({
  selector: 'app-shipping',
  templateUrl: './shipping.component.html',
  styleUrl: './shipping.component.css'
})
export class ShippingComponent implements OnInit{
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'determinate';
  value = 50;
  value1 = 35.2;
  value2 = 34.7;
  value3 = 36.2;
  value4 = 34.5;
  shippingCosts!: Observable<{ type: string, price: number }[]>;
  highcharts = Highcharts;
  highcharts_add = Highcharts_add;
  chartOptions = {   
    chart: {
       type: "spline"
    },
    title: {
       text: "患者康复情况"
    },
    subtitle: {
       text: "Source: 脊柱矫形器"
    },
    xAxis:{
       categories:["日","一","二","三","四","五","六"]
    },
    yAxis: {          
       title:{
          text:"康复评定"
       } 
    },
    tooltip: {
       valueSuffix:""
    },
    series: [
       {
          name: '患者康复评定',
          data: [60, 70, 80, 81, 82, 79, 83]
       },{
        name: '医师预期康复评定',
          data: [60, 65, 70, 74, 79, 80, 80]
       }as any
   ]}
   chartOptions_add = {         
    chart : {
       type: 'scatter',
       margin: [70, 50, 60, 80], 
       marginRight: 10,
       events: {
          click: function (this:any,e:any) {
            // 找到点击的值和系列
            var x = e.xAxis[0].value,
            y = e.yAxis[0].value,
            series = this.series[0];
                   
            // 添加它
            series.addPoint([x, y]);
         }
      }
    },
    title : {
       text: '患者康复调试校准图'   
    },   
    subtitle : {
       text: '若想增加数据观察变化趋势，单击绘图区域以添加一个点。 单击一个点将其删除。'
    },
    xAxis : {
       gridLineWidth: 1,
       minPadding: 0.2,
       maxPadding: 0.2,
       maxZoom: 60
    },
    yAxis : {
       title: {
          text: 'Value'
       },
       minPadding: 0.2,
       maxPadding: 0.2,
       maxZoom: 60,
       plotLines: [{
          value: 0,
          width: 1,
          color: '#808080'
       }]
    },
    plotOptions: {
       series: {
          lineWidth: 1,
          point: {
             events: {
                'click': function () {
                   if (this.series.data.length > 1) {
                      this.remove();
                   }
                }
             }as any
          }
       }
    },
    legend: {
       enabled: false
    }as any,
    exporting : {
       enabled: false
    }as any,
    series : [{
       data: [[0, 0]]
    }] as any
 }; 
 
  check(){
    if(this.value1>=30 && this.value1<=40 
      &&this.value2>=30 && this.value2<=40
      &&this.value3>=30 && this.value3<=40
      &&this.value4>=30 && this.value4<=40){
        return 1;
      }else{
        return -1;
      }
  }
  upload(){
    if(this.check()==1){
      window.alert("修改成功！");
    }else{
      this.value1 = 35.2;
      this.value2 = 34.7;
      this.value3 = 36.2;
      this.value4 = 34.5;
      window.alert("修改失败，压力超出医师设定范围！");

    }
    

  }
  reset(){
    this.value1 = 35.2;
    this.value2 = 34.7;
    this.value3 = 36.2;
    this.value4 = 34.5;
    window.alert("重置成功！");
  }
  ngOnInit(): void {
    this.shippingCosts =  this.cartService.getShippingPrices();
  }

  constructor(private cartService: CartService) { }

}