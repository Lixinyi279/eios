window.EIOS = {
  dailyPool: [
    ["MIT 18.06 线性代数", "课程", "数学 线性代数 MIT 官方", "MIT OCW", "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/", 99, true],
    ["MIT 6.003 信号与系统", "课程", "信号与系统 傅里叶 官方", "MIT OCW", "https://ocw.mit.edu/courses/6-003-signals-and-systems-spring-2010/", 98, true],
    ["Oppenheim Signals and Systems", "书籍", "信号与系统 教材 经典", "Prentice Hall", "https://mitpress.mit.edu/9780138147570/signals-and-systems/", 94, true],
    ["Sedra/Smith Microelectronic Circuits", "书籍", "模拟电子 教材 电路", "Oxford", "https://global.oup.com/ushe/product/microelectronic-circuits-9780190853464", 93, true],
    ["MIT 6.002 电路与电子学", "课程", "电路理论 基尔霍夫 官方", "MIT OCW", "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/", 97, true],
    ["Stanford EE261 傅里叶变换", "课程", "傅里叶 数学 讲义 考试", "Stanford", "https://see.stanford.edu/course/ee261", 96, true],
    ["FlashAttention 论文", "论文", "Transformer 注意力 AI系统", "arXiv", "https://arxiv.org/abs/2205.14135", 96, true],
    ["全国大学生电子设计竞赛", "竞赛", "电赛 赛题 规则 作品", "教育部", "https://www.nuedc-training.com.cn/", 96, true],
    ["中国研究生招生信息网 保研政策", "保研政策", "推免 政策 研招 官方", "教育部", "https://yz.chsi.com.cn/", 98, true],
    ["国家自然科学基金委员会 科研项目", "科研项目", "基金 项目 申请 科研", "NSFC", "https://www.nsfc.gov.cn/", 99, true],
    ["中国大学MOOC 通信原理", "课程", "通信原理 高校 视频", "中国大学MOOC/西安电子科技大学", "https://www.icourse163.org/", 90, false],
    ["学堂在线 电路原理", "课程", "电路 清华 视频", "清华大学/学堂在线", "https://www.xuetangx.com/", 92, false],
    ["西安电子科技大学 随机信号处理", "课程", "随机信号 DSP 通信", "西电", "https://www.icourse163.org/", 89, false],
    ["MIT 8.02 电磁学", "课程", "电磁学 物理 实验", "MIT OCW", "https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2019/", 96, false],
    ["Berkeley CS61C 计算机组成", "课程", "RISC-V 体系结构 汇编", "UC Berkeley", "https://inst.eecs.berkeley.edu/~cs61c/", 96, false],
    ["MIT 6.004 计算结构", "课程", "数字逻辑 处理器", "MIT OCW", "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/", 95, false],
    ["Digital Design: Principles and Practices", "书籍", "数字电子 教材", "Pearson", "https://www.pearson.com/", 90, false],
    ["3Blue1Brown 傅里叶变换", "视频", "傅里叶 直观 理解 补充", "YouTube", "https://www.youtube.com/3blue1brown", 74, false],
    ["MIT 6.111 数字系统实验", "课程", "FPGA Verilog 实验", "MIT", "https://web.mit.edu/6.111/www/f2018/", 91, false],
    ["STM32 官方参考文档", "文档", "MCU 嵌入式 参考手册", "ST", "https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus.html", 94, false],
    ["KiCad 官方文档", "文档", "PCB EDA 电路设计", "KiCad", "https://docs.kicad.org/", 90, false],
    ["DeepSeek-V3 Technical Report", "论文", "大模型 高效AI 开源", "arXiv", "https://arxiv.org/abs/2412.19437", 94, false],
    ["IEEE Xplore", "平台", "论文 期刊 会议 官方", "IEEE", "https://ieeexplore.ieee.org/", 99, false],
    ["arXiv", "平台", "预印本 论文 最新", "arXiv", "https://arxiv.org/", 98, false],
    ["Semantic Scholar", "平台", "论文 引用 检索 AI", "AI2", "https://www.semanticscholar.org/", 92, false],
    ["ICPC 国际大学生程序设计竞赛", "竞赛", "算法 编程 竞赛", "ICPC", "https://icpc.global/", 95, false],
    ["FPGA 创新大赛", "竞赛", "FPGA 数字系统 竞赛", "中国电子学会", "https://www.csia-ic.com/", 91, false],
    ["大学生创新创业训练计划", "科研项目", "大创 项目 国家级", "教育部", "https://www.gov.cn/", 94, false],
    ["NVIDIA CUTLASS", "开源项目", "GPU CUDA 矩阵乘 代码", "NVIDIA", "https://github.com/NVIDIA/cutlass", 92, false],
    ["GitHub 开源科研代码", "开源项目", "代码 复现 开源 项目", "GitHub", "https://github.com/", 90, false]
  ].map(r => ({ title: r[0], type: r[1], tags: r[2].split(" "), org: r[3], url: r[4], trust: r[5], top: r[6] })),
  ontology: [
    { id: "math", name: "数学", children: ["微积分", "线性代数", "概率统计", "复变函数", "微分方程"] },
    { id: "physics", name: "物理", children: ["大学物理", "电磁学"] },
    { id: "circuit", name: "电路", children: ["电路理论", "模拟电子", "数字电子"] },
    { id: "signal", name: "信号与系统", children: ["傅里叶变换", "拉普拉斯变换", "采样定理", "Z 变换"] },
    { id: "dsp", name: "数字信号处理", children: ["DFT/FFT", "数字滤波器", "随机信号"] },
    { id: "comm", name: "通信", children: ["信息论", "模拟通信", "数字通信", "无线通信", "MIMO/OFDM"] },
    { id: "em", name: "电磁场/射频", children: ["电磁场理论", "传输线", "射频电路", "天线", "雷达"] },
    { id: "cs", name: "计算机", children: ["数据结构", "计算机组成", "操作系统"] },
    { id: "fpga", name: "FPGA/数字系统", children: ["Verilog", "FPGA 架构", "SoC", "硬件加速器"] },
    { id: "mcu", name: "嵌入式", children: ["MCU", "STM32", "RTOS", "嵌入式 Linux", "PCB/EDA"] },
    { id: "research", name: "科研", children: ["论文", "文献复现", "研究热点", "实验室追踪"] }
  ],
  topicAliases: {
    "傅里叶": "傅里叶变换", "mosfet": "模拟电子", "模电": "模拟电子", "数电": "数字电子",
    "信号与系统": "信号与系统", "电路": "电路理论", "verilog": "Verilog", "fpga": "FPGA"
  },
  resources: [
    ["微积分", "MIT 18.01 Calculus", "课程", "MIT OCW", "S", "https://ocw.mit.edu/courses/18-01-calculus-i-single-variable-calculus-fall-2006/", "Lecture notes, exams, solutions, problem sets", "95"],
    ["线性代数", "MIT 18.06 Linear Algebra", "课程", "MIT OCW", "S", "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/", "视频、讲义、习题、考试", "99"],
    ["线性代数", "Introduction to Linear Algebra", "教材", "Gilbert Strang", "A", "https://math.mit.edu/~gs/linearalgebra/", "官方教材主页", "95"],
    ["概率统计", "MIT 6.041 Probabilistic Systems", "课程", "MIT OCW", "S", "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/", "概率、随机过程、习题", "94"],
    ["电路理论", "MIT 6.002 Circuits and Electronics", "课程", "MIT OCW", "S", "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/", "讲义、习题、实验、考试", "97"],
    ["模拟电子", "清华大学 电路原理", "课程", "学堂在线/清华", "S", "https://www.xuetangx.com/", "MOOC 视频与作业", "93"],
    ["模拟电子", "电子科技大学 模拟电路基础", "课程", "电子科技大学", "S", "https://www.icourse163.org/", "MOOC 课程", "90"],
    ["数字电子", "数字电子技术基础", "课程", "中国大学MOOC/西电", "S", "https://www.icourse163.org/", "MOOC 课程", "88"],
    ["信号与系统", "MIT 6.003 Signals and Systems", "课程", "MIT OCW", "S", "https://ocw.mit.edu/courses/6-003-signals-and-systems-spring-2010/", "傅里叶、拉普拉斯、采样、习题考试", "98"],
    ["信号与系统", "Oppenheim Signals and Systems", "教材", "Prentice Hall", "A", "https://mitpress.mit.edu/9780138147570/signals-and-systems/", "经典教材", "92"],
    ["傅里叶变换", "3Blue1Brown 傅里叶变换", "视频", "YouTube", "B", "https://www.youtube.com/3blue1brown", "直观理解补充", "72"],
    ["DSP", "Stanford EE261 Fourier Transform", "课程", "Stanford", "S", "https://see.stanford.edu/course/ee261", "讲义、作业、考试", "96"],
    ["随机信号", "随机信号处理", "课程", "西安电子科技大学", "S", "https://www.icourse163.org/", "课程视频", "89"],
    ["通信原理", "通信原理", "课程", "西安电子科技大学", "S", "https://www.icourse163.org/", "MOOC", "91"],
    ["信息论", "MIT 6.050J Information and Entropy", "课程", "MIT OCW", "S", "https://ocw.mit.edu/courses/6-050j-information-and-entropy-spring-2008/", "讲义", "93"],
    ["电磁学", "MIT 8.02 Physics II", "课程", "MIT OCW", "S", "https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2019/", "讲义与实验", "96"],
    ["电磁场理论", "电磁场与波", "课程", "东南大学", "S", "https://www.icourse163.org/", "MOOC", "88"],
    ["计算机组成", "Berkeley CS61C", "课程", "UC Berkeley", "S", "https://inst.eecs.berkeley.edu/~cs61c/", "C、汇编、RISC-V", "96"],
    ["计算机组成", "MIT 6.004 Computation Structures", "课程", "MIT OCW", "S", "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/", "数字电路到 RISC-V", "95"],
    ["数据结构", "MIT 6.006 Introduction to Algorithms", "课程", "MIT OCW", "S", "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/", "算法课程", "94"],
    ["操作系统", "MIT 6.824 Distributed Systems", "课程", "MIT", "S", "https://pdos.csail.mit.edu/6.824/", "分布式系统", "93"],
    ["Verilog", "MIT 6.111 Digital Systems Lab", "课程", "MIT", "A", "https://web.mit.edu/6.111/www/f2018/", "Verilog/FPGA", "90"],
    ["FPGA", "Xilinx/AMD FPGA 文档", "文档", "AMD", "S", "https://docs.amd.com/", "官方文档", "95"],
    ["MCU", "STM32 官方文档", "文档", "STMicroelectronics", "S", "https://www.st.com/en/microcontrollers-microprocessors/stm32-32-bit-arm-cortex-mcus.html", "参考手册", "94"],
    ["PCB/EDA", "KiCad 官方文档", "文档", "KiCad", "A", "https://docs.kicad.org/", "EDA", "90"],
    ["科研论文", "arXiv cs/EE", "论文", "arXiv", "S", "https://arxiv.org/", "预印本", "98"],
    ["科研论文", "IEEE Xplore", "论文", "IEEE", "S", "https://ieeexplore.ieee.org/", "期刊会议", "99"],
    ["科研论文", "ACM Digital Library", "论文", "ACM", "S", "https://dl.acm.org/", "期刊会议", "99"],
    ["科研论文", "Semantic Scholar", "论文搜索", "AI2", "A", "https://www.semanticscholar.org/", "引用与推荐", "92"],
    ["科研论文", "Google Scholar", "论文搜索", "Google", "A", "https://scholar.google.com/", "检索", "90"],
    ["科研论文", "OpenReview", "论文", "OpenReview", "A", "https://openreview.net/", "顶会投稿与评审", "94"],
    ["课程", "中国大学 MOOC", "平台", "教育部", "S", "https://www.icourse163.org/", "高校课程", "91"],
    ["课程", "国家高等教育智慧教育平台", "平台", "教育部", "S", "https://www.smartedu.cn/", "官方课程", "94"],
    ["课程", "学堂在线", "平台", "学堂在线", "S", "https://www.xuetangx.com/", "清华等课程", "92"],
    ["课程", "MIT OpenCourseWare", "平台", "MIT", "S", "https://ocw.mit.edu/", "课程", "99"],
    ["课程", "Stanford Online", "平台", "Stanford", "S", "https://online.stanford.edu/", "课程", "98"],
    ["课程", "Berkeley EECS", "平台", "UC Berkeley", "S", "https://eecs.berkeley.edu/", "课程", "98"],
    ["实验", "LTspice", "软件/实验", "Analog Devices", "A", "https://www.analog.com/en/design-center/design-tools-and-calculators/ltspice-simulator.html", "电路仿真", "96"],
    ["实验", "MATLAB Online", "软件/实验", "MathWorks", "B", "https://www.mathworks.com/products/matlab-online.html", "信号处理", "92"],
    ["实验", "Vivado ML", "软件/实验", "AMD", "S", "https://www.xilinx.com/products/design-tools/vivado.html", "FPGA 开发", "95"],
    ["实验", "Python NumPy/SciPy", "软件/实验", "SciPy", "A", "https://scipy.org/", "信号处理实验", "94"],
    ["项目", "FPGA OFDM Transceiver", "项目", "开源社区", "B", "https://github.com/", "科研型项目", "80"],
    ["项目", "STM32 FreeRTOS 数据采集", "项目", "ST/开源", "B", "https://github.com/", "嵌入式项目", "82"],
    ["竞赛", "全国大学生电子设计竞赛", "竞赛", "教育部/工信部", "S", "https://www.nuedc-training.com.cn/", "官方赛事", "96"],
    ["竞赛", "国际大学生程序设计竞赛 ICPC", "竞赛", "ICPC", "A", "https://icpc.global/", "编程竞赛", "95"],
    ["竞赛", "RoboMaster", "竞赛", "大疆", "A", "https://www.robomaster.com/zh-CN", "机器人赛事", "90"]
  ].map(r => ({ topic: r[0], title: r[1], type: r[2], org: r[3], level: r[4], url: r[5], what: r[6], trust: Number(r[7]) })),
  problems: [
    {topic:"微积分", difficulty:"L1", q:"函数 f(x)=x^2 在区间 [0,2] 上的平均值为？", options:["2/3","4/3","2","4"], answer:1, hint:"平均值为定积分除以区间长度", socratic:"先想定积分表示什么，再把区间长度代入。"},
    {topic:"线性代数", difficulty:"L1", q:"两个 n×n 可逆矩阵 A、B，下列一定正确？", options:["AB 可逆","A+B 可逆","AB=BA","det(A+B)=det(A)+det(B)"], answer:0, hint:"行列式满足 det(AB)=det(A)det(B)", socratic:"可逆的等价条件是什么？两个条件相乘还成立吗？"},
    {topic:"概率统计", difficulty:"L2", q:"连续随机变量 X 的概率密度积分为？", options:["0","1","不确定","∞"], answer:1, hint:"全概率归一", socratic:"概率密度在整个样本空间上代表什么？"},
    {topic:"电路理论", difficulty:"L2", q:"一阶 RC 低通滤波器截止角频率为？", options:["1/(RC)","RC","1/(2πRC)","2πRC"], answer:0, hint:"截止频率对应阻抗相等", socratic:"电容阻抗随频率如何变化？当它等于电阻时发生了什么？"},
    {topic:"模拟电子", difficulty:"L2", q:"MOSFET 工作在饱和区时，漏电流主要受谁控制？", options:["栅源电压","漏源电流","衬底","温度"], answer:0, hint:"饱和区近似平方律", socratic:"放大区为什么叫饱和区？栅极在这里起什么作用？"},
    {topic:"数字电子", difficulty:"L1", q:"二输入与非门，当两个输入都为 1 时输出为？", options:["0","1","高阻","不确定"], answer:0, hint:"与非即 AND 后取反", socratic:"先想与门输出，再想取反。"},
    {topic:"信号与系统", difficulty:"L2", q:"x(t) 的傅里叶变换为 X(jω)，则 x(t-t0) 的变换为？", options:["X(jω)e^{-jωt0}","X(jω)e^{jωt0}","X(jω)/t0","t0 X(jω)"], answer:0, hint:"时移对应相位变化", socratic:"时域延迟会让频域每个频率分量怎样变化？"},
    {topic:"傅里叶变换", difficulty:"L2", q:"矩形脉冲的傅里叶变换是？", options:["Sinc 函数","高斯函数","冲激串","指数函数"], answer:0, hint:"矩形与 sinc 是傅里叶对", socratic:"先写出矩形脉冲积分，能凑出什么特殊函数？"},
    {topic:"采样定理", difficulty:"L2", q:"最高频率为 10kHz 的信号无失真采样最低频率为？", options:["10kHz","20kHz","5kHz","40kHz"], answer:1, hint:"奈奎斯特率是最高频率两倍", socratic:"频谱混叠发生在什么条件下？"},
    {topic:"DSP", difficulty:"L2", q:"N 点 DFT 的计算量通常为 O(?)；FFT 为 O(?)", options:["N²、NlogN","N、N²","NlogN、N","N、logN"], answer:0, hint:"FFT 是 DFT 的快速算法", socratic:"直接计算每个频率点需要多少乘法？"},
    {topic:"通信原理", difficulty:"L2", q:"QPSK 每个符号携带多少比特？", options:["1","2","4","8"], answer:1, hint:"相位状态数 M=4", socratic:"log2(4) 等于多少？"},
    {topic:"信息论", difficulty:"L2", q:"等概率二元信源的熵为？", options:["0 bit","0.5 bit","1 bit","2 bit"], answer:2, hint:"p=0.5", socratic:"熵公式中 p=0.5 时结果是多少？"},
    {topic:"Verilog", difficulty:"L3", q:"下列 Verilog 语句描述时序逻辑常用的是？", options:["always @(posedge clk)","assign","always @(*)","initial"], answer:0, hint:"寄存器更新需要时钟沿", socratic:"哪类语句会在时钟边沿才执行？"},
    {topic:"FPGA", difficulty:"L3", q:"FPGA 中组合逻辑一般由什么实现？", options:["LUT","寄存器堆","DSP block","BRAM"], answer:0, hint:"查找表实现布尔函数", socratic:"FPGA 基本可编程单元是什么？"},
    {topic:"电磁学", difficulty:"L2", q:"真空中点电荷电场强度与距离 r 的关系为？", options:["1/r²","1/r","r²","r"], answer:0, hint:"库仑定律", socratic:"库仑力与距离什么关系？"},
    {topic:"科研", difficulty:"L3", q:"论文复现第一步通常应该？", options:["读官方代码","搭建环境","写实验报告","申请 GPU"], answer:1, hint:"环境可复现性优先", socratic:"没有可运行环境，代码和结果能验证吗？"}
  ],
  hardExam: [
  {
    "topic": "微积分",
    "subject": "数学",
    "q": "lim_{x→0} (1-cos x)/x² = ?",
    "options": [
      "0",
      "1",
      "1/2",
      "不存在"
    ],
    "answer": 2,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "线性代数",
    "subject": "数学",
    "q": "对任意同阶方阵 A、B，下列一定成立的是？",
    "options": [
      "det(AB)=det(A)det(B)",
      "AB=BA",
      "(A+B)²=A²+2AB+B²",
      "det(A+B)=det A+det B"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "概率统计",
    "subject": "数学",
    "q": "X~N(0,1)，P(|X|≤1.96) 最接近？",
    "options": [
      "68%",
      "90%",
      "95%",
      "99.7%"
    ],
    "answer": 2,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "电路理论",
    "subject": "电路",
    "q": "含源线性一端口网络用戴维南等效时，等效电阻应如何求？",
    "options": [
      "独立源置零后从端口看入",
      "保留电压源直接测量",
      "全部电源置零并保留受控源",
      "断开负载测开路电压"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "电路理论",
    "subject": "电路",
    "q": "一阶 RC 电路时间常数 τ 对响应速度的影响是？",
    "options": [
      "τ 越大响应越慢",
      "τ 越大响应越快",
      "τ 与响应无关",
      "τ 只影响稳态值"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "电路理论",
    "subject": "电路",
    "q": "正弦稳态电路中，RLC 串联谐振时？",
    "options": [
      "阻抗最小且呈纯阻性",
      "阻抗最大",
      "电流最小",
      "功率因数为 0"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "模拟电子",
    "subject": "电路",
    "q": "负反馈放大电路的主要作用是？",
    "options": [
      "展宽通频带并稳定增益",
      "提高开环增益",
      "增大非线性失真",
      "消除所有噪声"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "模拟电子",
    "subject": "电路",
    "q": "MOSFET 处于饱和区的条件是？",
    "options": [
      "v_GS>V_TH 且 v_DS≥v_GS-V_TH",
      "v_GS>V_TH 且 v_DS<V_GS-V_TH",
      "v_GS<V_TH",
      "v_DS=0"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "数字电子",
    "subject": "电路",
    "q": "四变量卡诺图化简时，圈 8 个相邻 1 格可消去？",
    "options": [
      "3 个变量",
      "4 个变量",
      "2 个变量",
      "1 个变量"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "数字电子",
    "subject": "电路",
    "q": "时序电路的状态必须由什么驱动才能可靠更新？",
    "options": [
      "时钟边沿",
      "组合逻辑",
      "异步复位",
      "电源电压"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "信号与系统",
    "subject": "信号与系统",
    "q": "x(t) 与 δ(t-2) 卷积的结果是？",
    "options": [
      "x(t-2)",
      "x(t+2)",
      "x(t)δ(t-2)",
      "δ(t-2)"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "傅里叶变换",
    "subject": "信号与系统",
    "q": "若 X(jω)=F[x(t)]，则 F[x(2t)] 为？",
    "options": [
      "(1/2)X(jω/2)",
      "2X(j2ω)",
      "X(jω/2)",
      "(1/2)X(j2ω)"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "采样定理",
    "subject": "信号与系统",
    "q": "带限信号最高频率为 8kHz，若以 20kHz 采样，则频谱混叠情况是？",
    "options": [
      "无混叠",
      "部分混叠",
      "严重混叠",
      "无法判断"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "拉普拉斯变换",
    "subject": "信号与系统",
    "q": "系统 H(s)=1/(s+2)，其单位冲激响应为？",
    "options": [
      "e^{-2t}u(t)",
      "e^{2t}u(t)",
      "2e^{-2t}u(t)",
      "e^{-2t}"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "信号与系统",
    "subject": "信号与系统",
    "q": "LTI 系统绝对可积的冲激响应意味着？",
    "options": [
      "BIBO 稳定",
      "无记忆",
      "因果",
      "可逆"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "DSP",
    "subject": "信号与系统",
    "q": "N 点 DFT 与 N 点循环卷积在频域对应关系是？",
    "options": [
      "乘积",
      "线性卷积",
      "相关",
      "抽样"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "DSP",
    "subject": "信号与系统",
    "q": "基 2 FFT 将 N 点 DFT 计算量降为？",
    "options": [
      "O(N log N)",
      "O(N²)",
      "O(N)",
      "O(log N)"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "通信原理",
    "subject": "通信",
    "q": "带宽 3kHz、SNR=1000 的高斯信道，香农容量约？",
    "options": [
      "30 kbit/s",
      "3 kbit/s",
      "300 kbit/s",
      "10 kbit/s"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "通信原理",
    "subject": "通信",
    "q": "QPSK 符号速率 10k，比特率为？",
    "options": [
      "20 kbit/s",
      "10 kbit/s",
      "40 kbit/s",
      "5 kbit/s"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "信息论",
    "subject": "通信",
    "q": "二元信源 P(0)=0.9，其熵最接近？",
    "options": [
      "0.47 bit",
      "1 bit",
      "0.9 bit",
      "0.1 bit"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "通信原理",
    "subject": "通信",
    "q": "OFDM 子载波之间保持正交可避免？",
    "options": [
      "子载波间串扰（ICI）",
      "符号间干扰的全部影响",
      "热噪声",
      "功率泄漏"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "Verilog",
    "subject": "FPGA",
    "q": "下列哪组语句在时序逻辑中赋值到寄存器？",
    "options": [
      "非阻塞赋值 <=",
      "阻塞赋值 =",
      "assign",
      "wire 连接"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "FPGA",
    "subject": "FPGA",
    "q": "跨时钟域单比特信号最常用的安全处理是？",
    "options": [
      "两级同步器",
      "直接连接",
      "组合打拍一次",
      "增大扇出"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "FPGA",
    "subject": "FPGA",
    "q": "异步输入信号经过两级触发器的主要目的是？",
    "options": [
      "降低亚稳态传播概率",
      "增加延迟",
      "滤除毛刺",
      "消除时钟偏移"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "嵌入式",
    "subject": "嵌入式",
    "q": "RTOS 中信号量用于？",
    "options": [
      "任务同步与资源互斥",
      "存储管理",
      "中断屏蔽",
      "时钟分频"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "嵌入式",
    "subject": "嵌入式",
    "q": "STM32 ADC 12 位满量程 3.3V，分辨率约为？",
    "options": [
      "0.8 mV",
      "3.3 mV",
      "1 mV",
      "8 mV"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "科研",
    "subject": "科研",
    "q": "论文复现中，基线对比最重要的原则是？",
    "options": [
      "环境、数据与超参尽量一致",
      "只报告自己的最好结果",
      "隐藏失败实验",
      "修改基线代码"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  },
  {
    "topic": "科研",
    "subject": "科研",
    "q": "判断一个方向是否值得追踪，不应只依据？",
    "options": [
      "单一自媒体热度",
      "顶会论文",
      "官方开源代码",
      "权威综述"
    ],
    "answer": 0,
    "difficulty": "L4",
    "source": "985高校期末风格",
    "hint": "结合该知识点核心定义与限定条件逐步推导",
    "socratic": "先写出定义/公式，再代入条件判断哪一个选项可由推导唯一得到。"
  }
],
  typedExam: [
  {
    "type": "判断",
    "topic": "信号与系统",
    "subject": "信号与系统",
    "q": "若 LTI 系统冲激响应绝对可积，则系统是 BIBO 稳定的。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  },
  {
    "type": "判断",
    "topic": "模拟电子",
    "subject": "电路",
    "q": "负反馈一定使闭环增益增大。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 1,
    "difficulty": "L3",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  },
  {
    "type": "判断",
    "topic": "FPGA",
    "subject": "FPGA",
    "q": "异步输入跨时钟域前应使用两级同步器降低亚稳态传播概率。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  },
  {
    "type": "判断",
    "topic": "通信原理",
    "subject": "通信",
    "q": "OFDM 子载波正交性可以避免子载波间串扰。",
    "options": [
      "正确",
      "错误"
    ],
    "answer": 0,
    "difficulty": "L3",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  },
  {
    "type": "填空",
    "topic": "电路理论",
    "subject": "电路",
    "q": "R=10kΩ、C=100nF 的一阶 RC 电路，时间常数 τ=____ms。",
    "answer": "1 ms",
    "options": [],
    "difficulty": "L4",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  },
  {
    "type": "填空",
    "topic": "采样定理",
    "subject": "信号与系统",
    "q": "最高频率 5kHz 的信号，无失真采样频率至少为____kHz。",
    "answer": "10",
    "options": [],
    "difficulty": "L4",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  },
  {
    "type": "填空",
    "topic": "通信原理",
    "subject": "通信",
    "q": "QPSK 每个符号携带____bit 信息。",
    "answer": "2",
    "options": [],
    "difficulty": "L4",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  },
  {
    "type": "填空",
    "topic": "数字电子",
    "subject": "电路",
    "q": "四变量逻辑函数的卡诺图共有____个最小项格。",
    "answer": "16",
    "options": [],
    "difficulty": "L4",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  },
  {
    "type": "计算",
    "topic": "信号与系统",
    "subject": "信号与系统",
    "q": "计算卷积：e^{-t}u(t) 与 e^{-2t}u(t) 的卷积结果，并写出表达式。",
    "answer": "(e^{-t}-e^{-2t})u(t)",
    "options": [],
    "difficulty": "L4",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  },
  {
    "type": "计算",
    "topic": "电路理论",
    "subject": "电路",
    "q": "RC 高通/低通滤波器中，推导 -3dB 截止频率 fc 的表达式。",
    "answer": "fc=1/(2πRC)",
    "options": [],
    "difficulty": "L4",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  },
  {
    "type": "简答",
    "topic": "FPGA",
    "subject": "FPGA",
    "q": "解释跨时钟域（CDC）问题，并说明两级同步器为何不能完全消除亚稳态。",
    "answer": "两级同步器降低亚稳态传播到后续逻辑的概率，但不能保证第一级完全稳定。",
    "options": [],
    "difficulty": "L4",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  },
  {
    "type": "简答",
    "topic": "科研",
    "subject": "科研",
    "q": "论文复现时为什么要先固定环境、数据与基线？",
    "answer": "只有环境数据一致，实验结果才可比较、可验证、可复现。",
    "options": [],
    "difficulty": "L4",
    "source": "985 期末题型",
    "hint": "结合定义与限定条件作答",
    "socratic": "先写公式或原理，再判断条件。"
  }
,
{"type":"填空","topic":"傅里叶变换","subject":"信号与系统","q":"周期方波傅里叶级数在间断点附近会出现______现象。","answer":"Gibbs 振荡","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"},
{"type":"填空","topic":"模拟电子","subject":"电路","q":"共射放大电路输出与输入相位相差______度。","answer":"180","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"},
{"type":"填空","topic":"DSP","subject":"信号与系统","q":"N 点 FFT 计算复杂度为 O(______)。","answer":"N log N","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"},
{"type":"填空","topic":"嵌入式","subject":"嵌入式","q":"FreeRTOS 中用于互斥的同步对象是______。","answer":"互斥量","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"},
{"type":"计算","topic":"傅里叶变换","subject":"信号与系统","q":"求 x(t)=e^{-t}u(t) 的傅里叶变换并写出幅频表达式。","answer":"1/(1+jω)","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"},
{"type":"计算","topic":"电路理论","subject":"电路","q":"R=1kΩ,C=1μF 串联接 5V 阶跃，求 v_C(t) 及 2ms 电压。","answer":"5(1-e^-t/RC)，约 4.32V","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"},
{"type":"计算","topic":"DSP","subject":"信号与系统","q":"推导 y[n]=ay[n-1]+x[n] 的系统函数与稳定条件。","answer":"H(z)=1/(1-az^-1)，|a|<1","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"},
{"type":"计算","topic":"通信原理","subject":"通信","q":"推导 M 进制 PAM 的带宽效率表达式。","answer":"η=log2 M bit/s/Hz","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"},
{"type":"简答","topic":"信号与系统","subject":"信号与系统","q":"解释卷积的物理意义及 LTI 系统为何可用 h(t) 完整描述。","answer":"LTI 可用冲激响应叠加描述","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"},
{"type":"简答","topic":"模拟电子","subject":"电路","q":"说明负反馈对增益、带宽、失真和阻抗的影响。","answer":"增益下降、带宽展宽、失真抑制、阻抗改变","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"},
{"type":"简答","topic":"FPGA","subject":"FPGA","q":"解释 setup/hold 违例与时序收敛手段。","answer":"组合延迟/时钟偏移导致；可约束、流水、降频","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"},
{"type":"简答","topic":"嵌入式","subject":"嵌入式","q":"中断服务程序为何应短小？","answer":"ISR 只做标志/搬运，重活放任务","options":[],"difficulty":"L4","source":"985 期末题型","hint":"结合定义与公式推导","socratic":"先列出已知条件与公式。"}
],
  labs: [
    {id:"rc-lowpass", name:"RC 低通滤波器", topic:"电路理论", theory:"fc = 1/(2πRC)", params:"R=1kΩ, C=0.1μF", expect:1592},
    {id:"diode", name:"二极管钳位/整流", topic:"模拟电子", theory:"输出与二极管导通压降有关", params:"1N4148"},
    {id:"ltspice", name:"LTspice 瞬态/AC 分析", topic:"电路仿真", theory:"用 AC 扫描看 -3dB 点", params:"LTspice"},
    {id:"verilog", name:"Verilog 计数器与仿真", topic:"Verilog", theory:"时钟边沿计数", params:"Vivado/iverilog"},
    {id:"stm32", name:"STM32 GPIO/ADC", topic:"MCU", theory:"读取 ADC 并串口输出", params:"STM32CubeIDE"},
    {id:"fpga", name:"FPGA 串口接收", topic:"FPGA", theory:"波特率分频与状态机", params:"Vivado"}
  ],
  projects: [
    {level:"P1", name:"LED/GPIO 与传感器", tasks:["点亮 LED","按键输入","传感器读数"]},
    {level:"P2", name:"STM32 数据采集系统", tasks:["ADC","串口协议","FreeRTOS 任务"]},
    {level:"P3", name:"FPGA 数字系统", tasks:["Verilog 模块","状态机","板级验证"]},
    {level:"P4", name:"通信系统", tasks:["OFDM 原理","FPGA 实现","误码率测试"]},
    {level:"P5", name:"AI+嵌入式科研项目", tasks:["论文阅读","数据集","硬件部署","实验对比"]}
  ],
  competitions: [
    {name:"电子设计竞赛", match:"电路/FPGA/信号", tips:["历年赛题","官方规则","优秀作品"], skill:"circuit"},
    {name:"数学建模", match:"数学/论文/编程", tips:["建模方法","论文写作"], skill:"math"},
    {name:"ICPC", match:"算法/数据结构", tips:["Codeforces","AtCoder"], skill:"program"},
    {name:"FPGA 创新大赛", match:"数字系统/Verilog", tips:["开发板","论文"], skill:"fpga"},
    {name:"嵌入式芯片设计大赛", match:"MCU/嵌入式", tips:["STM32","RTOS"], skill:"embedded"}
  ],
  research: {
    counts: {"AI 硬件": 31, "通信": 47, "FPGA": 31, "半导体": 68, "雷达": 24},
    fpgaMap: ["FPGA 架构", "AI Accelerator", "神经处理", "量化", "Edge AI", "开源代码", "数据集", "研究团队", "未解决问题"]
  },
  institutions: [
    "国家高等教育智慧教育平台","中国大学 MOOC","学堂在线","清华大学","北京大学","浙江大学","上海交通大学","中国科学技术大学","华中科技大学","东南大学","电子科技大学","西安电子科技大学","北京邮电大学","MIT OCW","Stanford","Berkeley","CMU","Caltech","Princeton","UIUC","Michigan","Georgia Tech","ETH Zürich","EPFL",
    "IEEE Xplore","ACM DL","arXiv","Semantic Scholar","Google Scholar","OpenReview","Nature","Science","Springer","Elsevier","USENIX","NeurIPS","ICML","ICLR","CVPR","ISCA","MICRO","HPCA","DAC","ISSCC","IEDM","FPGA","ASPLOS","SOSP","OSDI","OpenCourseWare 聚合","中国大学 MOOC 镜像"
  ].map((n,i)=>({id:i+1,name:n,level:i<24?"S":"A",frequency:i<24?"学期/年度":"日/周/会议期",method:i<24?"RSS/官方页面/API":"API/RSS/官方会议页",copyright:"只保存 metadata 与摘要，点击回官方源"}))
};
