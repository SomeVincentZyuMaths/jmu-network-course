import type { GlossaryTerm } from '../components/GlossaryCard';

export const GLOSSARY_2_10: GlossaryTerm[] = [
  {
    abbr: 'CDM / CDMA',
    full: 'Code Division Multiplexing / Multiple Access',
    zh: '码分复用 / 码分多址',
    parts: [
      { word: 'Code', meaning: '码片序列' },
      { word: 'Division', meaning: '划分' },
      { word: 'Multiple Access', meaning: '多址接入' },
    ],
    tip: 'Multiplexing 偏信道复用；Multiple Access 偏多用户共享接入。',
  },
  {
    abbr: 'FDM',
    full: 'Frequency Division Multiplexing',
    zh: '频分复用',
    parts: [
      { word: 'Frequency', meaning: '频率' },
      { word: 'Division', meaning: '划分' },
      { word: 'Multiplexing', meaning: '复用' },
    ],
  },
  {
    abbr: 'TDM / STDM',
    full: '(Statistical) Time Division Multiplexing',
    zh: '（统计）时分复用',
    parts: [
      { word: 'Statistical', meaning: '统计按需' },
      { word: 'Time', meaning: '时间片' },
      { word: 'Multiplexing', meaning: '复用' },
    ],
    tip: 'STDM 也叫异步时分复用（ATDM），有数据才占时隙。',
  },
  {
    abbr: 'WDM',
    full: 'Wavelength Division Multiplexing',
    zh: '波分复用',
    parts: [
      { word: 'Wavelength', meaning: '波长' },
      { word: 'Division', meaning: '划分' },
      { word: 'Multiplexing', meaning: '复用' },
    ],
    tip: '高频拼写坑：W 是 Wavelength（波长），不是 Wave 或 Width！',
  },
  {
    abbr: 'DSSS',
    full: 'Direct Sequence Spread Spectrum',
    zh: '直接序列扩频',
    parts: [
      { word: 'Direct Sequence', meaning: '直接序列' },
      { word: 'Spread Spectrum', meaning: '扩展频谱' },
    ],
    tip: 'CDMA 底层就是用高速伪随机码片把信号频谱摊宽以抗干扰。',
  },
  {
    abbr: 'GNSS',
    full: 'Global Navigation Satellite System',
    zh: '全球导航卫星系统',
    parts: [
      { word: 'Global', meaning: '全球' },
      { word: 'Navigation', meaning: '导航' },
      { word: 'Satellite', meaning: '卫星' },
    ],
    tip: 'GPS、北斗（BeiDou）、Galileo 都靠扩频码分抗微弱噪声。',
  },
  {
    abbr: 'S · T / m',
    full: 'Normalized Inner Product (Sequence · Target / length m)',
    zh: '规格化内积公式符号由来',
    parts: [
      { word: 'S', meaning: 'Sequence/Sum（叠加序列）' },
      { word: 'T', meaning: 'Target（目标站码片）' },
      { word: 'm', meaning: '码片长度（向量维数）' },
    ],
    tip: '数学上常用 n 表示站点数、紧接的 m 表示每站码片数；内积 ÷ m 刚好抵消正交项并还原 ±1。',
  },
];

