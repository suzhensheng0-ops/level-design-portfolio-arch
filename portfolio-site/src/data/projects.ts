export type ProjectImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type IterationStage = {
  version: string;
  change: string;
  validation: string;
  result: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  platform: string;
  role: string;
  tags: string[];
  summary: string;
  hero: ProjectImage;
  overviewMap?: ProjectImage;
  flowDiagram?: ProjectImage;
  rhythmSection?: ProjectImage;
  zoningMap?: ProjectImage;
  levelGoals: string[];
  constraints: string[];
  flowStrategy: string[];
  rhythmNotes: string[];
  zoningMapping: Array<{
    zone: string;
    purpose: string;
    mechanics: string;
  }>;
  iterationStages: IterationStage[];
  retrospective: {
    wins: string[];
    misses: string[];
    nextSteps: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "ruins-learning-loop",
    title: "遗迹回环",
    subtitle: "第三人称动作冒险新手关",
    year: "2025",
    platform: "PC / 主机",
    role: "关卡策划（空间与节奏）",
    tags: ["流线设计", "节奏控制", "空间叙事"],
    summary:
      "在 12 分钟体验中完成基础战斗教学、首个探索回环与轻叙事触发，确保新手 90% 以上能顺利到达首领前厅。",
    hero: {
      src: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1800&q=80",
      alt: "遗迹空间概念图",
      caption: "项目主视觉（占位图）",
    },
    overviewMap: {
      src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=80",
      alt: "关卡总览平面图占位",
      caption: "入口-中庭-回环走廊-前厅四段结构",
    },
    flowDiagram: {
      src: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92eee?auto=format&fit=crop&w=1800&q=80",
      alt: "玩家动线分析图占位",
      caption: "主路径 + 两条支路 + 一次捷径回切",
    },
    rhythmSection: {
      src: "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1800&q=80",
      alt: "空间节奏剖面图占位",
      caption: "压缩-释放-压缩-高潮四段节奏",
    },
    zoningMap: {
      src: "https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&w=1800&q=80",
      alt: "功能分区图占位",
      caption: "教学区、挑战区、资源区与叙事区叠合",
    },
    levelGoals: [
      "3 分钟内完成移动、锁定、闪避教学",
      "通过环境引导让玩家自主发现首个支路奖励",
      "首领前厅前建立一次高压战斗记忆点",
    ],
    constraints: [
      "复用 65% 现有美术模块",
      "场景总时长控制在 10-14 分钟",
      "性能预算维持 60 FPS（中配）",
    ],
    flowStrategy: [
      "主路径采用可视地标串联，降低迷失率",
      "支路奖励与主线视线互相可见，鼓励探索后回归",
      "通过单向门与高差塑造回环捷径",
    ],
    rhythmNotes: [
      "入口低风险区用于建立控制信心",
      "中庭开放区给出短暂释放与观察窗口",
      "回环走廊以遮挡和声效制造压迫",
      "前厅群战作为难度峰值并衔接剧情",
    ],
    zoningMapping: [
      {
        zone: "教学区",
        purpose: "让玩家在低惩罚环境熟悉基础操作",
        mechanics: "移动、锁定、轻攻击、闪避",
      },
      {
        zone: "挑战区",
        purpose: "建立首个战斗压力曲线",
        mechanics: "两波敌人组合与远近配合",
      },
      {
        zone: "资源区",
        purpose: "驱动探索并提供恢复资源",
        mechanics: "支路宝箱、补给点",
      },
      {
        zone: "叙事区",
        purpose: "通过空间和道具传达世界观",
        mechanics: "可交互壁画与语音触发",
      },
    ],
    iterationStages: [
      {
        version: "v1",
        change: "主路分叉过早，玩家在教学前迷失",
        validation: "10 人可用性测试，记录首次迷路位置",
        result: "迷失率 42%，平均完成时长 17 分钟",
      },
      {
        version: "v2",
        change: "前置地标塔与导向光，延后首次分叉",
        validation: "同规模测试并对比路径热力图",
        result: "迷失率降至 18%，完成时长 13 分钟",
      },
      {
        version: "v3",
        change: "增加回环捷径与补给点，缓解前厅挫败",
        validation: "战斗失败次数与复活点回访数据",
        result: "首领前流失率下降 21%，节奏评价提升",
      },
    ],
    retrospective: {
      wins: [
        "地标引导与空间层级有效降低新手认知负担",
        "回环结构增强了关卡记忆点与空间理解",
      ],
      misses: [
        "v1 对支路奖励价值提示不足，探索动机偏弱",
        "中庭释放段时长略长，节奏有轻微拖沓",
      ],
      nextSteps: [
        "加入更明确的远景奖励预告",
        "将中庭观察段压缩 20-30 秒",
      ],
    },
  },
  {
    slug: "vertical-siege",
    title: "高塔围攻",
    subtitle: "多人合作副本垂直关卡",
    year: "2026",
    platform: "PC",
    role: "关卡策划（机制与迭代）",
    tags: ["空间叙事", "合作机制", "流线设计"],
    summary:
      "围绕‘上升推进’构建四层塔体攻防节奏，解决多人队伍分流导致的目标脱节问题，提升协作完成率。",
    hero: {
      src: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=1800&q=80",
      alt: "高塔关卡概念图",
      caption: "项目主视觉（占位图）",
    },
    overviewMap: {
      src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1800&q=80",
      alt: "垂直关卡总览图占位",
      caption: "四层推进 + 中央竖井 + 外环连桥",
    },
    flowDiagram: {
      src: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1800&q=80",
      alt: "多人动线图占位",
      caption: "双队并行 + 汇合开门 + 共斗节点",
    },
    rhythmSection: {
      src: "https://images.unsplash.com/photo-1472141521881-95d0e87e2e39?auto=format&fit=crop&w=1800&q=80",
      alt: "高塔空间节奏剖面图占位",
      caption: "整备-分工-高压-释放的垂直节奏序列",
    },
    zoningMap: {
      src: "https://images.unsplash.com/photo-1520699049698-acd2fccb8cc8?auto=format&fit=crop&w=1800&q=80",
      alt: "高塔功能分区图占位",
      caption: "分工区、汇合区与高潮区的机制映射",
    },
    levelGoals: [
      "强化队伍角色分工与协同反馈",
      "控制单次失误的团队惩罚成本",
      "让每层都有独立空间记忆点",
    ],
    constraints: [
      "匹配时长目标 18-22 分钟",
      "最多支持 4 人队伍",
      "美术可新增模块限制 25%",
    ],
    flowStrategy: [
      "将合作开门机制设置在天然汇合点",
      "主路保证可重聚，支路提供增益但非硬门槛",
      "用竖向视线提示下一目标层级",
    ],
    rhythmNotes: [
      "每层起始给短暂整备窗口",
      "中段引入分工挑战，末段汇合共斗收束",
      "第三层设置短时高压，第四层提供情绪释放",
    ],
    zoningMapping: [
      {
        zone: "分工区",
        purpose: "让队伍并行完成子目标",
        mechanics: "双侧机关同步",
      },
      {
        zone: "汇合区",
        purpose: "重建团队节奏并共享资源",
        mechanics: "联动开门与补给箱",
      },
      {
        zone: "高潮区",
        purpose: "集中输出团队协作价值",
        mechanics: "首领护盾破除与场景机关",
      },
    ],
    iterationStages: [
      {
        version: "v1",
        change: "队伍分流后缺少再汇合提示",
        validation: "回放观察队伍通讯与停滞点",
        result: "平均停滞 96 秒，失败率偏高",
      },
      {
        version: "v2",
        change: "在关键节点添加立体信标和共享倒计时",
        validation: "AB 测试对比关卡通过率",
        result: "通过率提升 14%，停滞显著减少",
      },
      {
        version: "v3",
        change: "降低第三层连战密度并增加资源回收",
        validation: "统计死亡后继续尝试意愿",
        result: "中途退出率下降 11%",
      },
    ],
    retrospective: {
      wins: ["垂直空间叙事帮助队伍快速建立目标方向"],
      misses: ["v1 对非语音队伍支持不足"],
      nextSteps: ["继续优化非语音协作提示系统"],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectNeighbors(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const currentIndex = projects.findIndex((project) => project.slug === slug);

  if (currentIndex === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: projects[currentIndex - 1] ?? null,
    next: projects[currentIndex + 1] ?? null,
  };
}

