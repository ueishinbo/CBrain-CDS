export const OPS_DEFAULT_CARDS = [
  {
    id: 'annual_goal',
    title: '总体进度总览',
    type: 'annual_goal',
    layout: { width: 'double', height: 'tall' },
  },
  {
    id: 'production_plan',
    title: '执行节奏分析',
    type: 'production_plan',
    layout: { width: 'single', height: 'tall' },
  },
  {
    id: 'delivery_plan',
    title: '里程碑兑现视图',
    type: 'delivery_plan',
    layout: { width: 'single', height: 'tall' },
  },
  {
    id: 'final_assembly',
    title: '资源占用概览',
    type: 'final_assembly',
    layout: { width: 'full', height: 'tall' },
  },
];

export const CAPACITY_DEFAULT_CARDS = [
  {
    id: 'supplier_capacity_overview',
    title: '容量对比概览',
    type: 'supplier_capacity_overview',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_delivery_panorama',
    title: '任务分布结构',
    type: 'supplier_delivery_panorama',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_completeness_analysis',
    title: '完备性观察',
    type: 'supplier_completeness_analysis',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_retention_efficiency',
    title: '处理效率趋势',
    type: 'supplier_retention_efficiency',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_quality_overview',
    title: '稳定性总览',
    type: 'supplier_quality_overview',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_frr_achievement',
    title: '目标达成情况',
    type: 'supplier_frr_achievement',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_cr_report',
    title: '问题记录分布',
    type: 'supplier_cr_report',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_quality_performance',
    title: '绩效波动观察',
    type: 'supplier_quality_performance',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_corrective_action',
    title: '闭环情况观察',
    type: 'supplier_corrective_action',
    layout: { width: 'full', height: 'tall' },
  },
];

export const THEME_DEFAULT_CARDS = {
  ops_overview: OPS_DEFAULT_CARDS,
  capacity_command: CAPACITY_DEFAULT_CARDS,
  custom_create: [],
};

export const getThemeDefaultCards = (themeId) => THEME_DEFAULT_CARDS[themeId] || OPS_DEFAULT_CARDS;

export const getThemeStorageKey = (themeId) => `dashboardCards_${themeId}`;

export const normalizeCard = (card, themeId) => {
  const builtinMap = Object.fromEntries(getThemeDefaultCards(themeId).map((item) => [item.id, item]));
  const builtin = builtinMap[card.id];
  const mergedCard = builtin
    ? {
        ...card,
        title: builtin.title,
        type: builtin.type,
      }
    : card;

  return {
    ...mergedCard,
    layout: {
      width: mergedCard.layout?.width || builtin?.layout?.width || 'single',
      height: mergedCard.layout?.height || builtin?.layout?.height || 'standard',
    },
  };
};

export const orderCards = (inputCards, themeId) => {
  const themeDefaults = getThemeDefaultCards(themeId);
  const builtinIds = themeDefaults.map((card) => card.id);
  const builtinMap = Object.fromEntries(themeDefaults.map((card) => [card.id, card]));
  const normalized = inputCards.map((card) => normalizeCard(card, themeId));
  const builtinCards = builtinIds
    .map((id) => normalized.find((card) => card.id === id) || normalizeCard(builtinMap[id], themeId))
    .filter(Boolean);
  const customCards = normalized.filter((card) => !builtinIds.includes(card.id));

  return [...builtinCards, ...customCards];
};