export const GLOSSARY_2_11: GlossaryTerm[] = [
  {
    abbr: 'FDM',
    full: 'Frequency Division Multiplexing',
    zh: '频分复用',
    parts: [
      { word: 'Frequency', meaning: '频率' },
      { word: 'Division', meaning: '划分' },
      { word: 'Multiplexing', meaning: '复用' },
    ],
    tip: '各路信号占不同频带同时传，需加保护频带（Guard Band）防串扰。',
  },
  {
    abbr: 'TDM / STDM',
    full: '(Statistical) Time Division Multiplexing',
    zh: '（统计）时分复用',
    parts: [
      { word: 'Time', meaning: '时间片' },
      { word: 'Statistical', meaning: '按需动态统计' },
      { word: 'Multiplexing', meaning: '复用' },
    ],
  },
  {
    abbr: 'WDM / DWDM',
    full: '(Dense) Wavelength Division Multiplexing',
    zh: '（密集）波分复用',
    parts: [
      { word: 'Dense', meaning: '密集' },
      { word: 'Wavelength', meaning: '光波长' },
      { word: 'Multiplexing', meaning: '复用' },
    ],
    tip: '记住：Wavelength 是波长，不是 Waveform！',
  },
  {
    abbr: 'CDM',
    full: 'Code Division Multiplexing',
    zh: '码分复用',
    parts: [
      { word: 'Code', meaning: '正交码' },
      { word: 'Division', meaning: '划分' },
      { word: 'Multiplexing', meaning: '复用' },
    ],
  },
  {
    abbr: 'OFDMA',
    full: 'Orthogonal Frequency Division Multiple Access',
    zh: '正交频分多址',
    parts: [
      { word: 'Orthogonal', meaning: '正交（不串扰）' },
      { word: 'Frequency Division', meaning: '频分' },
      { word: 'Multiple Access', meaning: '多址' },
    ],
    tip: '4G / 5G / Wi-Fi 6 核心技术，让子载波紧密排布且互不干扰。',
  },
  {
    abbr: 'EDFA',
    full: 'Erbium-Doped Fiber Amplifier',
    zh: '掺铒光纤放大器',
    parts: [
      { word: 'Erbium-Doped', meaning: '掺铒' },
      { word: 'Fiber', meaning: '光纤' },
      { word: 'Amplifier', meaning: '放大器' },
    ],
    tip: '海底光缆骨干网里不用转成电信号，直接在光域放大。',
  },
  {
    abbr: 'f / B / λ',
    full: 'Frequency / Bandwidth / Wavelength (c = λ · f)',
    zh: '复用公式字母由来（λ 读作 lambda）',
    parts: [
      { word: 'f', meaning: 'Frequency（频率）' },
      { word: 'B', meaning: 'Bandwidth（带宽）' },
      { word: 'λ (lambda)', meaning: '希腊字母 l = Length（波长）' },
    ],
    tip: 'c 是光速（Latin celeritas，速度），波长 λ 越短、频率 f 越高；光通信常用 1310 / 1550 nm。',
  },
];

export const GLOSSARY_3_3: GlossaryTerm[] = [
  {
    abbr: 'SOH / EOT',
    full: 'Start of Header / End of Transmission',
    zh: '首部开始 / 传输结束控制符',
    parts: [
      { word: 'Start of Header', meaning: '首部开始 (0x01)' },
      { word: 'End of Transmission', meaning: '传输结束 (0x04)' },
    ],
    tip: '源自 ASCII 控制字符，教材常拿来示意封装成帧的起止定界。',
  },
  {
    abbr: 'ESC',
    full: 'Escape Character',
    zh: '转义字符',
    parts: [{ word: 'Escape', meaning: '跳脱/转义 (0x1B)' }],
    tip: '告诉接收端：“紧跟在我后面的那个字节是普通数据，别当成定界符！”',
  },
  {
    abbr: 'MTU',
    full: 'Maximum Transmission Unit',
    zh: '最大传输单元',
    parts: [
      { word: 'Maximum', meaning: '最大' },
      { word: 'Transmission', meaning: '传输' },
      { word: 'Unit', meaning: '单元' },
    ],
    tip: '指帧的数据载荷上限（以太网默认 1500 字节），不含首部尾部。',
  },
  {
    abbr: 'CRC / FCS',
    full: 'Cyclic Redundancy Check / Frame Check Sequence',
    zh: '循环冗余检验 / 帧检验序列',
    parts: [
      { word: 'Cyclic', meaning: '循环' },
      { word: 'Redundancy', meaning: '冗余' },
      { word: 'Check', meaning: '校验' },
      { word: 'Sequence', meaning: '序列' },
    ],
    tip: 'CRC 是“算法名”，算出来贴在帧尾的那串校验比特叫 FCS。',
  },
  {
    abbr: 'PPP',
    full: 'Point-to-Point Protocol',
    zh: '点对点协议',
    parts: [
      { word: 'Point-to-Point', meaning: '点对点' },
      { word: 'Protocol', meaning: '协议' },
    ],
    tip: '宽带 PPPoE 拨号就是跑在它上面，帧标志字节是 0x7E。',
  },
  {
    abbr: 'HDLC',
    full: 'High-Level Data Link Control',
    zh: '高级数据链路控制',
    parts: [
      { word: 'High-Level', meaning: '高级' },
      { word: 'Data Link', meaning: '数据链路' },
      { word: 'Control', meaning: '控制' },
    ],
    tip: '面向比特流，采用零比特填充（逢 5 个连续 1 插 1 个 0）。',
  },
];

