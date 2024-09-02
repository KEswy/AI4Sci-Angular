import { Component,OnInit } from '@angular/core';
import { ProductService } from '../product.service';
import { products } from '../model';
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import * as Highcharts from 'highcharts';
import * as Highcharts_gpu from 'highcharts';
import * as Highcharts_mem from 'highcharts';
import * as Highcharts_cpu from 'highcharts';
import * as Highcharts_power from 'highcharts';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import highcharts3D from 'highcharts/highcharts-3d.src';
import { HttpClient } from "@angular/common/http";

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
  // imports:[MatButtonModule, MatDialogModule],
  // standalone: true,
})
   
export class ProductListComponent {
  
  products = [...products];
  data = this.getData();
  items = this.productService.getItems();
  highcharts = Highcharts;
  highcharts_gpu = Highcharts_gpu;
  highcharts_mem = Highcharts_mem;
  highcharts_cpu = Highcharts_cpu;
  highcharts_power = Highcharts_power;
  chartOptions = {               
     title : {
        text: '各类模型比较图'   
     },     
     xAxis : {
       categories: ['gpu_utilization (%)', 'memory_utilization (%)',
         'power_usage (W)', 'cpu_percent (%)', 'memory_percent (%)',
       'Params(M)']
     },
     labels : {
        items: [{
           html: '水果消费总量',
           style: {
              left: '50px',
              top: '18px',
              color: 'black'
           }
        }]
     },
     series : [
        {
           type: 'column',
           name: this.data[0].name,
           data: [this.data[0].gpu_utilization, this.data[0].memory_utilization,
              this.data[0].power_usage, this.data[0].cpu_percent, this.data[0].memory_percent,
              this.data[0].Params
           ]
        }, 
        {
         type: 'column',
         name: this.data[1].name,
         data: [this.data[1].gpu_utilization, this.data[1].memory_utilization,
            this.data[1].power_usage, this.data[1].cpu_percent, this.data[1].memory_percent,
            this.data[1].Params
         ]
        },{
         type: 'column',
         name: this.data[2].name,
         data: [this.data[2].gpu_utilization, this.data[2].memory_utilization,
            this.data[2].power_usage, this.data[2].cpu_percent, this.data[2].memory_percent,
            this.data[2].Params
         ]
       }, 
        
     ]as any
  };
  chartOptions_gpu = {      
    chart: {
       renderTo: 'container',
       type: 'column',
       margin: 75,
      
    },         
    title : {
       text: 'GPU利用率(%)与评分'   
    },
    xAxis : {
      categories: ['gpu_utilization (%)','评分']
    },
    plotOptions : {
       column: {
          depth: 10
       }
    },
    series: [{
       name:this.data[0].name,
       data: [this.data[0].gpu_utilization,this.data[0].price]
    }, {
      name:this.data[1].name,
       data: [this.data[1].gpu_utilization,this.data[1].price]
      }, {
         name:this.data[2].name,
         data: [this.data[2].gpu_utilization,this.data[2].price]
        
      },
      {
        type: 'spline',
        name: 'Average',
         data: [(this.data[0].gpu_utilization + this.data[1].gpu_utilization + this.data[2].gpu_utilization) / 3
            ,
            (this.data[0].price+this.data[1].price+this.data[2].price)/3]
     }as any]
  };
  chartOptions_mem = {               
    title : {
       text: '内存相关参数比较图'   
    },     
    xAxis : {
      categories: [ 'memory_utilization (%)',
       'memory_percent (%)',
      '评分']
    },
    labels : {
       items: [{
          html: '水果消费总量',
          style: {
             left: '50px',
             top: '18px',
             color: 'black'
          }
       }]
    },
    series : [
       {
          type: 'column',
          name: this.data[0].name,
        data: [this.data[0].memory_utilization, this.data[0].memory_percent,this.data[0].price
            
          ]
       }, 
       {
          type: 'column',
          name: this.data[1].name,
          data: [this.data[1].memory_utilization, this.data[1].memory_percent,this.data[1].price
              
            ]
       },{
         type: 'column',
         name: this.data[2].name,
        data: [this.data[2].memory_utilization, this.data[2].memory_percent,this.data[2].price
            
          ]
      },  {
        type: 'spline',
        name: 'Average',
          data: [(this.data[0].memory_utilization + this.data[1].memory_utilization + this.data[2].memory_utilization) / 3,
             (this.data[0].memory_percent + this.data[1].memory_percent + this.data[2].memory_percent) / 3,
             (this.data[0].price+this.data[1].price+this.data[2].price)/3]
     },
       
      {
        type: 'pie',
        name: 'memory_percent (%)',
        data: [
           {
              name: this.data[0].name,
              y: this.data[0].memory_percent,
              
           }, 
           {
            name: this.data[1].name,
            y: this.data[1].memory_percent,
              
          },
          { name: this.data[2].name,
            y: this.data[2].memory_percent,
         
             
           }
        ],
        center: [100, 80],
        size: 60,
        showInLegend: true,
        dataLabels: {
           enabled: true
        }            
     } as any,
    ]
  };
  chartOptions_cpu = {               
    title : {
       text: 'CPU利用率(%)与评分'   
    },     
    xAxis : {
      categories: [ 'cpu_percent (%)',
      '评分']
    },
    labels : {
       items: [{
          html: '水果消费总量',
          style: {
             left: '50px',
             top: '18px',
             color: 'black'
          }
       }]
    },
    series : [
       {
          type: 'column',
          name: this.data[0].name,
          data: [this.data[0].cpu_percent, this.data[0].price
            ]
       }, 
       {
          type: 'column',
          name: this.data[1].name,
          data: [this.data[1].cpu_percent, this.data[1].price
            ]
       },{
         type: 'column',
         name: this.data[2].name,
          data: [this.data[2].cpu_percent, this.data[2].price
            ]
      },
      {
        type: 'spline',
        name: 'Average',
         data: [(this.data[0].cpu_percent + this.data[1].cpu_percent + this.data[2].cpu_percent) / 3,
         (this.data[0].price + this.data[1].price + this.data[2].price) / 3]
     }as any 
       

    ]
  };
  chartOptions_power = {               
    title : {
       text: '功率(W)与评分'   
    },     
    xAxis : {
      categories: [ 'power_usage (W)',
      '评分']
    },
    labels : {
       items: [{
          html: '水果消费总量',
          style: {
             left: '50px',
             top: '18px',
             color: 'black'
          }
       }]
    },
    series : [
       {
          type: 'column',
          name: this.data[0].name,
          data: [this.data[0].power_usage, this.data[0].price
            ]
       }, 
       {
          type: 'column',
          name: this.data[1].name,
          data: [this.data[1].power_usage, this.data[1].price
            ]
       },{
         type: 'column',
         name: this.data[2].name,
          data: [this.data[2].power_usage, this.data[2].price
            ]
      },
      {
        type: 'spline',
        name: 'Average',
        data: [(this.data[0].power_usage + this.data[1].power_usage + this.data[2].power_usage) / 3,
         (this.data[0].price + this.data[1].price + this.data[2].price) / 3]
     }as any 
       

    ]
 };
 // private products = this.productService.getItems;
  private nextId = 1; // 假设从1开始分配ID  
  longText = `The Shiba Inu is the smallest of the six original and distinct spitz breeds of dog
  from Japan. A small, agile dog that copes very well with mountainous terrain, the Shiba Inu was
  originally bred for hunting.`;
//   private data = '{ "model" : [' +
//   '{ "id":"1" , "name":"SyMat","price":69,"description":"---","introduction":"+++", "duration":1,"gpu_utilization":69,"memory_utilization":59,"power_usage":12,"cpu_percent":13,"memory_percent":45,"Params": 0,"FLOPs": 0},' +
//   '{ "id":"2" , "name":"Matformer","price":69,"description":"---","introduction":"+++", "duration":1,"gpu_utilization":69,"memory_utilization":59,"power_usage":12,"cpu_percent":13,"memory_percent":45,"Params": 0,"FLOPs": 0},' +
//   '{ "id":"3" , "name":"CrystalMELA_ExRT","price":69,"description":"---","introduction":"+++", "duration":1,"gpu_utilization":69,"memory_utilization":59,"power_usage":12,"cpu_percent":13,"memory_percent":45,"Params": 0,"FLOPs": 0},';

