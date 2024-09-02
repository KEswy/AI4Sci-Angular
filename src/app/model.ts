export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  introduction: string;
  duration: number;
  gpu_utilization: number;
  memory_utilization: number;
  power_usage: number;
  cpu_percent: number;
  memory_percent: number;
  Params: number;
  FLOPs: number;


}

export const products = [
  {
    id: 1,
    name: 'SyMat',
    price: 80.23,
    description: 'xxxxx',
    introduction: 'SyMat',
    duration: 59.766,
    gpu_utilization: 44.724,
    memory_utilization: 20.880,
    power_usage: 59.759,
    cpu_percent: 11.093,
    memory_percent: 61.391,
    Params: 144,
    FLOPs:565
  },
  {
    id: 2,
    name: 'Matformer',
    price: 69.9,
    description: 'xxxx',
    introduction: 'Matformer',
    duration: 279.674,
    gpu_utilization: 57.340,
    memory_utilization: 52.779,
    power_usage: 137.615,
    cpu_percent: 10.778,
    memory_percent: 57.973,
    Params: 191,
    FLOPs:4507
  }, {
    id: 3,
    name: 'CrystalMELA_ExRT',
    price: 49.9,
    description: 'ExRT是传统机器学习模型',
    introduction: 'ExRT是传统机器学习模型',
    duration: 6.047,
    gpu_utilization: 11.003,
    memory_utilization: 6.495,
    power_usage: 17.624,
    cpu_percent: 60.345,
    memory_percent: 67.231,
    Params: 0,
    FLOPs:0
  }
  
];


/*
Copyright Google LLC. All Rights Reserved.
Use of this source code is governed by an MIT-style license that
can be found in the LICENSE file at https://angular.io/license
*/