export const GLOSSARY_3_6: GlossaryTerm[] = [
  {
    abbr: 'CRC',
    full: 'Cyclic Redundancy Check',
    zh: '循环冗余检验',
    parts: [
      { word: 'Cyclic', meaning: '循环' },
      { word: 'Redundancy', meaning: '冗余' },
      { word: 'Check', meaning: '检查/校验' },
    ],
    tip: '只检错不纠错，有错直接丢弃。',
  },
  {
    abbr: 'FCS',
    full: 'Frame Check Sequence',
    zh: '帧检验序列',
    parts: [
      { word: 'Frame', meaning: '帧' },
      { word: 'Check', meaning: '检验' },
      { word: 'Sequence', meaning: '比特序列' },
    ],
    tip: '就是模 2 除法算出的 r 位余数（本题 FCS = 100）。',
  },
  {
    abbr: 'XOR',
    full: 'Exclusive OR',
    zh: '异或运算',
    parts: [
      { word: 'Exclusive', meaning: '排他/互斥' },
      { word: 'OR', meaning: '或' },
    ],
    tip: '模 2 加减法的本质：相同为 0，不同为 1，无进位无借位。',
  },
  {
    abbr: 'LFSR',
    full: 'Linear Feedback Shift Register',
    zh: '线性反馈移位寄存器',
    parts: [
      { word: 'Linear Feedback', meaning: '线性反馈' },
      { word: 'Shift Register', meaning: '移位寄存器' },
    ],
    tip: '网卡芯片算 CRC-32 就是靠这种硬件电路一拍拍异或出来的。',
  },
  {
    abbr: 'ACK / ARQ',
    full: 'Acknowledgement / Automatic Repeat reQuest',
    zh: '确认 / 自动重传请求',
    parts: [
      { word: 'Acknowledgement', meaning: '签收确认' },
      { word: 'Automatic', meaning: '自动' },
      { word: 'Repeat reQuest', meaning: '请求重发' },
    ],
    tip: '真正做到“可靠传输”离不开序号 + ACK + 超时重传（ARQ）。',
  },
  {
    abbr: 'FEC / HARQ',
    full: '(Hybrid) Forward Error Correction / Auto Repeat reQuest',
    zh: '（混合）前向纠错 / 重传',
    parts: [
      { word: 'Forward', meaning: '前向' },
      { word: 'Error Correction', meaning: '纠错' },
      { word: 'Hybrid', meaning: '混合' },
    ],
    tip: '5G / Wi-Fi 误码高，链路层会同时用纠错码和 ACK 重传。',
  },
  {
    abbr: 'M / P(x) / r / Q',
    full: 'Message / Polynomial / Redundancy / Quotient / Remainder',
    zh: 'CRC 多项式与竖式字母由来',
    parts: [
      { word: 'M', meaning: 'Message（原始数据）' },
      { word: 'P(x)', meaning: 'Polynomial（生成多项式）' },
      { word: 'r', meaning: 'Redundancy（补 0 位数/阶数）' },
      { word: 'Q', meaning: 'Quotient（商）' },
    ],
    tip: '算出来的余数（Remainder）就是贴在数据后面的 FCS 校验位；补 r 个 0 刚好留出 r 位空位。',
  },
];

