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
import { HttpClient } from "@angular/common/http";
import { Observable } from 'rxjs';
@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
   data = [
      { "id": 1, "name": "SyMat", "price": 69, "description": "---", "introduction": "+++", "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "power_usage": 12, "cpu_percent": 13, "memory_percent": 15, "Params": 1, "FLOPs": 10, "Accuracy": 97.1 },
      { "id": 2, "name": "Matformer", "price": 69, "description": "---", "introduction": "+++", "duration": 1, "gpu_utilization": 29, "memory_utilization": 29, "power_usage": 22, "cpu_percent": 23, "memory_percent": 25, "Params": 2, "FLOPs": 2, "Accuracy": 97.2 },
      { "id": 3, "name": "CrystalMELA_ExRT", "price": 69, "description": "---", "introduction": "+++", "duration": 1, "gpu_utilization": 39, "memory_utilization": 39, "power_usage": 32, "cpu_percent": 33, "memory_percent": 35, "Params": 3, "FLOPs": 3, "Accuracy": 97.3 },
      { "id":4, "name":"FNO", "price":70, "description":"FNO专注于直接在傅里叶空间中参数化积分核，提供了一种表达能力强且高效的算子学习架构。", "introduction":"傅里叶神经算子 (FNO) 在频域中学习 PDE 解的映射关系。", "duration":12, "gpu_utilization":58, "memory_utilization":42, "power_usage":110, "cpu_percent":18, "memory_percent":40, "Params":2.5, "FLOPs":8.1, "Accuracy":78 },
      { "id":5, "name":"DeepONet", "price":71, "description":"DeepONet是一种算子学习模型，包含两个神经网络——分支网用于编码输入函数空间，主干网用于编码输出函数域。", "introduction":"DeepONet 利用分支网络和主干网络组合来高效逼近算子。", "duration":15, "gpu_utilization":46, "memory_utilization":38, "power_usage":95, "cpu_percent":25, "memory_percent":35, "Params":1.8, "FLOPs":6.5, "Accuracy":74 },
      { "id":6, "name":"U-Net", "price":72, "description":"U-Net是卷积神经网络架构。其U形设计由编码器-解码器结构和跳跃连接组成。", "introduction":"U-Net 广泛用于图像分割与 PDE 解的空间特征建模。", "duration":18, "gpu_utilization":65, "memory_utilization":55, "power_usage":130, "cpu_percent":20, "memory_percent":50, "Params":7.2, "FLOPs":22.4, "Accuracy":80 },
      { "id":7, "name":"U-NO", "price":73, "description":"U-NO采用类似于 U-Net 的 U 形架构，但通过收缩和扩展函数域来提高内存效率并促进构建更深的神经网络。", "introduction":"U-NO 改进了 U-Net 的结构，在算子学习任务上提升了可扩展性和效率。", "duration":22, "gpu_utilization":68, "memory_utilization":52, "power_usage":135, "cpu_percent":21, "memory_percent":52, "Params":8.5, "FLOPs":25.1, "Accuracy":82 },
      { "id":8, "name":"MPNN", "price":74, "description":"MPNN遵循编码-处理-解码框架。它将输入数据转换为一个图，其中节点代表网格单元，边定义局部邻域。", "introduction":"消息传递神经网络 (MPNN) 通过图结构建模 PDE 的邻域依赖。", "duration":20, "gpu_utilization":54, "memory_utilization":48, "power_usage":115, "cpu_percent":28, "memory_percent":47, "Params":4.1, "FLOPs":14.8, "Accuracy":77 },
      { "id":9, "name":"NUFNO", "price":74, "description":"NUFNO通过最小化 KL 散度来识别合适的域划分，从而高效地从不规则数据中学习。", "introduction":"NUFNO 擅长处理非均匀输入和不规则网格的 PDE 学习任务。", "duration":17, "gpu_utilization":60, "memory_utilization":50, "power_usage":118, "cpu_percent":22, "memory_percent":45, "Params":3.2, "FLOPs":12.6, "Accuracy":79 },
      { "id":10, "name":"GFormer", "price":75, "description":"GFormer将 Galerkin 类型的注意机制融入算子学习，具有线性复杂度和稳定传播。", "introduction":"GFormer 通过高效注意力机制实现 PDE 算子学习的稳定训练。", "duration":28, "gpu_utilization":77, "memory_utilization":65, "power_usage":160, "cpu_percent":24, "memory_percent":60, "Params":12.4, "FLOPs":41.3, "Accuracy":86 },
      { "id":11, "name":"OFormer", "price":73, "description":"OFormer引入交叉注意模块，结合潜在的时间步进结构，适合时间依赖 PDE。", "introduction":"OFormer 在处理多输入函数和复杂几何问题时表现优异。", "duration":32, "gpu_utilization":80, "memory_utilization":70, "power_usage":170, "cpu_percent":26, "memory_percent":68, "Params":14.2, "FLOPs":46.8, "Accuracy":88 },
      { "id":12, "name":"GNOT", "price":76, "description":"GNOT是一个基于 Transformer 的框架，具有异质归一化注意层和几何门控机制。", "introduction":"GNOT 通过多尺度建模提升 PDE 求解的泛化能力。", "duration":27, "gpu_utilization":75, "memory_utilization":66, "power_usage":155, "cpu_percent":23, "memory_percent":62, "Params":11.7, "FLOPs":39.2, "Accuracy":85 },
      { "id":13, "name":"LSM", "price":80, "description":"LSM通过潜在空间投影方法求解高维 PDE，利用神经谱块和分层投影网络。", "introduction":"潜在空间方法 (LSM) 提供高效的高维 PDE 求解方式。", "duration":24, "gpu_utilization":62, "memory_utilization":58, "power_usage":125, "cpu_percent":20, "memory_percent":55, "Params":6.8, "FLOPs":20.7, "Accuracy":81 },
      { "id":14, "name":"KNO", "price":82, "description":"KNO是一种无网格模型，通过逼近 Koopman 算子来线性化非线性 PDE。", "introduction":"KNO 适合非线性动力学的长期预测和可解释建模。", "duration":19, "gpu_utilization":52, "memory_utilization":44, "power_usage":105, "cpu_percent":19, "memory_percent":43, "Params":2.9, "FLOPs":9.7, "Accuracy":75 },
      { "id":15, "name":"UPS", "price":77, "description":"UPS是一个统一表示的基础模型，可在不同领域、维度和分辨率上求解 PDEs。", "introduction":"UPS 在 PDEBench 上取得最先进结果，展示了在多任务 PDE 求解上的强大能力。", "duration":40, "gpu_utilization":85, "memory_utilization":72, "power_usage":180, "cpu_percent":27, "memory_percent":70, "Params":18.6, "FLOPs":55.4, "Accuracy":90 },
   ];
   dataList = [
      [
      { "id": 1, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15},
      { "id": 2, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      { "id": 3, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      { "id": 4, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      { "id": 5, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      { "id": 6, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      { "id": 7, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      { "id": 8, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      { "id": 9, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      { "id": 10, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      { "id": 11, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      { "id": 12, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      ],
      [
         { "id": 1, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15},
         { "id": 2, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 3, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 4, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 5, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 6, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 7, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 8, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 9, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 10, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 11, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 12, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
      ],
      [
         { "id": 1, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15},
         { "id": 2, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 3, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 4, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 5, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 6, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 7, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 8, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 9, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 10, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 11, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         { "id": 12, "duration": 1, "gpu_utilization": 19, "memory_utilization": 19, "cpu_percent": 13, "memory_percent": 15 },
         ],
         // FNO
[
  {
    "id": 1,"duration": 1,
    "gpu_utilization": 61,
    "memory_utilization": 44,
    "cpu_percent": 16,
    "memory_percent": 39
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 58,
    "memory_utilization": 39,
    "cpu_percent": 18,
    "memory_percent": 39
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 59,
    "memory_utilization": 42,
    "cpu_percent": 18,
    "memory_percent": 42
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 54,
    "memory_utilization": 41,
    "cpu_percent": 16,
    "memory_percent": 38
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 54,
    "memory_utilization": 45,
    "cpu_percent": 18,
    "memory_percent": 39
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 55,
    "memory_utilization": 40,
    "cpu_percent": 18,
    "memory_percent": 38
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 56,
    "memory_utilization": 41,
    "cpu_percent": 20,
    "memory_percent": 40
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 56,
    "memory_utilization": 41,
    "cpu_percent": 18,
    "memory_percent": 40
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 58,
    "memory_utilization": 44,
    "cpu_percent": 17,
    "memory_percent": 42
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 59,
    "memory_utilization": 45,
    "cpu_percent": 16,
    "memory_percent": 41
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 63,
    "memory_utilization": 45,
    "cpu_percent": 17,
    "memory_percent": 39
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 61,
    "memory_utilization": 42,
    "cpu_percent": 19,
    "memory_percent": 39
  }
],
// DeepONet
[
  {
    "id": 1,
    "duration": 1,
    "gpu_utilization": 47,
    "memory_utilization": 35,
    "cpu_percent": 23,
    "memory_percent": 36
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 46,
    "memory_utilization": 38,
    "cpu_percent": 27,
    "memory_percent": 34
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 42,
    "memory_utilization": 37,
    "cpu_percent": 25,
    "memory_percent": 34
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 47,
    "memory_utilization": 40,
    "cpu_percent": 25,
    "memory_percent": 37
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 43,
    "memory_utilization": 36,
    "cpu_percent": 25,
    "memory_percent": 34
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 45,
    "memory_utilization": 38,
    "cpu_percent": 26,
    "memory_percent": 35
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 44,
    "memory_utilization": 37,
    "cpu_percent": 25,
    "memory_percent": 36
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 49,
    "memory_utilization": 37,
    "cpu_percent": 27,
    "memory_percent": 33
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 44,
    "memory_utilization": 37,
    "cpu_percent": 24,
    "memory_percent": 33
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 44,
    "memory_utilization": 38,
    "cpu_percent": 24,
    "memory_percent": 36
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 50,
    "memory_utilization": 40,
    "cpu_percent": 24,
    "memory_percent": 36
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 44,
    "memory_utilization": 35,
    "cpu_percent": 23,
    "memory_percent": 34
  }
],
// U-Net
[
  {
    "id": 1,
    "duration": 1,
    "gpu_utilization": 60,
    "memory_utilization": 52,
    "cpu_percent": 20,
    "memory_percent": 51
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 64,
    "memory_utilization": 52,
    "cpu_percent": 19,
    "memory_percent": 51
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 64,
    "memory_utilization": 54,
    "cpu_percent": 22,
    "memory_percent": 49
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 66,
    "memory_utilization": 57,
    "cpu_percent": 21,
    "memory_percent": 52
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 64,
    "memory_utilization": 53,
    "cpu_percent": 20,
    "memory_percent": 50
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 68,
    "memory_utilization": 56,
    "cpu_percent": 21,
    "memory_percent": 52
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 70,
    "memory_utilization": 54,
    "cpu_percent": 18,
    "memory_percent": 50
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 66,
    "memory_utilization": 54,
    "cpu_percent": 19,
    "memory_percent": 49
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 63,
    "memory_utilization": 57,
    "cpu_percent": 20,
    "memory_percent": 48
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 63,
    "memory_utilization": 52,
    "cpu_percent": 20,
    "memory_percent": 51
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 61,
    "memory_utilization": 55,
    "cpu_percent": 21,
    "memory_percent": 50
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 67,
    "memory_utilization": 54,
    "cpu_percent": 19,
    "memory_percent": 50
  }
],
// U-NO
[
  {
    "id": 1,
    "duration": 1,
    "gpu_utilization": 64,
    "memory_utilization": 54,
    "cpu_percent": 20,
    "memory_percent": 53
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 73,
    "memory_utilization": 50,
    "cpu_percent": 20,
    "memory_percent": 53
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 68,
    "memory_utilization": 52,
    "cpu_percent": 19,
    "memory_percent": 54
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 67,
    "memory_utilization": 52,
    "cpu_percent": 21,
    "memory_percent": 53
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 71,
    "memory_utilization": 54,
    "cpu_percent": 23,
    "memory_percent": 51
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 64,
    "memory_utilization": 50,
    "cpu_percent": 19,
    "memory_percent": 53
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 70,
    "memory_utilization": 51,
    "cpu_percent": 20,
    "memory_percent": 51
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 69,
    "memory_utilization": 49,
    "cpu_percent": 20,
    "memory_percent": 54
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 71,
    "memory_utilization": 54,
    "cpu_percent": 20,
    "memory_percent": 52
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 71,
    "memory_utilization": 53,
    "cpu_percent": 23,
    "memory_percent": 52
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 63,
    "memory_utilization": 51,
    "cpu_percent": 23,
    "memory_percent": 53
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 63,
    "memory_utilization": 52,
    "cpu_percent": 19,
    "memory_percent": 50
  }
],
// MPNN
[
  {
    "id": 1,
    "duration": 1,
    "gpu_utilization": 57,
    "memory_utilization": 49,
    "cpu_percent": 26,
    "memory_percent": 46
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 52,
    "memory_utilization": 51,
    "cpu_percent": 28,
    "memory_percent": 45
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 59,
    "memory_utilization": 48,
    "cpu_percent": 28,
    "memory_percent": 46
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 56,
    "memory_utilization": 45,
    "cpu_percent": 27,
    "memory_percent": 47
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 53,
    "memory_utilization": 49,
    "cpu_percent": 27,
    "memory_percent": 47
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 55,
    "memory_utilization": 51,
    "cpu_percent": 26,
    "memory_percent": 47
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 50,
    "memory_utilization": 50,
    "cpu_percent": 29,
    "memory_percent": 46
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 54,
    "memory_utilization": 45,
    "cpu_percent": 28,
    "memory_percent": 49
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 53,
    "memory_utilization": 46,
    "cpu_percent": 28,
    "memory_percent": 46
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 53,
    "memory_utilization": 51,
    "cpu_percent": 30,
    "memory_percent": 48
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 50,
    "memory_utilization": 45,
    "cpu_percent": 30,
    "memory_percent": 49
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 50,
    "memory_utilization": 47,
    "cpu_percent": 28,
    "memory_percent": 48
  }
],
// NUFNO
[
  {
    "id": 1,
    "duration": 1,
    "gpu_utilization": 65,
    "memory_utilization": 49,
    "cpu_percent": 23,
    "memory_percent": 43
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 55,
    "memory_utilization": 50,
    "cpu_percent": 24,
    "memory_percent": 44
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 55,
    "memory_utilization": 51,
    "cpu_percent": 20,
    "memory_percent": 44
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 56,
    "memory_utilization": 53,
    "cpu_percent": 21,
    "memory_percent": 47
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 65,
    "memory_utilization": 50,
    "cpu_percent": 22,
    "memory_percent": 46
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 62,
    "memory_utilization": 48,
    "cpu_percent": 22,
    "memory_percent": 47
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 59,
    "memory_utilization": 48,
    "cpu_percent": 21,
    "memory_percent": 43
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 63,
    "memory_utilization": 49,
    "cpu_percent": 21,
    "memory_percent": 44
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 61,
    "memory_utilization": 50,
    "cpu_percent": 20,
    "memory_percent": 43
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 63,
    "memory_utilization": 53,
    "cpu_percent": 23,
    "memory_percent": 47
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 60,
    "memory_utilization": 47,
    "cpu_percent": 23,
    "memory_percent": 44
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 60,
    "memory_utilization": 47,
    "cpu_percent": 24,
    "memory_percent": 44
  }
],
// GFormer
[
  {
    "id": 1,
    "duration": 1,
    "gpu_utilization": 73,
    "memory_utilization": 67,
    "cpu_percent": 26,
    "memory_percent": 60
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 82,
    "memory_utilization": 68,
    "cpu_percent": 24,
    "memory_percent": 62
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 79,
    "memory_utilization": 63,
    "cpu_percent": 26,
    "memory_percent": 62
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 78,
    "memory_utilization": 68,
    "cpu_percent": 24,
    "memory_percent": 60
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 74,
    "memory_utilization": 67,
    "cpu_percent": 23,
    "memory_percent": 59
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 75,
    "memory_utilization": 67,
    "cpu_percent": 26,
    "memory_percent": 60
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 72,
    "memory_utilization": 63,
    "cpu_percent": 23,
    "memory_percent": 62
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 73,
    "memory_utilization": 64,
    "cpu_percent": 25,
    "memory_percent": 60
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 74,
    "memory_utilization": 65,
    "cpu_percent": 23,
    "memory_percent": 60
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 81,
    "memory_utilization": 68,
    "cpu_percent": 22,
    "memory_percent": 59
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 80,
    "memory_utilization": 64,
    "cpu_percent": 23,
    "memory_percent": 59
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 78,
    "memory_utilization": 66,
    "cpu_percent": 26,
    "memory_percent": 60
  }
],
// OFormer
[
  {
    "id": 1,
    "duration": 1,
    "gpu_utilization": 83,
    "memory_utilization": 72,
    "cpu_percent": 27,
    "memory_percent": 68
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 81,
    "memory_utilization": 72,
    "cpu_percent": 27,
    "memory_percent": 70
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 76,
    "memory_utilization": 73,
    "cpu_percent": 25,
    "memory_percent": 70
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 75,
    "memory_utilization": 71,
    "cpu_percent": 28,
    "memory_percent": 68
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 85,
    "memory_utilization": 73,
    "cpu_percent": 24,
    "memory_percent": 67
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 77,
    "memory_utilization": 69,
    "cpu_percent": 27,
    "memory_percent": 68
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 77,
    "memory_utilization": 67,
    "cpu_percent": 25,
    "memory_percent": 69
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 81,
    "memory_utilization": 73,
    "cpu_percent": 27,
    "memory_percent": 66
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 85,
    "memory_utilization": 69,
    "cpu_percent": 27,
    "memory_percent": 69
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 85,
    "memory_utilization": 71,
    "cpu_percent": 27,
    "memory_percent": 66
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 77,
    "memory_utilization": 73,
    "cpu_percent": 24,
    "memory_percent": 69
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 79,
    "memory_utilization": 72,
    "cpu_percent": 27,
    "memory_percent": 68
  }
],
// GNOT
[
  {
    "id": 1,
    "duration": 1,
    "gpu_utilization": 75,
    "memory_utilization": 69,
    "cpu_percent": 24,
    "memory_percent": 61
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 70,
    "memory_utilization": 63,
    "cpu_percent": 22,
    "memory_percent": 63
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 73,
    "memory_utilization": 65,
    "cpu_percent": 22,
    "memory_percent": 63
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 80,
    "memory_utilization": 63,
    "cpu_percent": 24,
    "memory_percent": 64
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 76,
    "memory_utilization": 69,
    "cpu_percent": 22,
    "memory_percent": 62
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 80,
    "memory_utilization": 63,
    "cpu_percent": 25,
    "memory_percent": 62
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 79,
    "memory_utilization": 67,
    "cpu_percent": 21,
    "memory_percent": 61
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 76,
    "memory_utilization": 68,
    "cpu_percent": 22,
    "memory_percent": 61
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 77,
    "memory_utilization": 66,
    "cpu_percent": 21,
    "memory_percent": 62
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 71,
    "memory_utilization": 69,
    "cpu_percent": 22,
    "memory_percent": 64
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 71,
    "memory_utilization": 64,
    "cpu_percent": 22,
    "memory_percent": 64
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 80,
    "memory_utilization": 68,
    "cpu_percent": 21,
    "memory_percent": 64
  }
],
// LSM
[
  {
    "id": 1,
    "duration": 1,
    "gpu_utilization": 58,
    "memory_utilization": 56,
    "cpu_percent": 20,
    "memory_percent": 55
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 63,
    "memory_utilization": 59,
    "cpu_percent": 22,
    "memory_percent": 54
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 67,
    "memory_utilization": 57,
    "cpu_percent": 20,
    "memory_percent": 57
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 65,
    "memory_utilization": 59,
    "cpu_percent": 19,
    "memory_percent": 53
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 66,
    "memory_utilization": 55,
    "cpu_percent": 19,
    "memory_percent": 55
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 58,
    "memory_utilization": 59,
    "cpu_percent": 18,
    "memory_percent": 55
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 60,
    "memory_utilization": 57,
    "cpu_percent": 19,
    "memory_percent": 56
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 62,
    "memory_utilization": 57,
    "cpu_percent": 21,
    "memory_percent": 54
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 58,
    "memory_utilization": 59,
    "cpu_percent": 19,
    "memory_percent": 54
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 59,
    "memory_utilization": 58,
    "cpu_percent": 21,
    "memory_percent": 56
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 65,
    "memory_utilization": 57,
    "cpu_percent": 21,
    "memory_percent": 57
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 57,
    "memory_utilization": 59,
    "cpu_percent": 21,
    "memory_percent": 56
  }
],
// KNO
[
  {
    "id": 1,
    "duration": 1,
    "gpu_utilization": 55,
    "memory_utilization": 42,
    "cpu_percent": 20,
    "memory_percent": 44
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 49,
    "memory_utilization": 42,
    "cpu_percent": 21,
    "memory_percent": 41
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 52,
    "memory_utilization": 46,
    "cpu_percent": 19,
    "memory_percent": 45
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 54,
    "memory_utilization": 45,
    "cpu_percent": 19,
    "memory_percent": 41
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 54,
    "memory_utilization": 45,
    "cpu_percent": 21,
    "memory_percent": 45
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 53,
    "memory_utilization": 46,
    "cpu_percent": 21,
    "memory_percent": 42
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 54,
    "memory_utilization": 47,
    "cpu_percent": 21,
    "memory_percent": 42
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 56,
    "memory_utilization": 42,
    "cpu_percent": 17,
    "memory_percent": 43
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 55,
    "memory_utilization": 44,
    "cpu_percent": 19,
    "memory_percent": 45
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 57,
    "memory_utilization": 45,
    "cpu_percent": 17,
    "memory_percent": 42
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 56,
    "memory_utilization": 47,
    "cpu_percent": 17,
    "memory_percent": 42
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 50,
    "memory_utilization": 43,
    "cpu_percent": 17,
    "memory_percent": 45
  }
],
// UPS
[
  {
    "id": 1,
    "duration": 1,
    "gpu_utilization": 87,
    "memory_utilization": 71,
    "cpu_percent": 26,
    "memory_percent": 68
  },
  {
    "id": 2,
    "duration": 1,
    "gpu_utilization": 81,
    "memory_utilization": 71,
    "cpu_percent": 29,
    "memory_percent": 69
  },
  {
    "id": 3,
    "duration": 1,
    "gpu_utilization": 86,
    "memory_utilization": 72,
    "cpu_percent": 27,
    "memory_percent": 72
  },
  {
    "id": 4,
    "duration": 1,
    "gpu_utilization": 88,
    "memory_utilization": 70,
    "cpu_percent": 26,
    "memory_percent": 69
  },
  {
    "id": 5,
    "duration": 1,
    "gpu_utilization": 84,
    "memory_utilization": 72,
    "cpu_percent": 27,
    "memory_percent": 72
  },
  {
    "id": 6,
    "duration": 1,
    "gpu_utilization": 89,
    "memory_utilization": 72,
    "cpu_percent": 25,
    "memory_percent": 71
  },
  {
    "id": 7,
    "duration": 1,
    "gpu_utilization": 87,
    "memory_utilization": 69,
    "cpu_percent": 28,
    "memory_percent": 72
  },
  {
    "id": 8,
    "duration": 1,
    "gpu_utilization": 85,
    "memory_utilization": 75,
    "cpu_percent": 28,
    "memory_percent": 70
  },
  {
    "id": 9,
    "duration": 1,
    "gpu_utilization": 89,
    "memory_utilization": 73,
    "cpu_percent": 25,
    "memory_percent": 72
  },
  {
    "id": 10,
    "duration": 1,
    "gpu_utilization": 85,
    "memory_utilization": 74,
    "cpu_percent": 28,
    "memory_percent": 71
  },
  {
    "id": 11,
    "duration": 1,
    "gpu_utilization": 86,
    "memory_utilization": 71,
    "cpu_percent": 27,
    "memory_percent": 71
  },
  {
    "id": 12,
    "duration": 1,
    "gpu_utilization": 81,
    "memory_utilization": 71,
    "cpu_percent": 27,
    "memory_percent": 68
  }
]
   ];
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
        categories:["0s","10s","20s","30s","40s","50s","60s","70s","80s","90s","100s","final"]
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
           data: [this.dataList[this.dataIndex][0].gpu_utilization, this.dataList[this.dataIndex][1].gpu_utilization,
              this.dataList[this.dataIndex][2].gpu_utilization, this.dataList[this.dataIndex][3].gpu_utilization,
              this.dataList[this.dataIndex][4].gpu_utilization, this.dataList[this.dataIndex][5].gpu_utilization,
              this.dataList[this.dataIndex][6].gpu_utilization, this.dataList[this.dataIndex][7].gpu_utilization,
              this.dataList[this.dataIndex][8].gpu_utilization, this.dataList[this.dataIndex][9].gpu_utilization,
              this.dataList[this.dataIndex][10].gpu_utilization,this.dataList[this.dataIndex][11].gpu_utilization,]
        },
        {
           name: 'memory_utilization',
           data: [this.dataList[this.dataIndex][0].memory_utilization, this.dataList[this.dataIndex][1].memory_utilization,
              this.dataList[this.dataIndex][2].memory_utilization, this.dataList[this.dataIndex][3].memory_utilization,
              this.dataList[this.dataIndex][4].memory_utilization, this.dataList[this.dataIndex][5].memory_utilization,
              this.dataList[this.dataIndex][6].memory_utilization, this.dataList[this.dataIndex][7].memory_utilization,
              this.dataList[this.dataIndex][8].memory_utilization, this.dataList[this.dataIndex][9].memory_utilization,
              this.dataList[this.dataIndex][10].memory_utilization,this.dataList[this.dataIndex][11].memory_utilization,]
        },
        {
           name: 'cpu_percent',
           data: [this.dataList[this.dataIndex][0].cpu_percent, this.dataList[this.dataIndex][1].cpu_percent,
              this.dataList[this.dataIndex][2].cpu_percent, this.dataList[this.dataIndex][3].cpu_percent,
              this.dataList[this.dataIndex][4].cpu_percent, this.dataList[this.dataIndex][5].cpu_percent,
              this.dataList[this.dataIndex][6].cpu_percent, this.dataList[this.dataIndex][7].cpu_percent,
              this.dataList[this.dataIndex][8].cpu_percent, this.dataList[this.dataIndex][9].cpu_percent,
              this.dataList[this.dataIndex][10].cpu_percent,this.dataList[this.dataIndex][11].cpu_percent,]
        },
        {
           name: 'memory_percent',
           data: [this.dataList[this.dataIndex][0].memory_percent, this.dataList[this.dataIndex][1].memory_percent,
              this.dataList[this.dataIndex][2].memory_percent, this.dataList[this.dataIndex][3].memory_percent,
              this.dataList[this.dataIndex][4].memory_percent, this.dataList[this.dataIndex][5].memory_percent,
              this.dataList[this.dataIndex][6].memory_percent, this.dataList[this.dataIndex][7].memory_percent,
              this.dataList[this.dataIndex][8].memory_percent, this.dataList[this.dataIndex][9].memory_percent,
              this.dataList[this.dataIndex][10].memory_percent,this.dataList[this.dataIndex][11].memory_percent,]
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
         categories: ["0s","10s","20s","30s","40s","50s","60s","70s","80s","90s","100s","final"]
    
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
            name: 'cpu_percent (%)',
            data: [this.dataList[this.dataIndex][0].cpu_percent, this.dataList[this.dataIndex][1].cpu_percent,
            this.dataList[this.dataIndex][2].cpu_percent, this.dataList[this.dataIndex][3].cpu_percent,
            this.dataList[this.dataIndex][4].cpu_percent, this.dataList[this.dataIndex][5].cpu_percent,
            this.dataList[this.dataIndex][6].cpu_percent, this.dataList[this.dataIndex][7].cpu_percent,
            this.dataList[this.dataIndex][8].cpu_percent, this.dataList[this.dataIndex][9].cpu_percent,
            this.dataList[this.dataIndex][10].cpu_percent,this.dataList[this.dataIndex][11].cpu_percent,],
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
         categories: ["0s","10s","20s","30s","40s","50s","60s","70s","80s","90s","100s","final"]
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
            data: [this.dataList[this.dataIndex][0].gpu_utilization, this.dataList[this.dataIndex][1].gpu_utilization,
            this.dataList[this.dataIndex][2].gpu_utilization, this.dataList[this.dataIndex][3].gpu_utilization,
            this.dataList[this.dataIndex][4].gpu_utilization, this.dataList[this.dataIndex][5].gpu_utilization,
            this.dataList[this.dataIndex][6].gpu_utilization, this.dataList[this.dataIndex][7].gpu_utilization,
            this.dataList[this.dataIndex][8].gpu_utilization, this.dataList[this.dataIndex][9].gpu_utilization,
            this.dataList[this.dataIndex][10].gpu_utilization,this.dataList[this.dataIndex][11].gpu_utilization,]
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
         categories: ["0s","10s","20s","30s","40s","50s","60s","70s","80s","90s","100s","final"]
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
            data:  [this.dataList[this.dataIndex][0].memory_utilization, this.dataList[this.dataIndex][1].memory_utilization,
            this.dataList[this.dataIndex][2].memory_utilization, this.dataList[this.dataIndex][3].memory_utilization,
            this.dataList[this.dataIndex][4].memory_utilization, this.dataList[this.dataIndex][5].memory_utilization,
            this.dataList[this.dataIndex][6].memory_utilization, this.dataList[this.dataIndex][7].memory_utilization,
            this.dataList[this.dataIndex][8].memory_utilization, this.dataList[this.dataIndex][9].memory_utilization,
            this.dataList[this.dataIndex][10].memory_utilization,this.dataList[this.dataIndex][11].memory_utilization,],
            
         }, {
            name: 'memory_percent (%)',
            data: [this.dataList[this.dataIndex][0].cpu_percent, this.dataList[this.dataIndex][1].cpu_percent,
              this.dataList[this.dataIndex][2].cpu_percent, this.dataList[this.dataIndex][3].cpu_percent,
              this.dataList[this.dataIndex][4].cpu_percent, this.dataList[this.dataIndex][5].cpu_percent,
              this.dataList[this.dataIndex][6].cpu_percent, this.dataList[this.dataIndex][7].cpu_percent,
              this.dataList[this.dataIndex][8].cpu_percent, this.dataList[this.dataIndex][9].cpu_percent,
              this.dataList[this.dataIndex][10].cpu_percent,this.dataList[this.dataIndex][11].cpu_percent,]
            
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
         categories: ["0s","10s","20s","30s","40s","50s","60s","70s","80s","90s","100s","final"],
         
      },
      colorAxis : {
         min: 0,
         minColor: '#FFFFFF',
         
      },
  
  
      series : [{
         name: '各项资源利用率采样热图',
         borderWidth: 1,
         data: [[0, 0, this.dataList[this.dataIndex][0].gpu_utilization],
            [0, 1, this.dataList[this.dataIndex][1].gpu_utilization],
            [0, 2, this.dataList[this.dataIndex][2].gpu_utilization],
            [0, 3, this.dataList[this.dataIndex][3].gpu_utilization],
            [0, 4, this.dataList[this.dataIndex][4].gpu_utilization],
            [0, 5, this.dataList[this.dataIndex][5].gpu_utilization],
            [0, 6, this.dataList[this.dataIndex][6].gpu_utilization],
            [0, 7, this.dataList[this.dataIndex][7].gpu_utilization],
            [0, 8, this.dataList[this.dataIndex][8].gpu_utilization],
            [0, 9, this.dataList[this.dataIndex][9].gpu_utilization],
            [0, 10, this.dataList[this.dataIndex][10].gpu_utilization],
            [0, 11, this.dataList[this.dataIndex][11].gpu_utilization],

            

            [1, 0, this.dataList[this.dataIndex][0].memory_utilization],
            [1, 1, this.dataList[this.dataIndex][1].memory_utilization],
            [1, 2, this.dataList[this.dataIndex][2].memory_utilization],
            [1, 3, this.dataList[this.dataIndex][3].memory_utilization],
            [1, 4, this.dataList[this.dataIndex][4].memory_utilization],
            [1, 5, this.dataList[this.dataIndex][5].memory_utilization],
            [1, 6, this.dataList[this.dataIndex][6].memory_utilization],
            [1, 7, this.dataList[this.dataIndex][7].memory_utilization],
            [1, 8, this.dataList[this.dataIndex][8].memory_utilization],
            [1, 9, this.dataList[this.dataIndex][9].memory_utilization],
            [1, 10, this.dataList[this.dataIndex][10].memory_utilization],
            [1, 11, this.dataList[this.dataIndex][11].memory_utilization],


            [2, 0, this.dataList[this.dataIndex][0].cpu_percent],
            [2, 1, this.dataList[this.dataIndex][1].cpu_percent],
            [2, 2, this.dataList[this.dataIndex][2].cpu_percent],
            [2, 3, this.dataList[this.dataIndex][3].cpu_percent],
            [2, 4, this.dataList[this.dataIndex][4].cpu_percent],
            [2, 5, this.dataList[this.dataIndex][5].cpu_percent],
            [2, 6, this.dataList[this.dataIndex][6].cpu_percent],
            [2, 7, this.dataList[this.dataIndex][7].cpu_percent],
            [2, 8, this.dataList[this.dataIndex][8].cpu_percent],
            [2, 9, this.dataList[this.dataIndex][9].cpu_percent],
            [2, 10, this.dataList[this.dataIndex][10].cpu_percent],
            [2, 11, this.dataList[this.dataIndex][11].cpu_percent],

            [3, 0, this.dataList[this.dataIndex][0].memory_percent],
            [3, 1, this.dataList[this.dataIndex][1].memory_percent],
            [3, 2, this.dataList[this.dataIndex][2].memory_percent],
            [3, 3, this.dataList[this.dataIndex][3].memory_percent],
            [3, 4, this.dataList[this.dataIndex][4].memory_percent],
            [3, 5, this.dataList[this.dataIndex][5].memory_percent],
            [3, 6, this.dataList[this.dataIndex][6].memory_percent],
            [3, 7, this.dataList[this.dataIndex][7].memory_percent],
            [3, 8, this.dataList[this.dataIndex][8].memory_percent],
            [3, 9, this.dataList[this.dataIndex][9].memory_percent],
            [3, 10, this.dataList[this.dataIndex][10].memory_percent],
            [3, 11, this.dataList[this.dataIndex][11].memory_percent],

         ],
            dataLabels: {
               enabled: true,
               color: '#000000'
            }
      
         
      }]as any
     
   };

  constructor(private route: ActivatedRoute,
    private cartService: CartService,public http: HttpClient) { }
  addToCart() {
     
    
     this.draw();
     console.log("finish")
     window.alert('评测已完成，请前往分析界面查看!');
     
   }
   upload() {
      window.alert('调试结果上传成功！');
   }
   draw() {
      this.chartOptions = {   
         chart: {
            type: "spline"
         },
         title: {
            text: "资源利用率采样情况"
         },
        
         xAxis:{
            categories:["0s","10s","20s","30s","40s","50s","60s","70s","80s","90s","100s","final"]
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
               data: [this.dataList[this.dataIndex][0].gpu_utilization, this.dataList[this.dataIndex][1].gpu_utilization,
                  this.dataList[this.dataIndex][2].gpu_utilization, this.dataList[this.dataIndex][3].gpu_utilization,
                  this.dataList[this.dataIndex][4].gpu_utilization, this.dataList[this.dataIndex][5].gpu_utilization,
                  this.dataList[this.dataIndex][6].gpu_utilization, this.dataList[this.dataIndex][7].gpu_utilization,
                  this.dataList[this.dataIndex][8].gpu_utilization, this.dataList[this.dataIndex][9].gpu_utilization,
                  this.dataList[this.dataIndex][10].gpu_utilization,this.dataList[this.dataIndex][11].gpu_utilization,]
            },
            {
               name: 'memory_utilization',
               data: [this.dataList[this.dataIndex][0].memory_utilization, this.dataList[this.dataIndex][1].memory_utilization,
                  this.dataList[this.dataIndex][2].memory_utilization, this.dataList[this.dataIndex][3].memory_utilization,
                  this.dataList[this.dataIndex][4].memory_utilization, this.dataList[this.dataIndex][5].memory_utilization,
                  this.dataList[this.dataIndex][6].memory_utilization, this.dataList[this.dataIndex][7].memory_utilization,
                  this.dataList[this.dataIndex][8].memory_utilization, this.dataList[this.dataIndex][9].memory_utilization,
                  this.dataList[this.dataIndex][10].memory_utilization,this.dataList[this.dataIndex][11].memory_utilization,]
            },
            {
               name: 'cpu_percent',
               data: [this.dataList[this.dataIndex][0].cpu_percent, this.dataList[this.dataIndex][1].cpu_percent,
                  this.dataList[this.dataIndex][2].cpu_percent, this.dataList[this.dataIndex][3].cpu_percent,
                  this.dataList[this.dataIndex][4].cpu_percent, this.dataList[this.dataIndex][5].cpu_percent,
                  this.dataList[this.dataIndex][6].cpu_percent, this.dataList[this.dataIndex][7].cpu_percent,
                  this.dataList[this.dataIndex][8].cpu_percent, this.dataList[this.dataIndex][9].cpu_percent,
                  this.dataList[this.dataIndex][10].cpu_percent,this.dataList[this.dataIndex][11].cpu_percent,]
            },
            {
               name: 'memory_percent',
               data: [this.dataList[this.dataIndex][0].memory_percent, this.dataList[this.dataIndex][1].memory_percent,
                  this.dataList[this.dataIndex][2].memory_percent, this.dataList[this.dataIndex][3].memory_percent,
                  this.dataList[this.dataIndex][4].memory_percent, this.dataList[this.dataIndex][5].memory_percent,
                  this.dataList[this.dataIndex][6].memory_percent, this.dataList[this.dataIndex][7].memory_percent,
                  this.dataList[this.dataIndex][8].memory_percent, this.dataList[this.dataIndex][9].memory_percent,
                  this.dataList[this.dataIndex][10].memory_percent,this.dataList[this.dataIndex][11].memory_percent,]
            } as any
        ]
         
      };
      this.chartOptions1 = {   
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
       this.chartOptions_cpu = {   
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
            categories: ["0s","10s","20s","30s","40s","50s","60s","70s","80s","90s","100s","final"]
       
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
               name: 'cpu_percent (%)',
               data: [this.dataList[this.dataIndex][0].cpu_percent, this.dataList[this.dataIndex][1].cpu_percent,
               this.dataList[this.dataIndex][2].cpu_percent, this.dataList[this.dataIndex][3].cpu_percent,
               this.dataList[this.dataIndex][4].cpu_percent, this.dataList[this.dataIndex][5].cpu_percent,
               this.dataList[this.dataIndex][6].cpu_percent, this.dataList[this.dataIndex][7].cpu_percent,
               this.dataList[this.dataIndex][8].cpu_percent, this.dataList[this.dataIndex][9].cpu_percent,
               this.dataList[this.dataIndex][10].cpu_percent,this.dataList[this.dataIndex][11].cpu_percent,],
               color:'green',
            }, 
         ]as any
      };
       this.chartOptions_cpu_pie = {   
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
       this.chartOptions_gpu = {   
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
            categories: ["0s","10s","20s","30s","40s","50s","60s","70s","80s","90s","100s","final"]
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
               data: [this.dataList[this.dataIndex][0].gpu_utilization, this.dataList[this.dataIndex][1].gpu_utilization,
               this.dataList[this.dataIndex][2].gpu_utilization, this.dataList[this.dataIndex][3].gpu_utilization,
               this.dataList[this.dataIndex][4].gpu_utilization, this.dataList[this.dataIndex][5].gpu_utilization,
               this.dataList[this.dataIndex][6].gpu_utilization, this.dataList[this.dataIndex][7].gpu_utilization,
               this.dataList[this.dataIndex][8].gpu_utilization, this.dataList[this.dataIndex][9].gpu_utilization,
               this.dataList[this.dataIndex][10].gpu_utilization,this.dataList[this.dataIndex][11].gpu_utilization,]
            }, 
         ]as any
      };
       this.chartOptions_gpu_pie = {   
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
       this.chartOptions_mem = {   
         chart: {
            type: 'area'
         },
         title: {
            text: '内存相关参数变化图'
         },
        
       
         xAxis:{
            categories: ["0s","10s","20s","30s","40s","50s","60s","70s","80s","90s","100s","final"]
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
               data:  [this.dataList[this.dataIndex][0].memory_utilization, this.dataList[this.dataIndex][1].memory_utilization,
               this.dataList[this.dataIndex][2].memory_utilization, this.dataList[this.dataIndex][3].memory_utilization,
               this.dataList[this.dataIndex][4].memory_utilization, this.dataList[this.dataIndex][5].memory_utilization,
               this.dataList[this.dataIndex][6].memory_utilization, this.dataList[this.dataIndex][7].memory_utilization,
               this.dataList[this.dataIndex][8].memory_utilization, this.dataList[this.dataIndex][9].memory_utilization,
               this.dataList[this.dataIndex][10].memory_utilization,this.dataList[this.dataIndex][11].memory_utilization,],
               
            }, {
               name: 'memory_percent (%)',
               data: [this.dataList[this.dataIndex][0].cpu_percent, this.dataList[this.dataIndex][1].cpu_percent,
                 this.dataList[this.dataIndex][2].cpu_percent, this.dataList[this.dataIndex][3].cpu_percent,
                 this.dataList[this.dataIndex][4].cpu_percent, this.dataList[this.dataIndex][5].cpu_percent,
                 this.dataList[this.dataIndex][6].cpu_percent, this.dataList[this.dataIndex][7].cpu_percent,
                 this.dataList[this.dataIndex][8].cpu_percent, this.dataList[this.dataIndex][9].cpu_percent,
                 this.dataList[this.dataIndex][10].cpu_percent,this.dataList[this.dataIndex][11].cpu_percent,]
               
            } 
         ]as any
      };
       this.chartOptions_mem_pie = {   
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
      
      this.chartOptions_map = {   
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
            categories: ["0s","10s","20s","30s","40s","50s","60s","70s","80s","90s","100s","final"],
            
         },
         colorAxis : {
            min: 0,
            minColor: '#FFFFFF',
            
         },
     
     
         series : [{
            name: '各项资源利用率采样热图',
            borderWidth: 1,
            data: [[0, 0, this.dataList[this.dataIndex][0].gpu_utilization],
               [0, 1, this.dataList[this.dataIndex][1].gpu_utilization],
               [0, 2, this.dataList[this.dataIndex][2].gpu_utilization],
               [0, 3, this.dataList[this.dataIndex][3].gpu_utilization],
               [0, 4, this.dataList[this.dataIndex][4].gpu_utilization],
               [0, 5, this.dataList[this.dataIndex][5].gpu_utilization],
               [0, 6, this.dataList[this.dataIndex][6].gpu_utilization],
               [0, 7, this.dataList[this.dataIndex][7].gpu_utilization],
               [0, 8, this.dataList[this.dataIndex][8].gpu_utilization],
               [0, 9, this.dataList[this.dataIndex][9].gpu_utilization],
               [0, 10, this.dataList[this.dataIndex][10].gpu_utilization],
               [0, 11, this.dataList[this.dataIndex][11].gpu_utilization],
   
               
   
               [1, 0, this.dataList[this.dataIndex][0].memory_utilization],
               [1, 1, this.dataList[this.dataIndex][1].memory_utilization],
               [1, 2, this.dataList[this.dataIndex][2].memory_utilization],
               [1, 3, this.dataList[this.dataIndex][3].memory_utilization],
               [1, 4, this.dataList[this.dataIndex][4].memory_utilization],
               [1, 5, this.dataList[this.dataIndex][5].memory_utilization],
               [1, 6, this.dataList[this.dataIndex][6].memory_utilization],
               [1, 7, this.dataList[this.dataIndex][7].memory_utilization],
               [1, 8, this.dataList[this.dataIndex][8].memory_utilization],
               [1, 9, this.dataList[this.dataIndex][9].memory_utilization],
               [1, 10, this.dataList[this.dataIndex][10].memory_utilization],
               [1, 11, this.dataList[this.dataIndex][11].memory_utilization],
   
   
               [2, 0, this.dataList[this.dataIndex][0].cpu_percent],
               [2, 1, this.dataList[this.dataIndex][1].cpu_percent],
               [2, 2, this.dataList[this.dataIndex][2].cpu_percent],
               [2, 3, this.dataList[this.dataIndex][3].cpu_percent],
               [2, 4, this.dataList[this.dataIndex][4].cpu_percent],
               [2, 5, this.dataList[this.dataIndex][5].cpu_percent],
               [2, 6, this.dataList[this.dataIndex][6].cpu_percent],
               [2, 7, this.dataList[this.dataIndex][7].cpu_percent],
               [2, 8, this.dataList[this.dataIndex][8].cpu_percent],
               [2, 9, this.dataList[this.dataIndex][9].cpu_percent],
               [2, 10, this.dataList[this.dataIndex][10].cpu_percent],
               [2, 11, this.dataList[this.dataIndex][11].cpu_percent],
   
               [3, 0, this.dataList[this.dataIndex][0].memory_percent],
               [3, 1, this.dataList[this.dataIndex][1].memory_percent],
               [3, 2, this.dataList[this.dataIndex][2].memory_percent],
               [3, 3, this.dataList[this.dataIndex][3].memory_percent],
               [3, 4, this.dataList[this.dataIndex][4].memory_percent],
               [3, 5, this.dataList[this.dataIndex][5].memory_percent],
               [3, 6, this.dataList[this.dataIndex][6].memory_percent],
               [3, 7, this.dataList[this.dataIndex][7].memory_percent],
               [3, 8, this.dataList[this.dataIndex][8].memory_percent],
               [3, 9, this.dataList[this.dataIndex][9].memory_percent],
               [3, 10, this.dataList[this.dataIndex][10].memory_percent],
               [3, 11, this.dataList[this.dataIndex][11].memory_percent],
   
            ],
               dataLabels: {
                  enabled: true,
                  color: '#000000'
               }
         
            
         }]as any
        
      };
      this.dataSource = [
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
      this.value_cpu = this.data[this.dataIndex].cpu_percent;
      this.value_gpu = this.data[this.dataIndex].gpu_utilization;
      this.value_memu = this.data[this.dataIndex].memory_utilization;
      this.value_memp = this.data[this.dataIndex].memory_percent;
      console.log(132)
      console.log(this.dataIndex)
      console.log(this.dataSource)
      console.log(132)
   }
   reset() {
      this.value_cpu = 11.093;
      this.value_gpu = 44.724;
      this.value_memu = 20.88;
      this.value_memp = 61.391;
      window.alert('重置成功！');
   }
    getapi() : Observable<any>{
         return this.http.get("/api/black/model/getResourceUsage");
      }
   getData() {
      
   // var api = "后端接口";
   // this.http.get(api).subscribe(response => {
   // console.log(response);
      // });
      
      this.getapi().subscribe(response => {
         // console.log(response);
         if(this.dataIndex==0){
         this.data[this.dataIndex].id = 1;
         this.data[this.dataIndex].name = response[6000].modelName;
         this.data[this.dataIndex].price = 19;
         this.data[this.dataIndex].description = response[6000].frameName;
         this.data[this.dataIndex].introduction = "+++";
         this.data[this.dataIndex].duration = response[6000].duration;
         this.data[this.dataIndex].gpu_utilization = response[6000].gpuUtilization;
         this.data[this.dataIndex].memory_utilization = response[6000].memoryUtilization;
         this.data[this.dataIndex].cpu_percent = response[6000].cpuPercent;
         this.data[this.dataIndex].memory_percent = response[6000].memoryPercent;
         this.data[this.dataIndex].FLOPs = 1;
         this.data[this.dataIndex].Params = 99;
         var i = 0;
         for (i = 0; i < 11; i++){
            this.dataList[this.dataIndex][i].cpu_percent = response[5 * i].cpuPercent;
            this.dataList[this.dataIndex][i].duration = response[5 * i].duration;
            this.dataList[this.dataIndex][i].memory_percent = response[5 * i].memoryPercent;
            this.dataList[this.dataIndex][i].gpu_utilization = response[5 * i].gpuUtilization;
            this.dataList[this.dataIndex][i].memory_utilization = response[5 * i].memoryUtilization;
         }
         this.dataList[this.dataIndex][11].cpu_percent = response[6000].cpuPercent;
         this.dataList[this.dataIndex][11].duration = response[6000].duration;
         this.dataList[this.dataIndex][11].memory_percent = response[6000].memoryPercent;
         this.dataList[this.dataIndex][11].gpu_utilization = response[6000].gpuUtilization;
         this.dataList[this.dataIndex][11].memory_utilization = response[6000].memoryUtilization;}

      });
      console.log(this.data)
      console.log(this.dataList[this.dataIndex]);
      console.log(123)
      console.log(this.dataIndex)
   }
  
  ngOnInit() {
    // First get the product id from the current route.
    const routeParams = this.route.snapshot.paramMap;
    const productIdFromRoute = Number(routeParams.get('productId'));
  
  
    // Find the product that correspond with the id provided in route.
    this.product = products.find(product => product.id === productIdFromRoute);
     // this.dataSource = this.dataSource.push(this.product);
     this.getData();
   }
   getIndex() {
      const routeParams = this.route.snapshot.paramMap;
      const productIdFromRoute = Number(routeParams.get('productId'));
      console.log(9999999)
      console.log(productIdFromRoute)
      console.log(9999999)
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
   { parameter: 'Name', value: this.data[this.dataIndex].name },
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
