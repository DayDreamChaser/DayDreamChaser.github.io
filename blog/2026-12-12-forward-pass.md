---
title: 用 NumPy 理解神经网络的前向传播
slug: numpy-forward-pass
domains: [ai, mathematics]
tags: [deep-learning, numpy, algebra]
description: 跟踪两层网络中输入、权重和偏置的形状，看看矩阵乘法如何把样本变成预测值。
---

用 NumPy 写全连接层时，最容易弄混的往往是矩阵应该朝哪个方向相乘。把一行看作一个样本，沿着网络追踪每一层的形状，就能看清楚每个维度的含义。

<!-- truncate -->

## 一层网络里的三个维度

设输入 $X$ 有 $B$ 行，每行是一个包含 $d$ 个特征的样本。如果这一层有 $h$ 个神经元，那么每个神经元需要 $d$ 个权重。把每个神经元的权重排成一列，就得到了 $d \times h$ 的矩阵 $W$。计算 $Z = XW + b$ 时，各矩阵的形状如下。

$$
\underbrace{(B \times d)}_{X}
\underbrace{(d \times h)}_{W}
\longrightarrow \underbrace{(B \times h)}_{Z}
$$

结果的第 $i$ 行、第 $j$ 列是样本 $i$ 与神经元 $j$ 的权重向量的点积，再加上偏置 $b_j$。NumPy 的广播机制会把同一组偏置加到每一行。

## 手算一次前向传播

取两个样本，每个样本有两个特征。第一层用三个神经元，第二层将三个激活值加权求和，输出一个分数。

~~~python
import numpy as np

X = np.array([[1, 2], [3, 1]])
W1 = np.array([[1, -1, 0],
               [0,  1, 2]])
b1 = np.array([0, 0, -1])
W2 = np.array([[1], [2], [1]])

Z = X @ W1 + b1
H = np.maximum(Z, 0)
Y = H @ W2
print(Y)  # [[6], [4]]
~~~

第一个样本在第一层得到 $(1, 1, 3)$，经过 ReLU 后保持不变。第二个样本得到 $(3, -2, 1)$，经过 ReLU 变成 $(3, 0, 1)$。两行分别与 $(1, 2, 1)$ 做点积，得到 $6$ 和 $4$。

## 为什么中间要有激活函数

如果删去 ReLU，两次矩阵乘法和一次偏置相加可以合并为

$$
(XW_1+b_1)W_2=X(W_1W_2)+b_1W_2.
$$

右边仍是一次仿射变换。例子中第二个样本的负分量会直接传到下一层，输出从 $4$ 变成 $0$。ReLU 根据输入决定保留哪些分量，让同一个网络在输入空间的不同区域使用不同的线性关系。

延伸阅读可参考 [numpyDL](https://github.com/DayDreamChaser/numpyDL) 中的前馈网络练习与[线性代数专题](/knowledge/mathematics/linear-algebra/)。