export const GLOSSARY_3_7: GlossaryTerm[] = [
  {
    abbr: 'MTU',
    full: 'Maximum Transmission Unit',
    zh: '最大传输单元',
    parts: [
      { word: 'Maximum', meaning: '最大' },
      { word: 'Transmission', meaning: '传输' },
      { word: 'Unit', meaning: '单元' },
    ],
    tip: '以太网标准载荷上限 1500 字节。',
  },
  {
    abbr: 'SFD / IFG',
    full: 'Start Frame Delimiter / Interframe Gap',
    zh: '帧开始定界符 / 帧间间隔',
    parts: [
      { word: 'Delimiter', meaning: '定界符' },
      { word: 'Interframe', meaning: '帧之间' },
      { word: 'Gap', meaning: '间隔' },
    ],
    tip: '以太网靠前导码 + SFD (0xD5) + 最小帧间间隔来切分每一帧。',
  },
  {
    abbr: 'PPP / HDLC',
    full: 'Point-to-Point Protocol / High-Level Data Link Control',
    zh: '点对点协议 / 高级数据链路控制',
    parts: [
      { word: 'Point-to-Point', meaning: '字节填充 7D 5E' },
      { word: 'High-Level DLC', meaning: '零比特填充' },
    ],
  },
  {
    abbr: 'CRC / FCS',
    full: 'Cyclic Redundancy Check / Frame Check Sequence',
    zh: '循环冗余检验 / 帧检验序列',
    parts: [
      { word: 'Redundancy', meaning: '冗余' },
      { word: 'Sequence', meaning: '校验序列' },
    ],
  },
  {
    abbr: 'MAC / LLC',
    full: 'Media Access Control / Logical Link Control',
    zh: '媒体接入控制 / 逻辑链路控制',
    parts: [
      { word: 'Media Access', meaning: '介质/媒体接入' },
      { word: 'Logical Link', meaning: '逻辑链路' },
    ],
    tip: '3.8 开始局域网把数据链路层拆成 LLC 上层和 MAC 下层。',
  },
  {
    abbr: 'ACK / ARQ',
    full: 'Acknowledgement / Automatic Repeat reQuest',
    zh: '确认应答 / 自动重传请求',
    parts: [
      { word: 'Acknowledgement', meaning: '确认' },
      { word: 'Repeat reQuest', meaning: '重传请求' },
    ],
  },
];

export const GLOSSARY_3_8: GlossaryTerm[] = [
  {
    abbr: 'LAN / MAN / WAN',
    full: 'Local / Metropolitan / Wide Area Network',
    zh: '局域网 / 城域网 / 广域网',
    parts: [
      { word: 'Local', meaning: '本地（校园/机房）' },
      { word: 'Metropolitan', meaning: '城域（整座城）' },
      { word: 'Wide', meaning: '广域（跨省跨国）' },
    ],
  },
  {
    abbr: 'Topology',
    full: 'Network Topology (Bus / Ring / Star / Mesh)',
    zh: '网络拓扑结构',
    parts: [
      { word: 'Bus', meaning: '总线' },
      { word: 'Ring', meaning: '环型' },
      { word: 'Star', meaning: '星型' },
      { word: 'Mesh', meaning: '网状' },
    ],
    tip: 'Topology 原意是几何里的“连接形状”，不关心导线弯了几个弯。',
  },
  {
    abbr: 'Terminator',
    full: 'End Terminator / Terminating Resistor',
    zh: '端接器 / 终端电阻',
    parts: [
      { word: 'Terminate', meaning: '终止/吸收' },
      { word: 'Resistor', meaning: '电阻' },
    ],
    tip: '本题关键：总线两端接终端电阻，吸收到头信号防止反射干扰！',
  },
  {
    abbr: 'CAN',
    full: 'Controller Area Network',
    zh: '控制器局域网总线',
    parts: [
      { word: 'Controller', meaning: '控制器' },
      { word: 'Area Network', meaning: '局域网' },
    ],
    tip: '汽车里的总线“活化石”，两端必须焊 120 Ω 终端电阻。',
  },
  {
    abbr: 'FDDI',
    full: 'Fiber Distributed Data Interface',
    zh: '光纤分布式数据接口',
    parts: [
      { word: 'Fiber', meaning: '光纤' },
      { word: 'Distributed', meaning: '分布式' },
      { word: 'Interface', meaning: '接口' },
    ],
    tip: '经典的双环令牌光纤网，断一根光纤可自动反绕自愈。',
  },
  {
    abbr: 'Switch / Hub',
    full: 'Network Switch / Repeater Hub',
    zh: '交换机 / 集线器',
    parts: [
      { word: 'Switch', meaning: '按 MAC 精准转发' },
      { word: 'Hub', meaning: '傻瓜广播（共享冲突域）' },
    ],
    tip: 'Hub 组网是“物理星型、逻辑总线”；Switch 才能隔离冲突域。',
  },
  {
    abbr: 'n(n−1) / 2',
    full: 'Number of Links in Full Mesh (Combination C(n, 2))',
    zh: '全网状连线数公式符号由来',
    parts: [
      { word: 'n', meaning: 'Number（节点总数）' },
      { word: 'n−1', meaning: '每台连其余所有台' },
      { word: '÷ 2', meaning: '无向链路去重' },
    ],
    tip: '源于组合数 C(n, 2)：每两台之间拉 1 条线，比如 5 台节点就要 5×4÷2 = 10 条线。',
  },
];

