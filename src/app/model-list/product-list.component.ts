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
import { Observable } from 'rxjs';
import { AfterViewInit } from '@angular/core';
import { MarkdownModule } from 'ngx-markdown';
@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
  // imports:[MatButtonModule, MatDialogModule],
  // standalone: true,
})
   
export class ProductListComponent implements AfterViewInit {
   test = [];
   // data =  [
   //    { "id":1 , "name":"SyMat","price":99,"description":"---","introduction":"+++", "duration":1,"gpu_utilization":69,"memory_utilization":59,"power_usage":12,"cpu_percent":13,"memory_percent":45,"Params": 0,"FLOPs": 0},
   //    { "id":2 , "name":"Matformer","price":69,"description":"---","introduction":"+++", "duration":1,"gpu_utilization":69.9123,"memory_utilization":59,"power_usage":12,"cpu_percent":13,"memory_percent":45,"Params": 0,"FLOPs": 0},
   //    { "id":3 , "name":"CrystalMELA_ExRT", "price":69, "description":"---", "introduction":"+++", "duration":1, "gpu_utilization":69, "memory_utilization":59, "power_usage":12, "cpu_percent":13, "memory_percent":45, "Params": 0, "FLOPs": 0},
   //    { "id":4, "name":"FNO", "price":70, "description":"FNO专注于直接在傅里叶空间中参数化积分核，提供了一种表达能力强且高效的算子学习架构。", "introduction":"傅里叶神经算子 (FNO) 在频域中学习 PDE 解的映射关系。", "duration":12, "gpu_utilization":58, "memory_utilization":42, "power_usage":110, "cpu_percent":18, "memory_percent":40, "Params":2.5, "FLOPs":8.1 },
   //    { "id":5, "name":"DeepONet", "price":71, "description":"DeepONet是一种算子学习模型，包含两个神经网络——分支网用于编码输入函数空间，主干网用于编码输出函数域。", "introduction":"DeepONet 利用分支网络和主干网络组合来高效逼近算子。", "duration":15, "gpu_utilization":46, "memory_utilization":38, "power_usage":95, "cpu_percent":25, "memory_percent":35, "Params":1.8, "FLOPs":6.5 },
   //    { "id":6, "name":"U-Net", "price":72, "description":"U-Net是卷积神经网络架构。其U形设计由编码器-解码器结构和跳跃连接组成。", "introduction":"U-Net 广泛用于图像分割与 PDE 解的空间特征建模。", "duration":18, "gpu_utilization":65, "memory_utilization":55, "power_usage":130, "cpu_percent":20, "memory_percent":50, "Params":7.2, "FLOPs":22.4 },
   //    { "id":7, "name":"U-NO", "price":73, "description":"U-NO采用类似于 U-Net 的 U 形架构，但通过收缩和扩展函数域来提高内存效率并促进构建更深的神经网络。", "introduction":"U-NO 改进了 U-Net 的结构，在算子学习任务上提升了可扩展性和效率。", "duration":22, "gpu_utilization":68, "memory_utilization":52, "power_usage":135, "cpu_percent":21, "memory_percent":52, "Params":8.5, "FLOPs":25.1 },
   //    { "id":8, "name":"MPNN", "price":74, "description":"MPNN遵循编码-处理-解码框架。它将输入数据转换为一个图，其中节点代表网格单元，边定义局部邻域。", "introduction":"消息传递神经网络 (MPNN) 通过图结构建模 PDE 的邻域依赖。", "duration":20, "gpu_utilization":54, "memory_utilization":48, "power_usage":115, "cpu_percent":28, "memory_percent":47, "Params":4.1, "FLOPs":14.8 },
   //    { "id":9, "name":"NUFNO", "price":74, "description":"NUFNO通过最小化 KL 散度来识别合适的域划分，从而高效地从不规则数据中学习。", "introduction":"NUFNO 擅长处理非均匀输入和不规则网格的 PDE 学习任务。", "duration":17, "gpu_utilization":60, "memory_utilization":50, "power_usage":118, "cpu_percent":22, "memory_percent":45, "Params":3.2, "FLOPs":12.6 },
   //    { "id":10, "name":"GFormer", "price":75, "description":"GFormer将 Galerkin 类型的注意机制融入算子学习，具有线性复杂度和稳定传播。", "introduction":"GFormer 通过高效注意力机制实现 PDE 算子学习的稳定训练。", "duration":28, "gpu_utilization":77, "memory_utilization":65, "power_usage":160, "cpu_percent":24, "memory_percent":60, "Params":12.4, "FLOPs":41.3 },
   //    { "id":11, "name":"OFormer", "price":73, "description":"OFormer引入交叉注意模块，结合潜在的时间步进结构，适合时间依赖 PDE。", "introduction":"OFormer 在处理多输入函数和复杂几何问题时表现优异。", "duration":32, "gpu_utilization":80, "memory_utilization":70, "power_usage":170, "cpu_percent":26, "memory_percent":68, "Params":14.2, "FLOPs":46.8 },
   //    { "id":12, "name":"GNOT", "price":76, "description":"GNOT是一个基于 Transformer 的框架，具有异质归一化注意层和几何门控机制。", "introduction":"GNOT 通过多尺度建模提升 PDE 求解的泛化能力。", "duration":27, "gpu_utilization":75, "memory_utilization":66, "power_usage":155, "cpu_percent":23, "memory_percent":62, "Params":11.7, "FLOPs":39.2 },
   //    { "id":13, "name":"LSM", "price":80, "description":"LSM通过潜在空间投影方法求解高维 PDE，利用神经谱块和分层投影网络。", "introduction":"潜在空间方法 (LSM) 提供高效的高维 PDE 求解方式。", "duration":24, "gpu_utilization":62, "memory_utilization":58, "power_usage":125, "cpu_percent":20, "memory_percent":55, "Params":6.8, "FLOPs":20.7 },
   //    { "id":14, "name":"KNO", "price":82, "description":"KNO是一种无网格模型，通过逼近 Koopman 算子来线性化非线性 PDE。", "introduction":"KNO 适合非线性动力学的长期预测和可解释建模。", "duration":19, "gpu_utilization":52, "memory_utilization":44, "power_usage":105, "cpu_percent":19, "memory_percent":43, "Params":2.9, "FLOPs":9.7 },
   //    { "id":15, "name":"UPS", "price":77, "description":"UPS是一个统一表示的基础模型，可在不同领域、维度和分辨率上求解 PDEs。", "introduction":"UPS 在 PDEBench 上取得最先进结果，展示了在多任务 PDE 求解上的强大能力。", "duration":40, "gpu_utilization":85, "memory_utilization":72, "power_usage":180, "cpu_percent":27, "memory_percent":70, "Params":18.6, "FLOPs":55.4 },
   // ]
 data = [
  { "id":1 , "name":"SyMat(北航)","price":99,"description":"---","introduction":"+++", "duration":1,"gpu_utilization":69,"memory_utilization":59,"power_usage":12,"cpu_percent":13,"memory_percent":45,"Params": 0,"FLOPs": 0},
  { "id":2 , "name":"Matformer(北航)","price":69,"description":"---","introduction":"+++", "duration":1,"gpu_utilization":69.9123,"memory_utilization":59,"power_usage":12,"cpu_percent":13,"memory_percent":45,"Params": 0,"FLOPs": 0},
  { "id":3 , "name":"CrystalMELA_ExRT(北航)", "price":69, "description":"---", "introduction":"+++", "duration":1, "gpu_utilization":69, "memory_utilization":59, "power_usage":12, "cpu_percent":13, "memory_percent":45, "Params": 0, "FLOPs": 0},

  { "id":4,  "name":"FNO(中大)",  "price":0,
    "description":"FNO专注于直接在傅里叶空间中参数化积分核，提供了一种表达能力强且高效的算子学习架构。",
    "introduction":"傅里叶神经算子（FNO）属于算子学习方法，通过在频域对积分核进行谱参数化以逼近从输入函数到解函数的映射，具有跨网格与多分辨率的泛化能力；在 PDENNEval 中按 L2RE、Max Error、训练/推理/收敛时间等指标，在 1D/2D/3D PDE 任务上系统评测。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },

  { "id":5,  "name":"DeepONet(中大)",  "price":0,
    "description":"DeepONet是一种算子学习模型，包含两个神经网络——分支网用于编码输入函数空间，主干网用于编码输出函数域。",
    "introduction":"DeepONet 属于算子学习方法，采用分支网络编码输入函数、主干网络编码查询位置（或坐标）的双塔结构以逼近非线性算子映射；在 PDENNEval 中覆盖多类 PDE 任务，并以 L2RE/Max Error 及时间相关指标进行量化对比。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },

  { "id":6,  "name":"U-Net(中大)",  "price":0,
    "description":"U-Net是卷积神经网络架构。其U形设计由编码器-解码器结构和跳跃连接组成。",
    "introduction":"U-Net 在此作为算子学习基线，通过编码器–解码器与跳跃连接的卷积算子近似捕获多尺度局部相互作用，从而回归解场；在 PDENNEval 中作为算子学习组的一员参与 1D/2D/3D 任务与多类误差/时延指标的评测。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },

  { "id":7,  "name":"U-NO(中大)",  "price":0,
    "description":"U-NO采用类似于 U-Net 的 U 形架构，但通过收缩和扩展函数域来提高内存效率并促进构建更深的神经网络。",
    "introduction":"U-NO（U-shaped Operator Network）是 U 形算子网络，通过在函数域的收缩/扩展实现多尺度表征并保持高效的参数复用，属于算子学习方法；在 PDENNEval 的多维 PDE 任务与 L2RE、Max Error、训练/推理/收敛时间等维度下进行评测。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },

  { "id":8,  "name":"MPNN(中大)",  "price":0,
    "description":"MPNN遵循编码-处理-解码框架。它将输入数据转换为一个图，其中节点代表网格单元，边定义局部邻域。",
    "introduction":"消息传递神经网络（MPNN）以图结构刻画网格单元与邻域耦合，通过消息聚合近似微分算子的传播机理，归为算子学习方法；在 PDENNEval 的 1D/2D 任务上报告 L2RE、最大误差及训练/推理/收敛时间等指标。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },

  { "id":9,  "name":"PINO(中大)",  "price":0,
    "description":"NUFNO通过最小化 KL 散度来识别合适的域划分，从而高效地从不规则数据中学习。",
    "introduction":"PINO（Physics-Informed Neural Operator）在算子学习框架中引入物理约束（如 PDE 残差/谱正则等）以提升外推与稀疏观测下的稳健性；在 PDENNEval 的多任务集上，按 L2RE、Max Error 以及训练/推理/收敛时间维度进行系统评测。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },

  { "id":10, "name":"PINN(中大)",  "price":0,
    "description":"GFormer将 Galerkin 类型的注意机制融入算子学习，具有线性复杂度和稳定传播。",
    "introduction":"PINN（Physics-Informed Neural Networks）属于函数学习方法，通过将 PDE 与边界/初值条件的物理残差纳入损失函数，直接回归解函数；在 PDENNEval 中作为函数学习组，在多类 1D/2D/3D 任务上以 L2RE、Max Error 与时间相关指标评测。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },

  { "id":11, "name":"DFVM(中大)",  "price":0,
    "description":"OFormer引入交叉注意模块，结合潜在的时间步进结构，适合时间依赖 PDE。",
    "introduction":"DFVM 归为函数学习方法，借鉴有限体积思想在控制体上最小化守恒方程残差并回归解函数，可与数据/物理项联合约束；在 PDENNEval 的多类 PDE 任务上提供 L2RE/Max Error 及训练、推理与收敛时间等指标。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },

  { "id":12, "name":"RFM(中大)",  "price":0,
    "description":"GNOT是一个基于 Transformer 的框架，具有异质归一化注意层和几何门控机制。",
    "introduction":"RFM 归为函数学习方法，采用参数化基函数/随机特征等函数近似手段对解空间进行谱/核式回归，并以数据误差或物理残差进行优化；在 PDENNEval 任务集中评测 L2RE、最大误差以及训练与推理时延等指标。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },

  { "id":13, "name":"WAN(中大)",  "price":0,
    "description":"LSM通过潜在空间投影方法求解高维 PDE，利用神经谱块和分层投影网络。",
    "introduction":"WAN（Weak Adversarial Network）利用弱形式将 PDE 约束嵌入学习目标，并通过对抗损失提升对解分布的拟合能力，属于函数学习方法；在 PDENNEval 的多任务上以 L2RE/Max Error 与时间维度进行对比。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },

  { "id":14, "name":"DRM(中大)",  "price":0,
    "description":"KNO是一种无网格模型，通过逼近 Koopman 算子来线性化非线性 PDE。",
    "introduction":"DRM（Deep Ritz Method）以能量泛函（Ritz 形式）最小化来求解 PDE，属于函数学习方法；在 PDENNEval 的 2D/3D 等任务上报告 L2RE、最大误差以及训练/推理/收敛时间等指标，便于与其它范式进行统一比较。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },

  { "id":15, "name":"Omniarch(中大)",  "price":0,
    "description":"UPS是一个统一表示的基础模型，可在不同领域、维度和分辨率上求解 PDEs。",
    "introduction":"Omniarch 为统一的算子基础模型，在同一架构下对多类 PDE 任务进行跨分辨率、跨方程的算子建模；在 PDENNEval 任务集中以 L2RE、Max Error 及训练/推理/收敛时间等维度开展系统评测，用于横向基准对比。",
    "duration":0, "gpu_utilization":0, "memory_utilization":0, "power_usage":0, "cpu_percent":0, "memory_percent":0, "Params":0, "FLOPs":0 },
];




   highcharts = Highcharts;
   highcharts_gpu = Highcharts_gpu;
   highcharts_mem = Highcharts_mem;
   highcharts_cpu = Highcharts_cpu;
   highcharts_power = Highcharts_power;
 

   constructor(private productService: ProductService, public dialog: MatDialog, public http: HttpClient) {

   }
   ngAfterViewInit(){  
      this.items = this.productService.getItems(); // 假设productService有一个返回Product数组的方法 
      console.log(99999);
      this.draw();
      
      this.getapi().subscribe(response => {
         // console.log(response);
         this.data[0].id = 1;
         this.data[0].name = response[6000].modelName;
         this.data[0].price = 19;
         this.data[0].description = response[6000].frameName;
         this.data[0].introduction = "+++";
         this.data[0].duration = response[6000].duration;
         this.data[0].gpu_utilization = response[6000].gpuUtilization;
         this.data[0].memory_utilization = response[6000].memoryUtilization;
         this.data[0].cpu_percent = response[6000].cpuPercent;
         this.data[0].memory_percent = response[6000].memoryPercent;
         this.data[0].FLOPs = 1;
         this.data[0].Params = 99;
         
        
      });
     
      console.log(12345689)
      console.log(this.data[0])
      console.log(this.data)
      
      
   }  
  products = [...products];
   
  items = this.productService.getItems();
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
        name: '',
         data: [
            ,
           ]
     }as any
   ]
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
        data: [this.data[2].memory_utilization, this.data[2].memory_percent,this.data[2].price]
      },  {
        type: 'spline',
        name: '',
          data: [,
             ,
            ]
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
          data: [this.data[2].cpu_percent, this.data[2].price]
      },{
         type: 'column',
         name: this.data[2].name,
          data: [this.data[2].cpu_percent, this.data[2].price]
      },
      {
        type: 'spline',
        name: '',
         data: [,
         ]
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
          data: [this.data[2].power_usage, this.data[2].price]
      },
      {
        type: 'spline',
        name: '',
        data: [,
        ]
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
   getapi() : Observable<any>{
      return this.http.get("/api/black/model/getResourceUsage");
   }
   
   draw() {
      this.chartOptions = {               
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
      
      this.chartOptions_gpu = {      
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
        this.chartOptions_mem = {               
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
        this.chartOptions_cpu = {               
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
        this.chartOptions_power = {               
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
   }
  
   
}
@Component({
  selector: 'dialog-content-example-dialog',
  templateUrl: 'dialog-content-example-dialog.html',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule,MarkdownModule],
})
export class DialogContentExampleDialog {}
@Component({
  selector: 'dialog-add',
  templateUrl: 'dialog-add.html',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule,FormsModule, MatFormFieldModule, MatInputModule,MarkdownModule],
})
export class DialogAddDialog {
  
}
/*
Copyright Google LLC. All Rights Reserved.
Use of this source code is governed by an MIT-style license that
can be found in the LICENSE file at https://angular.io/license
*/