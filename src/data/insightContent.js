export const INITIAL_CARD_INSIGHTS = {
  annual_goal: '已为您展开“总体进度总览”。当前视图展示通用演示数据中的阶段目标、执行结果与节奏变化，可继续围绕阶段差异、完成率和后续动作进行追问。',
  production_plan: '已为您展开“执行节奏分析”。当前视图展示通用示例中的计划与实际节奏对比，可继续围绕完成率、异常波动和趋势变化进行追问。',
  delivery_plan: '已为您展开“里程碑兑现视图”。当前视图展示通用节点执行情况与里程碑总表，可继续围绕关键节点、延迟风险和推进节奏进行追问。',
  final_assembly: '已为您展开“资源占用概览”。当前视图展示资源分布、占用状态和节奏信息，可继续围绕负荷、容量和调度策略进行追问。',
  supplier_capacity_overview: '已为您展开“容量对比概览”。当前视图展示通用容量指标与目标值对比，可继续围绕差值、阶段节奏和容量缺口进行追问。',
  supplier_delivery_panorama: '已为您展开“任务分布结构”。当前视图展示通用任务分布结构与区域占比，可继续围绕结构差异、分布变化和关键区域进行追问。',
  supplier_completeness_analysis: '已为您展开“完备性观察”。当前视图展示通用完备性、需求差值和结构对比，可继续围绕短板区域和差值变化进行追问。',
  supplier_retention_efficiency: '已为您展开“处理效率趋势”。当前视图展示通用处理周期与效率变化趋势，可继续围绕处理负荷、波动和改善方向进行追问。',
  supplier_quality_overview: '已为您展开“稳定性总览”。当前视图展示通用稳定性指标对比，可继续围绕指标波动、异常点和改善优先级进行追问。',
  supplier_frr_achievement: '已为您展开“目标达成情况”。当前视图展示通用目标值与实现值对比，可继续围绕未达标项、偏差和改善目标进行追问。',
  supplier_cr_report: '已为您展开“问题记录分布”。当前视图展示通用问题记录与结构占比，可继续围绕高发区域、结构差异和收敛节奏进行追问。',
  supplier_quality_performance: '已为您展开“绩效波动观察”。当前视图展示通用绩效分布与波动趋势，可继续围绕异常点、阶段变化和观察重点进行追问。',
  supplier_corrective_action: '已为您展开“闭环情况观察”。当前视图展示通用闭环率、开口项与区域分布，可继续围绕闭环质量和超期风险进行追问。',
};

export const HOME_INITIAL_INSIGHT = '我是首页 AI 助理，当前将结合全部演示卡片进行综合分析。你可以让我总结整体态势、识别重点卡片、提炼汇报口径，或直接追问某个示例专题。';

export const getInitialInsight = (cardId, cards = []) =>
  INITIAL_CARD_INSIGHTS[cardId] || `已为您展开“${cards.find((card) => card.id === cardId)?.title}”的详细视图。请问需要我为您分析什么？`;