export const GLOSSARY_3_10: GlossaryTerm[] = [
  {
    abbr: 'CSMA/CD',
    full: 'Carrier Sense Multiple Access with Collision Detection',
    zh: '载波监听多点接入 / 碰撞检测',
    parts: [
      { word: 'Carrier', meaning: '载波（信号）' },
      { word: 'Sense', meaning: '监听（先听后发）' },
      { word: 'Multiple Access', meaning: '多点接入（共用线）' },
      { word: 'Collision', meaning: '碰撞/冲突' },
      { word: 'Detection', meaning: '检测（边发边听）' },
    ],
    tip: '半双工有线以太网经典协议：发完一帧前必须熬过 2τ。',
  },
  {
    abbr: 'CSMA/CA',
    full: 'Carrier Sense Multiple Access with Collision Avoidance',
    zh: '载波监听多点接入 / 碰撞避免',
    parts: [
      { word: 'Carrier Sense', meaning: '载波监听' },
      { word: 'Multiple Access', meaning: '多点接入' },
      { word: 'Avoidance', meaning: '避免（提前躲）' },
    ],
    tip: 'Wi-Fi 用的是 CA 不是 CD：最后一个字母是 Avoidance（避免），因为无线做不到边发边听！',
  },
  {
    abbr: 'Contention',
    full: 'Contention-Based / Random Access',
    zh: '争用带宽 / 随机接入（勤学苦练第 1 题）',
    parts: [
      { word: 'Contention', meaning: '争用/抢占（A 项）' },
      { word: 'Reservation', meaning: '预约带宽（B 项）' },
      { word: 'Round-Robin', meaning: '循环使用/令牌（C 项）' },
      { word: 'Priority', meaning: '优先级仲裁/QoS（D 项）' },
    ],
    tip: 'CSMA/CD 没有中心调度员，谁监听空闲谁就抢线发，机制就是“争用带宽”。',
  },
  {
    abbr: 'RTT',
    full: 'Round-Trip Time / Contention Period',
    zh: '往返时延 / 争用期（2τ）',
    parts: [
      { word: 'Round-Trip', meaning: '往返一圈' },
      { word: 'Contention', meaning: '争用/抢线' },
      { word: 'Period', meaning: '窗口期' },
    ],
    tip: '单程 τ，往返 RTT = 2τ，也叫 Contention Window（碰撞窗口）。',
  },
  {
    abbr: 'Propagation Delay (τ)',
    full: 'Signal Propagation Delay',
    zh: '传播时延（信号在路上跑的时间）',
    parts: [
      { word: 'Signal', meaning: '信号' },
      { word: 'Propagation', meaning: '传播/蔓延' },
      { word: 'Delay', meaning: '时延' },
    ],
    tip: '公式：信道长度 d ÷ 电磁波传播速率 v（取决于线有多长）。',
  },
  {
    abbr: 'Transmission Delay (Tf)',
    full: 'Frame Transmission Delay (Sending Delay)',
    zh: '传输时延 / 发送时延（整帧塞进网线）',
    parts: [
      { word: 'Frame', meaning: '数据帧' },
      { word: 'Transmission', meaning: '传输/发送' },
      { word: 'Delay', meaning: '时延' },
    ],
    tip: '公式：帧长 L ÷ 链路带宽 R（区分：Transmit 是“往外吐”，Propagate 是“在路上飞”）。',
  },
  {
    abbr: 'R（速率符号）',
    full: 'Bit Rate / Data Rate',
    zh: '传输速率（首字母 R）',
    parts: [
      { word: 'R', meaning: 'Rate（速率）' },
      { word: 'Bit Rate', meaning: '比特率 (bps)' },
    ],
    tip: '为什么用 R？因为英文 Rate（速率）首字母就是 R，也能避开易混的 B（Bytes 字节 / Bandwidth 带宽）。',
  },
  {
    abbr: 'τ（读作 tau / 套）',
    full: 'Greek letter τ (counterpart of Latin "t" for Time)',
    zh: '单程传播时延（固定特征时间）',
    parts: [
      { word: 't', meaning: 'time（变化时刻变量）' },
      { word: 'τ (tau)', meaning: '希腊字母 t（固定时长）' },
    ],
    tip: '因为公式里已经用普通 t 表示“当前第几秒”（如 t=0），为避免撞车，物理/通信里惯用对应的希腊字母 τ 表示固定不变的单程时延。',
  },
  {
    abbr: 'Frame',
    full: 'Data Link Layer Frame',
    zh: '数据帧',
    parts: [
      { word: 'Header', meaning: '首部 (14B)' },
      { word: 'Payload', meaning: '载荷 (46~1500B)' },
      { word: 'FCS', meaning: '尾部校验 (4B)' },
    ],
    tip: '有明确起止边界的比特流；14 + 46 + 4 = 64B 刚好是最小帧长。',
  },
  {
    abbr: 'Payload',
    full: 'Effective Payload (Encapsulation / Decapsulation)',
    zh: '载荷 / 有效载荷',
    parts: [
      { word: 'Payload', meaning: '剥掉外层头尾后的干货' },
      { word: 'Encapsulation', meaning: '发时逐层包洋葱' },
      { word: 'Decapsulation', meaning: '收时逐层剥洋葱' },
    ],
    tip: '不限于 JSON：C 结构体、IP 包、TCP 段在其下层眼里都是 Payload。',
  },
  {
    abbr: 'MAC',
    full: 'Media Access Control',
    zh: '媒体接入控制 / 物理地址',
    parts: [
      { word: 'Media', meaning: '传输介质/媒体' },
      { word: 'Access', meaning: '接入抢线权' },
      { word: 'Control', meaning: '控制' },
    ],
    tip: '既指“谁先发数据”的控制规则（如 CSMA/CD），也指网卡 48 位硬件地址。',
  },
  {
    abbr: 'BEB / JAM',
    full: 'Binary Exponential Backoff / Jamming Signal',
    zh: '二进制指数退避 / 人为干扰信号',
    parts: [
      { word: 'Exponential', meaning: '指数级扩大范围' },
      { word: 'Backoff', meaning: '退避等待' },
      { word: 'Jamming', meaning: '阻塞/拥塞告警' },
    ],
    tip: '检测到冲突后先发 32/48 bit 干扰信号通知大家，再按 2ᵏ 范围随机退避重传。',
  },
];

