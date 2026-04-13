export const C919_DEFAULT_CARDS = [
  {
    id: 'annual_goal',
    title: '全年飞机投产、总装下线、达接计划安排及执行情况（C919）',
    type: 'annual_goal',
    layout: { width: 'double', height: 'tall' },
  },
  {
    id: 'production_plan',
    title: '季度/月度AO/AAO指令完成情况',
    type: 'production_plan',
    layout: { width: 'single', height: 'tall' },
  },
  {
    id: 'delivery_plan',
    title: '计划执行情况',
    type: 'delivery_plan',
    layout: { width: 'single', height: 'tall' },
  },
  {
    id: 'final_assembly',
    title: '总装进展',
    type: 'final_assembly',
    layout: { width: 'full', height: 'tall' },
  },
];

export const SUPPLY_CHAIN_DEFAULT_CARDS = [
  {
    id: 'supplier_capacity_overview',
    title: '年度交付概览与产能建设',
    type: 'supplier_capacity_overview',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_delivery_panorama',
    title: '工作保交付全景概览',
    type: 'supplier_delivery_panorama',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_completeness_analysis',
    title: '部段工位器齐套性分析',
    type: 'supplier_completeness_analysis',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_retention_efficiency',
    title: '供应商现场保留与排故效率',
    type: 'supplier_retention_efficiency',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_quality_overview',
    title: '年度供应商总体质量情况',
    type: 'supplier_quality_overview',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_frr_achievement',
    title: '供应商FRR指标实现情况',
    type: 'supplier_frr_achievement',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_cr_report',
    title: '供应商责任CR（让步报告）情况',
    type: 'supplier_cr_report',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_quality_performance',
    title: '供应商质量绩效考核',
    type: 'supplier_quality_performance',
    layout: { width: 'full', height: 'tall' },
  },
  {
    id: 'supplier_corrective_action',
    title: '供应商纠正措施情况',
    type: 'supplier_corrective_action',
    layout: { width: 'full', height: 'tall' },
  },
];

export const THEME_DEFAULT_CARDS = {
  c919_command: C919_DEFAULT_CARDS,
  supply_chain_command: SUPPLY_CHAIN_DEFAULT_CARDS,
  custom_create: [],
};

export const getThemeDefaultCards = (themeId) => THEME_DEFAULT_CARDS[themeId] || C919_DEFAULT_CARDS;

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
