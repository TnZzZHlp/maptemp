import { TreeNode } from '../types';

// ==========================================
// 1. 数学知识结构
// ==========================================
export const mathTree: TreeNode[] = [
  {
    pxh: "0200001",
    zsdqd: 0,
    nr: "数与代数",
    ty: "1",
    name: "数与代数",
    id: "math-00100",
    leaf: "0",
    children: [
      {
        pxh: "0200002",
        zsdqd: 0,
        nr: "数的认识",
        ty: "1",
        name: "数的认识",
        id: "math-00110",
        leaf: "0",
        children: [
          {
            pxh: "0200003",
            zsdqd: 0,
            nr: "有理数与实数",
            ty: "1",
            name: "有理数与实数",
            id: "math-00111",
            leaf: "0",
            children: [
              { pxh: "0200004", zsdqd: 0, nr: "奇数与偶数分类", ty: "1", name: "奇数与偶数分类", id: "math-001111", leaf: "1" },
              { pxh: "0200005", zsdqd: 0, nr: "质数与合数判别", ty: "1", name: "质数与合数判别", id: "math-001112", leaf: "1" },
              { pxh: "0200006", zsdqd: 0, nr: "相反数与绝对值", ty: "1", name: "相反数与绝对值", id: "math-001113", leaf: "1" }
            ]
          },
          {
            pxh: "0200007",
            zsdqd: 0,
            nr: "分数与百分数",
            ty: "1",
            name: "分数与百分数",
            id: "math-00112",
            leaf: "0",
            children: [
              { pxh: "0200008", zsdqd: 0, nr: "分数的约分与通分", ty: "1", name: "分数的约分与通分", id: "math-001121", leaf: "1" },
              { pxh: "0200009", zsdqd: 0, nr: "百分数转换与应用题", ty: "1", name: "百分数转换与应用题", id: "math-001122", leaf: "1" }
            ]
          }
        ]
      },
      {
        pxh: "0200010",
        zsdqd: 0,
        nr: "代数式与方程",
        ty: "1",
        name: "代数式与方程",
        id: "math-00120",
        leaf: "0",
        children: [
          {
            pxh: "0200011",
            zsdqd: 0,
            nr: "整式与因式分解",
            ty: "1",
            name: "整式与因式分解",
            id: "math-00121",
            leaf: "0",
            children: [
              { pxh: "0200012", zsdqd: 0, nr: "十字相乘法", ty: "1", name: "十字相乘法", id: "math-001211", leaf: "1" },
              { pxh: "0200013", zsdqd: 0, nr: "平方差与完全平方公式", ty: "1", name: "平方差与完全平方公式", id: "math-001212", leaf: "1" }
            ]
          },
          {
            pxh: "0200014",
            zsdqd: 0,
            nr: "一元方程及方程组",
            ty: "1",
            name: "一元方程及方程组",
            id: "math-00122",
            leaf: "0",
            children: [
              { pxh: "0200015", zsdqd: 0, nr: "一元一次方程解法", ty: "1", name: "一元一次方程解法", id: "math-001221", leaf: "1" },
              { pxh: "0200016", zsdqd: 0, nr: "二元一次方程组消元法", ty: "1", name: "二元一次方程组消元法", id: "math-001222", leaf: "1" },
              { pxh: "0200017", zsdqd: 0, nr: "一元二次方程求根公式", ty: "1", name: "一元二次方程求根公式", id: "math-001223", leaf: "1" }
            ]
          }
        ]
      }
    ]
  },
  {
    pxh: "0200200",
    zsdqd: 0,
    nr: "几何与图形",
    ty: "1",
    name: "几何与图形",
    id: "math-00200",
    leaf: "0",
    children: [
      {
        pxh: "0200210",
        zsdqd: 0,
        nr: "平面几何图形",
        ty: "1",
        name: "平面几何图形",
        id: "math-00210",
        leaf: "0",
        children: [
          {
            pxh: "0200211",
            zsdqd: 0,
            nr: "三角形的性质",
            ty: "1",
            name: "三角形的性质",
            id: "math-00211",
            leaf: "0",
            children: [
              { pxh: "0200212", zsdqd: 0, nr: "直角三角形与勾股定理", ty: "1", name: "直角三角形与勾股定理", id: "math-002111", leaf: "1" },
              { pxh: "0200213", zsdqd: 0, nr: "三角形内角和与外角定理", ty: "1", name: "三角形内角和与外角定理", id: "math-002112", leaf: "1" },
              { pxh: "0200214", zsdqd: 0, nr: "等腰与等边三角形判定", ty: "1", name: "等腰与等边三角形判定", id: "math-002113", leaf: "1" }
            ]
          },
          {
            pxh: "0200215",
            zsdqd: 0,
            nr: "圆的几何特征",
            ty: "1",
            name: "圆的几何特征",
            id: "math-00212",
            leaf: "0",
            children: [
              { pxh: "0200216", zsdqd: 0, nr: "垂径定理应用", ty: "1", name: "垂径定理应用", id: "math-002121", leaf: "1" },
              { pxh: "0200217", zsdqd: 0, nr: "圆周角与圆心角关系", ty: "1", name: "圆周角与圆心角关系", id: "math-002122", leaf: "1" }
            ]
          }
        ]
      }
    ]
  },
  {
    pxh: "0200300",
    zsdqd: 0,
    nr: "函数及其图象",
    ty: "1",
    name: "函数及其图象",
    id: "math-00300",
    leaf: "0",
    children: [
      {
        pxh: "0200310",
        zsdqd: 0,
        nr: "初等函数",
        ty: "1",
        name: "初等函数",
        id: "math-00310",
        leaf: "0",
        children: [
          { pxh: "0200311", zsdqd: 0, nr: "一次函数解析式及单调性", ty: "1", name: "一次函数解析式及单调性", id: "math-00311", leaf: "1" },
          { pxh: "0200312", zsdqd: 0, nr: "反比例函数k的几何意义", ty: "1", name: "反比例函数k的几何意义", id: "math-00312", leaf: "1" },
          { pxh: "0200313", zsdqd: 0, nr: "二次函数顶点式与对称性", ty: "1", name: "二次函数顶点式与对称性", id: "math-00313", leaf: "1" }
        ]
      }
    ]
  }
];