export const GLOSSARY_3_11: GlossaryTerm[] = [
  {
    abbr: 'MAC',
    full: 'Media Access Control Address',
    zh: '媒体接入控制地址（物理/硬件地址）',
    parts: [
      { word: 'Media', meaning: '介质/传输媒体' },
      { word: 'Access', meaning: '接入' },
      { word: 'Control', meaning: '控制' },
    ],
    tip: '以太网里是 48 bit = 6 字节 = 12 个十六进制数（不要记成 56 位！）。',
  },
  {
    abbr: 'OUI',
    full: 'Organizationally Unique Identifier',
    zh: '组织唯一标识符（前 24 bit / 前 6 位 Hex）',
    parts: [
      { word: 'Organizationally', meaning: '机构/厂商维度' },
      { word: 'Unique', meaning: '唯一' },
      { word: 'Identifier', meaning: '标识符' },
    ],
    tip: 'IEEE 统一分配给网卡厂商；后 6 位 Hex 由厂商自己编号（本题 C 项错在“前 8 后 8”）。',
  },
  {
    abbr: 'EUI-48',
    full: 'Extended Unique Identifier (48-bit)',
    zh: '48 位扩展唯一标识符',
    parts: [
      { word: 'Extended', meaning: '扩展' },
      { word: 'Unique', meaning: '全球唯一' },
      { word: '48', meaning: '48 位（24 + 24）' },
    ],
    tip: 'IEEE 对标准以太网 MAC 地址的正式名称；物联网里另有 64 位的 EUI-64。',
  },
  {
    abbr: 'Ethernet II / DIX',
    full: 'DEC–Intel–Xerox Ethernet Frame (Type field)',
    zh: '以太网 II 型帧（现代网卡主流）',
    parts: [
      { word: 'DIX', meaning: 'DEC / Intel / Xerox 三家联合制定' },
      { word: 'Type', meaning: '2B 上层协议类型（≥0x0600）' },
    ],
    tip: '总长 64~1518B（6+6+2+46~1500+4），不含物理层 8B 前导码。',
  },
  {
    abbr: 'EtherType',
    full: 'Ethernet Type Field (2 Bytes)',
    zh: '以太网类型字段',
    parts: [
      { word: '0x0800', meaning: 'IPv4' },
      { word: '0x0806', meaning: 'ARP' },
      { word: '0x86DD', meaning: 'IPv6' },
      { word: '0x8100', meaning: 'VLAN 802.1Q' },
    ],
    tip: '告诉接收端剥掉 MAC 外壳后，里面的 Payload 该交给哪一个上层协议处理。',
  },
  {
    abbr: 'ARP',
    full: 'Address Resolution Protocol',
    zh: '地址解析协议',
    parts: [
      { word: 'Address', meaning: 'IP / MAC 地址' },
      { word: 'Resolution', meaning: '解析/翻译' },
      { word: 'Protocol', meaning: '协议' },
    ],
    tip: '在局域网内用广播 MAC（FF:FF:FF:FF:FF:FF）询问“谁的 IP 是 xxx，报一下你的 MAC”。',
  },
  {
    abbr: 'Preamble / SFD',
    full: 'Preamble (7B) / Start Frame Delimiter (1B)',
    zh: '前导码与帧开始定界符',
    parts: [
      { word: 'Preamble', meaning: '7B 交替 1010… 对齐时钟' },
      { word: 'SFD', meaning: '1B (0xD5) 宣告下一位就是目的 MAC' },
    ],
    tip: '属于物理层插入的“开场鼓点”，计算 MAC 帧长度（64~1518B）时不算这 8 字节！',
  },
  {
    abbr: 'I/G & U/L',
    full: 'Individual/Group & Universal/Local Bits',
    zh: 'Byte 0 末尾两个标志位',
    parts: [
      { word: 'I/G (bit 0)', meaning: '0 单播 / 1 组播' },
      { word: 'U/L (bit 1)', meaning: '0 全球唯一 / 1 本地管理' },
    ],
    tip: '手机连公共 Wi-Fi 开“私有/随机地址”时，会自动把 U/L 置 1（如 02: / 06: / 0A: / 0E: 开头）。',
  },
];
