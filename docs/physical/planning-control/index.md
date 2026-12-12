---
title: 运动规划与自动控制
sidebar_position: 1
slug: /physical/planning-control/
---
# 运动规划与自动控制

本专题覆盖：运动学、动力学、状态估计、PID、状态空间、MPC、轨迹优化与路径规划。

> 专题索引 · 待持续补充经过验证的笔记、源码分析和实验。

## 感知—决策—控制闭环

```mermaid
flowchart LR
  S[传感器] --> E[状态估计]
  E --> P[运动规划]
  P --> C[反馈控制]
  C --> A[执行器]
  A --> W[物理系统]
  W --> S
```

规划产生目标轨迹，控制器根据状态误差生成执行量；实际系统还要处理执行器约束、时延和扰动。

## 下属专题

- [运动规划算法](motion-planning.md)：运动学建模、配置空间、碰撞检测、A*、Dijkstra、RRT、轨迹生成与优化。
- [自动控制理论](automatic-control.md)：反馈与稳定性、传递函数、PID、频域分析、状态空间、观测器、LQR、MPC。
