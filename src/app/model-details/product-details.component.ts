import { Component,OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product, products } from '../model';
import { CartService } from '../cart.service';
import * as Highcharts from 'highcharts';
import * as Highcharts1 from 'highcharts';
import * as Highcharts_cpu from 'highcharts';
import * as Highcharts_gpu from 'highcharts';
import * as Highcharts_mem from 'highcharts';
import * as Highcharts_add from 'highcharts';
import * as Highcharts_map from 'highcharts';
import * as Highcharts_cpu_pie from 'highcharts';
import * as Highcharts_gpu_pie from 'highcharts';
import * as Highcharts_mem_pie from 'highcharts';
import highchartsHeatmap from 'highcharts/modules/heatmap';
import highcharts_3D from 'highcharts/highcharts-3d.src';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgIf, NgFor} from '@angular/common';
import {MatSelectModule} from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import highcharts3D from 'highcharts/highcharts-3d.src';
import { ThemePalette } from '@angular/material/core';
import {ProgressSpinnerMode, MatProgressSpinnerModule} from '@angular/material/progress-spinner';
highchartsHeatmap(Highcharts_map);

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
   data = this.getData();
   dataIndex = this.getIndex();
   toppings = new FormControl('');
   toppingList: string[] = ['Data1', 'Data2', 'Data3', 'WorkFlow1', 'WorkFlow2', 'WorkFlow3'];
   color: ThemePalette = 'primary';
   mode: ProgressSpinnerMode = 'determinate';
   value_cpu = this.data[this.dataIndex].cpu_percent;
   value_gpu = this.data[this.dataIndex].gpu_utilization;
   value_memu = this.data[this.dataIndex].memory_utilization;
   value_memp = this.data[this.dataIndex].memory_percent;
   value_accuracy = this.data[this.dataIndex].Accuracy;
   value = 50;

  product: Product | undefined;
  highcharts = Highcharts;
   highcharts1 = Highcharts1;
   highcharts_cpu = Highcharts_cpu;
   highcharts_cpu_pie = Highcharts_cpu_pie;
   highcharts_gpu = Highcharts_gpu;
   highcharts_gpu_pie = Highcharts_gpu_pie;
   highcharts_mem = Highcharts_mem;
   highcharts_mem_pie = Highcharts_mem_pie;
   highcharts_add = Highcharts_add;
   highcharts_map = Highcharts_map;
   
  chartOptions = {   
     chart: {
        type: "spline"
     },
     title: {
        text: "资源利用率采样情况"
     },
    
     xAxis:{
        categories:["0s","100s","200s","300s","400s","500s"]
     },
     yAxis: {          
        title:{
           text:"utilization/percent"
        } 
     },
     tooltip: {
        valueSuffix:" %"
     },
     series: [
        {
           name: 'gpu_utilization',
           data: [40, 60, 80, 81, 82, 79]
        },
        {
           name: 'memory_utilization',
           data: [20,21,23,20,21,19]
        },
        {
           name: 'cpu_percent',
           data: [0, 5, 11, 12, 13, 12]
        },
        {
           name: 'memory_percent',
           data: [60, 61, 59, 60, 61, 62]
        } as any
    ]
     
  };
  chartOptions1 = {   
    chart: {
       type: 'bar'
    },
    title: {
       text: '各项资源利用率/百分比'
    },
   
      xAxis:{
        categories: ['gpu:0/gpu_utilization (%)',
          'gpu:0/memory_utilization (%)',
          'gpu:0/power_usage (W)',
          'host/cpu_percent (%)',
          'host/memory_percent (%)',
          'Params(M)',
          'FLOPs(G)'], title: {
          text: null
       } 
    },
    yAxis : {
       min: 0, title: {
          text: '', align: 'high'
       }as any,
       labels: {
          overflow: 'justify'
       }as any
    },
    tooltip : {
       valueSuffix: ' value/percent'
    },
    series: [
       {
          name: 'value/percent',
          data: [this.data[this.dataIndex].gpu_utilization, this.data[this.dataIndex].memory_utilization,
             this.data[this.dataIndex].power_usage, this.data[this.dataIndex].cpu_percent, this.data[this.dataIndex].memory_percent,
             this.data[this.dataIndex].Params, this.data[this.dataIndex].FLOPs]
       } as any
    ] 
   };
   chartOptions_cpu = {   
      chart: {
         type: 'area'
      },
      title: {
         text: 'CPU利用率变化图'
      },
     
      legend : {
         layout: 'vertical',
         align: 'left',
         verticalAlign: 'top',
         x: -150,
         y: 100,
         floating: true,
         borderWidth: 1,
         backgroundColor: '#FFFFFF'
      }as any,
      xAxis:{
         categories: ['0s','100s','200s','300s','400s','500s'] 
      },
      yAxis : {
         title: {
            text: 'cpu_percent (%)'
         },
        
         min:0
      },
      tooltip : {
        
      },
      plotOptions : {
         area: {
            fillOpacity: 0.5 
         }
      },
      credits:{
         enabled:true
      },
      series: [
         {
            name: 'gpu_percent (%)',
            data: [0, 5, 11, 12, 13, 12,],
            color:'green',
         }, 
      ]as any
   };
   chartOptions_cpu_pie = {   
      chart : {
        
         plotShadow: false
      },
      title : {
         text: 'CPU利用率展示图'   
      },
      tooltip : {
         pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
      },
      plotOptions : {
         pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            dataLabels: {
               enabled: true,
               format: '<b>{point.name}%</b>: {point.percentage:.1f} %',
               style: {
                  color: (Highcharts.theme )||
                  'black'
               } as any
            }
         }
      },
      series : [{
         type: 'pie',
         name: 'parameter',
         data: [
            {
               name: 'cpu_percent',
               y: this.data[this.dataIndex].cpu_percent,
               sliced: true,
               selected: true,
               color:'green',

            }, {
               name: '未使用',
               y: 100-this.data[this.dataIndex].cpu_percent,
               sliced: true,
               selected: true,
               color:'grey',
            }
           
         ]
      }]as any
   };
   chartOptions_gpu = {   
      chart: {
         type: 'area'
      },
      title: {
         text: 'GPU利用率变化图'
      },
      
      legend : {
         layout: 'vertical',
         align: 'left',
         verticalAlign: 'top',
         x: -150,
         y: 100,
         floating: true,
         borderWidth: 1,
         backgroundColor: '#FFFFFF'
      }as any,
      xAxis:{
         categories: ['0s','100s','200s','300s','400s','500s'] 
      },
      yAxis : {
         title: {
            text: 'gpu_percent (%)'
         },
        
         min:0
      },
      tooltip : {
        
      },
      plotOptions : {
         area: {
            fillOpacity: 0.5 
         }
      },
      credits:{
         enabled:true
      },
      series: [
         {
            name: 'gpu_percent (%)',
            data: [40, 60, 80, 81, 82, 79]
         }, 
      ]as any
   };
   chartOptions_gpu_pie = {   
      chart : {
        
         plotShadow: false
      },
      title : {
         text: 'GPU利用率展示图'   
      },
      tooltip : {
         pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
      },
      plotOptions : {
         pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            dataLabels: {
               enabled: true,
               format: '<b>{point.name}%</b>: {point.percentage:.1f} %',
               style: {
                  color: (Highcharts.theme )||
                  'black'
               } as any
            }
         }
      },
      series : [{
         type: 'pie',
         name: 'parameter',
         data: [
            {
               name: 'gpu_utilization',
               y: this.data[this.dataIndex].gpu_utilization,
               sliced: true,
               selected: true,
               color:'#87CEFA',

            }, {
               name: '未使用',
               y: 100-this.data[this.dataIndex].gpu_utilization,
               sliced: false,
               selected: false,
               color:'grey',
            }
           
         ]
      }]as any
   };
   chartOptions_mem = {   
      chart: {
         type: 'area'
      },
      title: {
         text: '内存相关参数变化图'
      },
     
    
      xAxis:{
         categories: ['0s','100s','200s','300s','400s','500s'] 
      },
      yAxis : {
         title: {
            text: 'memory_utilization(%)/memory_percent(%)'
         },
        
         min:0
      },
      tooltip : {
        
      },
      plotOptions : {
         area: {
            fillOpacity: 0.5 
         }
      },
      credits:{
         enabled:true
      },
      series: [
         {
            name: 'memory_utilization (%)',
            data: [20, 21, 23, 20, 21, 19,],
            
         }, {
            name: 'memory_percent (%)',
            data: [60, 61, 59, 60, 61, 62,],
            
         } 
      ]as any
   };
   chartOptions_mem_pie = {   
      chart : {
        
         plotShadow: false
      },
      title : {
         text: '内存利用率展示图'   
      },
      tooltip : {
         pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>'
      },
      plotOptions : {
         pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            dataLabels: {
               enabled: true,
               format: '<b>{point.name}%</b>: {point.percentage:.1f} %',
               style: {
                  color: (Highcharts.theme )||
                  'black'
               } as any
            }
         }
      },
      series : [{
         type: 'pie',
         name: 'parameter',
         data: [
            {
               name: 'memory_utilization',
               y: this.data[this.dataIndex].memory_utilization,
               sliced: true,
               selected: true,
               color:'#836FFF',

            }, {
               name: '未使用',
               y: 100-this.data[this.dataIndex].memory_utilization,
               sliced: true,
               selected: true,
               color:'grey',
            }
           
         ]
      }]as any
   };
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
         text: '增添数据图'   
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
   chartOptions_map = {   
      chart : {
         type: 'heatmap',
         marginTop: 40,
         marginBottom: 80
      },
      title : {
         text: '各项资源利用率采样热图'   
      },
      xAxis : {
         categories: ['gpu_utilization (%)', 'memory_utilization (%)', 'cpu_percent (%)', 'memory_percent (%)']
      },
      yAxis : {
         categories: ['0s', '100s', '200s', '300s', '400s','500s'],
         
      },
      colorAxis : {
         min: 0,
         minColor: '#FFFFFF',
         
      },
  
  
      series : [{
         name: '各项资源利用率采样热图',
         borderWidth: 1,
         data: [[0, 0, 40], [0, 1, 60], [0, 2, 80], [0, 3, 81], [0, 4, 82],
            [0,5,79],
            [1, 0, 20], [1, 1, 21], [1, 2, 23], [1, 3, 20], [1, 4, 21],
         [1,5,19],
            [2, 0, 0], [2, 1, 5], [2, 2, 11], [2, 3, 12], [2, 4, 13],
         [2,5,12],
            [3, 0, 60], [3, 1, 61], [3, 2, 59], [3, 3, 60], [3, 4, 61],
         [3,5,62],
         ],
            dataLabels: {
               enabled: true,
               color: '#000000'
            }
      
         
      }]as any
     
   };

  constructor(private route: ActivatedRoute,
    private cartService: CartService) { }
  addToCart(product: Product) {
      this.cartService.addToCart(product);
      window.alert('评测已完成，请前往分析界面查看!');
   }
   upload() {
      window.alert('调试结果上传成功！');
   }
   reset() {
      this.value_cpu = 11.093;
      this.value_gpu = 44.724;
      this.value_memu = 20.88;
      this.value_memp = 61.391;
      window.alert('重置成功！');
   }
   getData() {
      
   // var api = "后端接口";
   // this.http.get(api).subscribe(response => {
   // console.log(response);
      // });
      var data =  [
      { "id":1 , "name":"SyMat","price":69,"description":"---","introduction":"+++", "duration":1,"gpu_utilization":19,"memory_utilization":19,"power_usage":12,"cpu_percent":13,"memory_percent":15,"Params": 1,"FLOPs": 10,"Accuracy":97.1},
      { "id":2 , "name":"Matformer","price":69,"description":"---","introduction":"+++", "duration":1,"gpu_utilization":29,"memory_utilization":29,"power_usage":22,"cpu_percent":23,"memory_percent":25,"Params": 2,"FLOPs": 2,"Accuracy":97.2},
      { "id":3 , "name":"CrystalMELA_ExRT", "price":69, "description":"---", "introduction":"+++", "duration":1, "gpu_utilization":39, "memory_utilization":39, "power_usage":32, "cpu_percent":33, "memory_percent":35, "Params": 3, "FLOPs": 3,"Accuracy":97.3}
      ]
    
      return data;
   }
  
  ngOnInit() {
    // First get the product id from the current route.
    const routeParams = this.route.snapshot.paramMap;
    const productIdFromRoute = Number(routeParams.get('productId'));
  
  
    // Find the product that correspond with the id provided in route.
    this.product = products.find(product => product.id === productIdFromRoute);
     // this.dataSource = this.dataSource.push(this.product);
   
   }
   getIndex() {
      const routeParams = this.route.snapshot.paramMap;
      const productIdFromRoute = Number(routeParams.get('productId'));
      var i = 0;
      for (i = 0; i < this.data.length; i++){
         if (this.data[i].id == productIdFromRoute) {
            break;
         }
      }
      return i;
   }
  displayedColumns: string[] = ['parameter', 'value'];
  dataSource = [
    { parameter: 'duration (s)', value: this.data[this.dataIndex].duration },
    { parameter: 'gpu:0/gpu_utilization (%)', value: this.data[this.dataIndex].gpu_utilization },
    { parameter: 'gpu:0/memory_utilization (%)', value: this.data[this.dataIndex].memory_utilization },
    { parameter: 'gpu:0/power_usage (W)', value: this.data[this.dataIndex].power_usage },
    { parameter: 'host/cpu_percent (%)', value: this.data[this.dataIndex].cpu_percent },
    { parameter: 'host/memory_percent (%)', value: this.data[this.dataIndex].memory_percent },
    { parameter: 'Params(M)', value: this.data[this.dataIndex].Params },
     { parameter: 'FLOPs(G)', value: this.data[this.dataIndex].FLOPs },
    {parameter: 'Accuracy(%)', value: this.data[this.dataIndex].Accuracy}
  ];
    
}