// ==========================================
// 2. 英语知识结构
// ==========================================
export const englishTree: TreeNode[] = [
  {
    pxh: "0300001",
    zsdqd: 0,
    nr: "国际音标与发音",
    ty: "1",
    name: "国际音标与发音",
    id: "eng-00100",
    leaf: "0",
    children: [
      {
        pxh: "0300002",
        zsdqd: 0,
        nr: "音素分类",
        ty: "1",
        name: "音素分类",
        id: "eng-00110",
        leaf: "0",
        children: [
          { pxh: "0300003", zsdqd: 0, nr: "单元音与双元音", ty: "1", name: "单元音与双元音", id: "eng-00111", leaf: "1" },
          { pxh: "0300004", zsdqd: 0, nr: "清辅音与浊辅音", ty: "1", name: "清辅音与浊辅音", id: "eng-00112", leaf: "1" }
        ]
      },
      {
        pxh: "0300005",
        zsdqd: 0,
        nr: "连读与语音技巧",
        ty: "1",
        name: "连读与语音技巧",
        id: "eng-00120",
        leaf: "0",
        children: [
          { pxh: "0300006", zsdqd: 0, nr: "失去爆破音规则", ty: "1", name: "失去爆破音规则", id: "eng-00121", leaf: "1" },
          { pxh: "0300007", zsdqd: 0, nr: "重音标记与弱读", ty: "1", name: "重音标记与弱读", id: "eng-00122", leaf: "1" }
        ]
      }
    ]
  },
  {
    pxh: "0300200",
    zsdqd: 0,
    nr: "核心语法命题突破",
    ty: "1",
    name: "核心语法命题突破",
    id: "eng-00200",
    leaf: "0",
    children: [
      {
        pxh: "0300210",
        zsdqd: 0,
        nr: "名词与时态",
        ty: "1",
        name: "名词与时态",
        id: "eng-00210",
        leaf: "0",
        children: [
          {
            pxh: "0300211",
            zsdqd: 0,
            nr: "名词的数与格",
            ty: "1",
            name: "名词的数与格",
            id: "eng-00211",
            leaf: "0",
            children: [
              { pxh: "0300212", zsdqd: 0, nr: "不可数名词修饰词", ty: "1", name: "不可数名词修饰词", id: "eng-002111", leaf: "1" },
              { pxh: "0300213", zsdqd: 0, nr: "双重所有格结构", ty: "1", name: "双重所有格结构", id: "eng-002112", leaf: "1" }
            ]
          },
          {
            pxh: "0300220",
            zsdqd: 0,
            nr: "动词核心时态",
            ty: "1",
            name: "动词核心时态",
            id: "eng-00212",
            leaf: "0",
            children: [
              { pxh: "0300221", zsdqd: 0, nr: "现在完成时 vs 过去时", ty: "1", name: "现在完成时 vs 过去时", id: "eng-002121", leaf: "1" },
              { pxh: "0300222", zsdqd: 0, nr: "过去进行时应用场景", ty: "1", name: "过去进行时应用场景", id: "eng-002122", leaf: "1" },
              { pxh: "0300223", zsdqd: 0, nr: "被动语态特例", ty: "1", name: "被动语态特例", id: "eng-002123", leaf: "1" }
            ]
          }
        ]
      },
      {
        pxh: "0300230",
        zsdqd: 0,
        nr: "高级句型与从句",
        ty: "1",
        name: "高级句型与从句",
        id: "eng-00220",
        leaf: "0",
        children: [
          {
            pxh: "0300231",
            zsdqd: 0,
            nr: "定语从句",
            ty: "1",
            name: "定语从句",
            id: "eng-00221",
            leaf: "0",
            children: [
              { pxh: "0300232", zsdqd: 0, nr: "关系代词 that vs which", ty: "1", name: "关系代词 that vs which", id: "eng-002211", leaf: "1" },
              { pxh: "0300233", zsdqd: 0, nr: "介词+关系代词用法", ty: "1", name: "介词+关系代词用法", id: "eng-002212", leaf: "1" }
            ]
          }
        ]
      }
    ]
  }
];

