export const domains = [
  {
    "slug": "mathematics",
    "title": "数学基础",
    "en": "Mathematics",
    "tag": "FOUNDATIONS",
    "desc": "从数学语言到可计算的模型，贯通算法、物理和控制。",
    "topics": [
      [
        "calculus",
        "微积分与数值分析",
        "微积分、常微分方程、数值积分、数值线性代数、误差分析"
      ],
      [
        "linear-algebra",
        "线性代数与几何",
        "向量空间、矩阵分解、特征值、旋转、齐次变换"
      ],
      [
        "probability",
        "概率统计与信息论",
        "随机变量、贝叶斯推断、采样、熵、KL 散度"
      ],
      [
        "optimization",
        "最优化理论",
        "凸优化、梯度法、约束优化、动态规划"
      ]
    ]
  },
  {
    "slug": "ai",
    "title": "人工智能与 Agent",
    "en": "Artificial Intelligence",
    "tag": "INTELLIGENCE",
    "desc": "从机器学习原理、大模型训练与推理，到能够执行真实任务的 Agent 系统。",
    "topics": [
      [
        "ml",
        "机器学习与深度学习",
        "统计学习、经典 ML、神经网络、优化、NLP 与 Tokenizer"
      ],
      [
        "llm",
        "大语言模型",
        "Transformer、RoPE、预训练、SFT、RLHF、DPO、GRPO、推理与评测"
      ],
      [
        "agent",
        "Agent 系统与 Harness",
        "AgentLoop、工具与 Skills、MCP、Context、Memory、子 Agent、评测、Harness 进化"
      ]
    ]
  },
  {
    "slug": "computing",
    "title": "计算机与软件系统",
    "en": "Computer & Software Systems",
    "tag": "COMPUTING",
    "desc": "从指令执行、操作系统与编译器，到软件架构、分布式系统和高性能计算。",
    "topics": [
      [
        "architecture",
        "计算机组成与微机原理",
        "数字逻辑、指令集、CPU、寄存器、总线、缓存、存储层次、中断与接口"
      ],
      [
        "systems",
        "操作系统与计算机网络",
        "进程线程、调度、并发、虚拟内存、文件系统、IO、TCP/IP、Socket"
      ],
      [
        "algorithms",
        "数据结构与算法",
        "数据结构、复杂度、图算法、搜索、动态规划"
      ],
      [
        "database-compiler",
        "数据库与编译原理",
        "存储引擎、索引、事务、词法语法分析、IR、代码生成"
      ],
      [
        "software",
        "软件工程与分布式系统",
        "系统设计、中间件、测试、可观测性、容错、CI/CD"
      ],
      [
        "hpc",
        "高性能计算",
        "GPU、CUDA、SIMD、并行计算、内存带宽、算子优化、FlashAttention"
      ]
    ]
  },
  {
    "slug": "physical",
    "title": "物理世界工程",
    "en": "Physical World Engineering",
    "tag": "PHYSICAL WORLD",
    "desc": "从传感、二维与三维理解，到运动规划、自动控制、电气电子与机械执行。",
    "topics": [
      [
        "vision-2d",
        "二维视觉与图像处理",
        "图像信号处理、特征提取、匹配、检测、分割、跟踪、相机标定"
      ],
      [
        "geometry-3d",
        "三维视觉与空间算法",
        "多视几何、点云、三维重建、SLAM、配准、网格、空间测量"
      ],
      [
        "planning-control",
        "运动规划与自动控制",
        "运动学、动力学、状态估计、PID、状态空间、MPC、轨迹优化与路径规划"
      ],
      [
        "embedded",
        "传感器与嵌入式系统",
        "传感原理、采样、标定、传感器融合、MCU、实时系统、驱动、通信接口"
      ],
      [
        "electronics",
        "电路原理与电子技术",
        "电路分析、模拟电子、数字电子、信号调理、电源与 PCB 基础"
      ],
      [
        "electrical",
        "电气工程与电力电子",
        "电磁场、电机学、电力电子、变换器、低压电气与保护"
      ],
      [
        "mechanics",
        "机械结构与机电系统",
        "机械结构、传动、机构、材料与力学、执行器、机电一体化"
      ]
    ]
  }
] as const;