  share() {
    window.alert('The product has been shared!');
  }
  onNotify() {
    window.alert('已提交!');
  }
  clear() {
    this.items = this.productService.clearCart();
    window.alert('CLEAR!');
  }
  constructor(private productService: ProductService, public dialog: MatDialog,public http:HttpClient) { }
  ngOnInit() {  
    this.items = this.productService.getItems(); // 假设productService有一个返回Product数组的方法  
  }  
  openDialog1() {
    const dialogRef = this.dialog.open(DialogContentExampleDialog);

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
    });
  }
  openDialog2() {
    const dialogRef = this.dialog.open(DialogAddDialog);

    dialogRef.afterClosed().subscribe(result => {
      
      console.log(`Dialog result: ${result}`);
    });
   }
   getData() {
      
   // var api = "后端接口";
   // this.http.get(api).subscribe(response => {
   // console.log(response);
      // });
      var data =  [
      { "id":1 , "name":"SyMat","price":69,"description":"---","introduction":"+++", "duration":1,"gpu_utilization":69,"memory_utilization":59,"power_usage":12,"cpu_percent":13,"memory_percent":45,"Params": 0,"FLOPs": 0},
      { "id":2 , "name":"Matformer","price":69,"description":"---","introduction":"+++", "duration":1,"gpu_utilization":69,"memory_utilization":59,"power_usage":12,"cpu_percent":13,"memory_percent":45,"Params": 0,"FLOPs": 0},
      { "id":3 , "name":"CrystalMELA_ExRT", "price":69, "description":"---", "introduction":"+++", "duration":1, "gpu_utilization":69, "memory_utilization":59, "power_usage":12, "cpu_percent":13, "memory_percent":45, "Params": 0, "FLOPs": 0}
      ]
    
      return data;
   }
   
}
@Component({
  selector: 'dialog-content-example-dialog',
  templateUrl: 'dialog-content-example-dialog.html',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
})
export class DialogContentExampleDialog {}
@Component({
  selector: 'dialog-add',
  templateUrl: 'dialog-add.html',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule,FormsModule, MatFormFieldModule, MatInputModule],
})
export class DialogAddDialog {
  
}
/*
Copyright Google LLC. All Rights Reserved.
Use of this source code is governed by an MIT-style license that
can be found in the LICENSE file at https://angular.io/license
*/