// ==========================================
// 3. 物理知识结构
// ==========================================
export const physicsTree: TreeNode[] = [
  {
    pxh: "0400001",
    zsdqd: 0,
    nr: "经典力学板块",
    ty: "1",
    name: "经典力学板块",
    id: "phys-00100",
    leaf: "0",
    children: [
      {
        pxh: "0400002",
        zsdqd: 0,
        nr: "力与运动学",
        ty: "1",
        name: "力与运动学",
        id: "phys-00110",
        leaf: "0",
        children: [
          {
            pxh: "0400003",
            zsdqd: 0,
            nr: "常见的力",
            ty: "1",
            name: "常见的力",
            id: "phys-00111",
            leaf: "0",
            children: [
              { pxh: "0400004", zsdqd: 0, nr: "摩擦力影响因素与测量", ty: "1", name: "摩擦力影响因素与测量", id: "phys-001111", leaf: "1" },
              { pxh: "0400005", zsdqd: 0, nr: "重力与质量的线性对应", ty: "1", name: "重力与质量的线性对应", id: "phys-001112", leaf: "1" }
            ]
          },
          {
            pxh: "0400006",
            zsdqd: 0,
            nr: "牛顿第二定律",
            ty: "1",
            name: "牛顿第二定律",
            id: "phys-00112",
            leaf: "0",
            children: [
              { pxh: "0400007", zsdqd: 0, nr: "惯性本质与质量关系", ty: "1", name: "惯性本质与质量关系", id: "phys-001121", leaf: "1" },
              { pxh: "0400008", zsdqd: 0, nr: "超重与失重力学现象", ty: "1", name: "超重与失重力学现象", id: "phys-001122", leaf: "1" }
            ]
          }
        ]
      },
      {
        pxh: "0400010",
        zsdqd: 0,
        nr: "压强与浮力中考突破",
        ty: "1",
        name: "压强与浮力中考突破",
        id: "phys-00120",
        leaf: "0",
        children: [
          {
            pxh: "0400011",
            zsdqd: 0,
            nr: "浮力公式与判定",
            ty: "1",
            name: "浮力公式与判定",
            id: "phys-00121",
            leaf: "0",
            children: [
              { pxh: "0400012", zsdqd: 0, nr: "阿基米德原理测算", ty: "1", name: "阿基米德原理测算", id: "phys-001211", leaf: "1" },
              { pxh: "0400013", zsdqd: 0, nr: "漂浮与悬浮状态受力", ty: "1", name: "漂浮与悬浮状态受力", id: "phys-001212", leaf: "1" }
            ]
          }
        ]
      }
    ]
  },
  {
    pxh: "0400200",
    zsdqd: 0,
    nr: "电学与磁学大纲",
    ty: "1",
    name: "电学与磁学大纲",
    id: "phys-00200",
    leaf: "0",
    children: [
      {
        pxh: "0400210",
        zsdqd: 0,
        nr: "欧姆定律与基础电路",
        ty: "1",
        name: "欧姆定律与基础电路",
        id: "phys-00210",
        leaf: "0",
        children: [
          {
            pxh: "0400211",
            zsdqd: 0,
            nr: "串联与并联电路计算",
            ty: "1",
            name: "串联与并联电路计算",
            id: "phys-00211",
            leaf: "0",
            children: [
              { pxh: "0400212", zsdqd: 0, nr: "动态电路变化分析", ty: "1", name: "动态电路变化分析", id: "phys-002111", leaf: "1" },
              { pxh: "0400213", zsdqd: 0, nr: "伏安法测电阻实验", ty: "1", name: "伏安法测电阻实验", id: "phys-002112", leaf: "1" }
            ]
          }
        ]
      }
    ]
  }
];
