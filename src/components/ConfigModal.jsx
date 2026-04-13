import React, { useEffect, useState } from 'react';
import {
  Settings,
  X,
  Save,
  Database,
  Sparkles,
  LoaderCircle,
  Activity,
  LayoutTemplate,
  BarChart3,
  Lightbulb,
  Trash2,
  PieChart,
  Pencil,
  Check,
  Wand2,
  FileStack,
  Bot,
  PlusCircle,
  GripVertical,
} from 'lucide-react';
import DynamicCard from './DynamicCard';

const MOCK_DATASETS = [
  {
    id: 'delivery_tracking',
    name: '航司交付跟踪表',
    description: '面向国航、东航、南航的月度交付计划、实际交付与客户风险反馈。',
    fields: ['航司', '机型', '月份', '年度目标', '计划交付', '实际交付', '风险等级', '客户备注'],
  },
  {
    id: 'production_schedule',
    name: '生产排产计划表',
    description: '覆盖投产、总装下线、达接的季度与月度排产信息。',
    fields: ['季度', '月份', '投产架份', '总装下线', '达接', '计划值', '实际值', '偏差率'],
  },
  {
    id: 'assembly_status',
    name: '总装工位状态表',
    description: '展示各架次、工位占用时长、异常原因和预计释放时间。',
    fields: ['架次号', '工位', '状态', '异常原因', '计划下线日', '预计释放时间', '风险等级'],
  },
  {
    id: 'line_health',
    name: '产线健康度表',
    description: '刻画部装、总装、试飞各阶段在制情况与产能健康度。',
    fields: ['阶段', '在制架数', '齐套率', '瓶颈工序', '预警级别', '周度趋势'],
  },
];

const CARD_TYPES = [
  { type: 'kpi', name: '指标类', icon: Activity, badge: '指标' },
  { type: 'bar_chart', name: '图表类', icon: BarChart3, badge: '图表' },
  { type: 'pie_chart', name: '图表类', icon: PieChart, badge: '图表' },
  { type: 'table', name: '表格类', icon: LayoutTemplate, badge: '表格' },
  { type: 'insight', name: 'AI 总结类', icon: Lightbulb, badge: 'AI' },
];

const CATEGORY_TABS = [
  { key: 'all', label: '全部卡片', icon: FileStack },
  { key: 'kpi', label: '指标类', icon: Activity },
  { key: 'chart', label: '图表类', icon: BarChart3 },
  { key: 'table', label: '表格类', icon: LayoutTemplate },
  { key: 'insight', label: 'AI 总结类', icon: Bot },
];

const FIELD_TYPE_OPTIONS = [
  { value: 'kpi', label: '指标卡' },
  { value: 'bar_chart', label: '柱状图' },
  { value: 'pie_chart', label: '饼图' },
  { value: 'table', label: '表格' },
  { value: 'insight', label: 'AI 洞察' },
];

const QUICK_ADD_ACTIONS = [
  { type: 'kpi', label: '添加指标' },
  { type: 'bar_chart', label: '添加图表' },
  { type: 'table', label: '添加表格' },
  { type: 'insight', label: '添加 AI 洞察' },
];

const AGGREGATIONS = ['计数', '求和', '平均值', '最大值', '最小值', '占比'];

const normalizeCell = (cell, index = 0, datasetId = 'production_schedule') => ({
  id: cell.id || `cell_${index}`,
  type: cell.type || 'kpi',
  title: cell.title || '未命名卡片',
  fields: cell.fields || '',
  analysisGoal: cell.analysisGoal || cell.title || '分析业务运行情况',
  resultDescription: cell.resultDescription || 'AI 根据分析目标生成的结果描述',
  datasetId: cell.datasetId || datasetId,
  aggregation: cell.aggregation || '计数',
  displayStyle: cell.displayStyle || (cell.type === 'table' ? '明细表' : cell.type === 'insight' ? '文字摘要' : '标准'),
  unit: cell.unit || '',
  precision: cell.precision ?? 0,
  widthMode: cell.widthMode || 'half',
  chartKind: cell.chartKind || (cell.type === 'pie_chart' ? 'pie' : 'bar'),
  categoryField: cell.categoryField || '',
  valueField: cell.valueField || '',
  topN: cell.topN ?? 10,
  tableKind: cell.tableKind || 'ranking',
  rowLimit: cell.rowLimit ?? 10,
  tableColumns: cell.tableColumns || [],
  insightStyle: cell.insightStyle || '结论优先',
  focusPrompt: cell.focusPrompt || '',
});

const buildCardsFromPrompt = (prompt, datasetId) => {
  const query = prompt.toLowerCase();
  const dataset = MOCK_DATASETS.find(item => item.id === datasetId) || MOCK_DATASETS[0];

  if (query.includes('交付') || query.includes('航司')) {
    return [
      normalizeCell({
        type: 'kpi',
        title: '年度交付完成率',
        fields: '年度目标, 实际交付',
        datasetId,
        analysisGoal: `围绕${dataset.name}分析年度交付完成率`,
        resultDescription: '聚焦全年目标与当前实际交付差值，快速判断年度履约压力。',
        aggregation: '占比',
        unit: '%',
      }, 0, datasetId),
      normalizeCell({
        type: 'bar_chart',
        title: '各航司交付进度对比',
        fields: '航司, 实际交付, 年度目标',
        datasetId,
        analysisGoal: '对比各航司交付进度，识别拖后项',
        resultDescription: '通过航司维度对比国航、东航、南航进度差异，定位交付滞后客户。',
        aggregation: '求和',
      }, 1, datasetId),
      normalizeCell({
        type: 'insight',
        title: '交付风险洞察',
        fields: '风险等级, 客户备注, 实际交付',
        datasetId,
        analysisGoal: '归纳当前交付阻塞原因与客户风险',
        resultDescription: '将高风险客户与延期原因聚合为总结，方便领导快速决策。',
      }, 2, datasetId),
    ];
  }

  if (query.includes('总装') || query.includes('异常') || query.includes('工位')) {
    return [
      normalizeCell({
        type: 'kpi',
        title: '异常工位数量',
        fields: '工位, 风险等级',
        datasetId,
        analysisGoal: '统计当前高风险工位数量',
        resultDescription: '识别当前异常工位规模，帮助管理层快速把握风险热区。',
        aggregation: '计数',
        unit: '个',
      }, 0, datasetId),
      normalizeCell({
        type: 'table',
        title: '总装异常明细',
        fields: '架次号, 工位, 状态, 异常原因, 预计释放时间',
        datasetId,
        analysisGoal: '罗列重点异常架次与工位占用情况',
        resultDescription: '保留异常架次、原因、预计释放时间等关键信息，便于追责和协同。',
      }, 1, datasetId),
      normalizeCell({
        type: 'insight',
        title: '总装瓶颈原因分析',
        fields: '异常原因, 风险等级, 计划下线日',
        datasetId,
        analysisGoal: '总结总装下线滞后的主因与影响范围',
        resultDescription: '以 AI 文本方式归纳核心瓶颈、连锁影响和建议动作。',
      }, 2, datasetId),
    ];
  }

  if (query.includes('季度') || query.includes('计划') || query.includes('投产')) {
    return [
      normalizeCell({
        type: 'kpi',
        title: 'Q1 计划达成率',
        fields: '季度, 计划值, 实际值',
        datasetId,
        analysisGoal: '计算季度计划达成率',
        resultDescription: '直接量化季度投产/下线计划达成情况，作为经营例会核心指标。',
        aggregation: '占比',
        unit: '%',
      }, 0, datasetId),
      normalizeCell({
        type: 'bar_chart',
        title: '季度计划与实际对比',
        fields: '季度, 计划值, 实际值',
        datasetId,
        analysisGoal: '比较季度计划与实际差异',
        resultDescription: '通过季度对比发现偏差区间，为后续补产排程提供依据。',
        aggregation: '求和',
      }, 1, datasetId),
      normalizeCell({
        type: 'pie_chart',
        title: '偏差来源分布',
        fields: '瓶颈工序, 预警级别',
        datasetId,
        analysisGoal: '分析偏差来源占比',
        resultDescription: '将延期来源按工序维度可视化，辅助制定资源倾斜策略。',
        aggregation: '占比',
      }, 2, datasetId),
      normalizeCell({
        type: 'insight',
        title: '计划执行总结',
        fields: '偏差率, 预警级别, 周度趋势',
        datasetId,
        analysisGoal: '总结计划执行态势与后续风险',
        resultDescription: '自动输出阶段性总结，便于汇报时直接引用。',
      }, 3, datasetId),
    ];
  }

  return [
    normalizeCell({
      type: 'kpi',
      title: '核心指标概览',
      fields: `${dataset.fields[0]}, ${dataset.fields[1]}`,
      datasetId,
      analysisGoal: `围绕${dataset.name}提炼核心指标`,
      resultDescription: '以 KPI 形式呈现该主题的第一关键数值。',
      aggregation: '计数',
    }, 0, datasetId),
    normalizeCell({
      type: 'bar_chart',
      title: '维度对比分析',
      fields: `${dataset.fields[0]}, ${dataset.fields[2] || dataset.fields[1]}`,
      datasetId,
      analysisGoal: '对关键维度做对比分析',
      resultDescription: '通过对比不同维度表现，帮助判断数据分布情况。',
      aggregation: '求和',
    }, 1, datasetId),
    normalizeCell({
      type: 'insight',
      title: 'AI 生成总结',
      fields: `${dataset.fields.slice(0, 3).join(', ')}`,
      datasetId,
      analysisGoal: prompt || '总结数据表现',
      resultDescription: '系统根据当前分析目标自动生成的洞察结论。',
    }, 2, datasetId),
  ];
};

const renderTypeIcon = (type, size = 16) => {
  const match = CARD_TYPES.find(item => item.type === type);
  const Icon = match?.icon || FileStack;
  return <Icon size={size} />;
};

const getCategoryKey = (type) => {
  if (type === 'kpi') return 'kpi';
  if (type === 'bar_chart' || type === 'pie_chart') return 'chart';
  if (type === 'table') return 'table';
  if (type === 'insight') return 'insight';
  return 'all';
};

const ConfigPanel = ({ boardConfig, onConfigChange, onSave, onSaveDraft, onClose, displayTheme = 'dark' }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [activeDatasetId, setActiveDatasetId] = useState(boardConfig?.datasetId || MOCK_DATASETS[0].id);
  const [analysisPrompt, setAnalysisPrompt] = useState(boardConfig?.analysisPrompt || '');
  const [isGenerating, setIsGenerating] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [draftCell, setDraftCell] = useState(null);
  const [draggingCellId, setDraggingCellId] = useState(null);
  const [dragOverCellId, setDragOverCellId] = useState(null);
  const [saveFeedback, setSaveFeedback] = useState('');

  useEffect(() => {
    if (!boardConfig) return;

    const nextCells = (boardConfig.cells || []).map((cell, index) => normalizeCell(cell, index, activeDatasetId));
    const cellsChanged = JSON.stringify(nextCells) !== JSON.stringify(boardConfig.cells || []);
    const promptChanged = (boardConfig.analysisPrompt || '') !== analysisPrompt;
    const datasetChanged = (boardConfig.datasetId || activeDatasetId) !== activeDatasetId;

    if (cellsChanged || promptChanged || datasetChanged) {
      onConfigChange({
        ...boardConfig,
        datasetId: activeDatasetId,
        analysisPrompt,
        cells: nextCells,
      });
    }
  }, [boardConfig, activeDatasetId, analysisPrompt, onConfigChange]);

  useEffect(() => {
    if (!boardConfig) {
      setSelectedIndex(null);
      return;
    }

    if ((boardConfig.cells || []).length > 0 && selectedIndex === null) {
      setSelectedIndex(0);
    }
  }, [boardConfig, selectedIndex]);

  const cells = (boardConfig?.cells || []).map((cell, index) => normalizeCell(cell, index, activeDatasetId));
  const boardName = boardConfig?.title || '';
  const activeDataset = MOCK_DATASETS.find(item => item.id === activeDatasetId) || MOCK_DATASETS[0];
  const isProjectionTheme = displayTheme === 'projection';
  const shellClass = isProjectionTheme ? 'bg-slate-100 text-slate-900 config-modal-shell' : 'bg-slate-950 text-slate-100 config-modal-shell';
  const topBarClass = isProjectionTheme ? 'border-slate-300 bg-white/95' : 'border-slate-800 bg-slate-950/90';
  const workspaceClass = isProjectionTheme ? 'bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.14),transparent_26%),linear-gradient(180deg,#edf4fb,#dfe9f5)]' : 'bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.08),transparent_28%),linear-gradient(180deg,rgba(15,23,42,0.92),rgba(2,6,23,1))]';
  const stepPanelClass = isProjectionTheme ? 'border-slate-300 bg-white/82 shadow-[0_25px_80px_rgba(148,163,184,0.18)]' : 'border-slate-800 bg-slate-900/70 shadow-[0_25px_80px_rgba(2,6,23,0.45)]';
  const stepHeaderClass = isProjectionTheme ? 'border-slate-300 bg-gradient-to-r from-cyan-100 via-white to-blue-100' : 'border-slate-800 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-blue-500/10';
  const altStepHeaderClass = isProjectionTheme ? 'border-slate-300 bg-gradient-to-r from-violet-100 via-white to-cyan-100' : 'border-slate-800 bg-gradient-to-r from-violet-500/10 via-slate-900 to-cyan-500/10';
  const sidePanelClass = isProjectionTheme ? 'border-slate-300 bg-white/88' : 'border-slate-800 bg-slate-950/95';
  const sideSubPanelClass = isProjectionTheme ? 'border-slate-300 bg-white/78' : 'border-slate-800 bg-slate-950/60';
  const listSidebarClass = isProjectionTheme ? 'border-slate-300 bg-slate-50/85' : 'border-slate-800 bg-slate-950/50';
  const cardTagClass = isProjectionTheme ? 'border-slate-300 bg-white text-slate-600' : 'border-slate-700 bg-slate-900 text-slate-300';

  const updateBoard = (patch) => {
    if (!boardConfig) return;
    onConfigChange({
      ...boardConfig,
      datasetId: activeDatasetId,
      analysisPrompt,
      ...patch,
    });
  };

  const updateCells = (nextCells) => {
    updateBoard({ cells: nextCells.map((cell, index) => normalizeCell(cell, index, activeDatasetId)) });
  };

  const handleGenerate = () => {
    if (!analysisPrompt.trim()) return;
    setIsGenerating(true);

    window.setTimeout(() => {
      const generated = buildCardsFromPrompt(analysisPrompt, activeDatasetId);
      updateCells(generated);
      setSelectedIndex(0);
      setSelectedCategory('all');
      setIsGenerating(false);
    }, 1200);
  };

  const handleAddManualCard = (type = 'kpi') => {
    const nextCells = [
      ...cells,
      normalizeCell({
        type,
        title: type === 'insight' ? '新的 AI 洞察卡' : '新的分析卡片',
        fields: activeDataset.fields.slice(0, type === 'table' ? 4 : 2).join(', '),
        datasetId: activeDatasetId,
        analysisGoal: `围绕${activeDataset.name}新增一个${CARD_TYPES.find(item => item.type === type)?.name || '卡片'}`,
        resultDescription: '手动新增卡片，请进一步完善字段和展示配置。',
      }, cells.length, activeDatasetId),
    ];

    updateCells(nextCells);
    setSelectedIndex(nextCells.length - 1);
  };

  const handleRemoveCell = (indexToRemove) => {
    const nextCells = cells.filter((_, index) => index !== indexToRemove);
    updateCells(nextCells);

    if (selectedIndex === indexToRemove) {
      setSelectedIndex(nextCells.length ? Math.max(0, indexToRemove - 1) : null);
    } else if (selectedIndex > indexToRemove) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  const reorderCells = (fromId, toId) => {
    if (!fromId || !toId || fromId === toId) return;
    const fromIndex = cells.findIndex(cell => cell.id === fromId);
    const toIndex = cells.findIndex(cell => cell.id === toId);
    if (fromIndex === -1 || toIndex === -1) return;

    const nextCells = [...cells];
    const [moved] = nextCells.splice(fromIndex, 1);
    nextCells.splice(toIndex, 0, moved);
    updateCells(nextCells);
    setSelectedIndex(nextCells.findIndex(cell => cell.id === moved.id));
  };

  const handleCellDragStart = (cellId) => {
    setDraggingCellId(cellId);
  };

  const handleCellDragEnd = () => {
    setDraggingCellId(null);
    setDragOverCellId(null);
  };

  const handleCellDrop = (targetCellId) => {
    reorderCells(draggingCellId, targetCellId);
    setDraggingCellId(null);
    setDragOverCellId(null);
  };

  const openEditModal = (index) => {
    setEditingIndex(index);
    setDraftCell({ ...cells[index] });
  };

  const closeEditModal = () => {
    setEditingIndex(null);
    setDraftCell(null);
  };

  const saveDraftCell = () => {
    if (editingIndex === null || !draftCell) return;
    const nextCells = [...cells];
    nextCells[editingIndex] = normalizeCell(draftCell, editingIndex, activeDatasetId);
    updateCells(nextCells);
    closeEditModal();
  };

  const filteredCells = cells.filter((cell) => selectedCategory === 'all' || getCategoryKey(cell.type) === selectedCategory);

  const quickAddActions = (() => {
    if (selectedCategory === 'all') return [];
    if (selectedCategory === 'kpi') return QUICK_ADD_ACTIONS.filter(action => action.type === 'kpi');
    if (selectedCategory === 'chart') return QUICK_ADD_ACTIONS.filter(action => action.type === 'bar_chart');
    if (selectedCategory === 'table') return QUICK_ADD_ACTIONS.filter(action => action.type === 'table');
    if (selectedCategory === 'insight') return QUICK_ADD_ACTIONS.filter(action => action.type === 'insight');
    return [];
  })();

  const currentPreviewData = {
    id: boardConfig?.id || 'preview_board',
    type: 'custom',
    title: boardName || '未命名分析看板',
    config: cells.map(cell => ({ ...cell })),
  };

  const getCellSummary = (cell) => {
    if (cell.type === 'kpi') {
      return `指标字段：${cell.valueField || cell.fields || '未配置'} · ${cell.aggregation} · ${cell.displayStyle}`;
    }
    if (cell.type === 'table') {
      const columns = Array.isArray(cell.tableColumns) ? cell.tableColumns.length : 0;
      return `表格类型：${cell.tableKind} · ${columns} 个字段 · ${cell.rowLimit} 行`;
    }
    if (cell.type === 'insight') {
      return `输出风格：${cell.insightStyle} · 引用字段：${cell.fields || '未配置'}`;
    }
    return `图表类型：${cell.chartKind} · 分类：${cell.categoryField || '未配置'} · 数值：${cell.valueField || '未配置'}`;
  };

  const handleSaveCurrentConfig = () => {
    if (!boardConfig || !boardName.trim()) {
      alert('请先填写看板名称后再保存。');
      return;
    }
    if (cells.length === 0) {
      alert('当前没有任何卡片配置，无法保存。');
      return;
    }

    onSaveDraft?.({ ...boardConfig, datasetId: activeDatasetId, analysisPrompt, cells, title: boardName });
    setSaveFeedback('当前配置已保存');
    window.setTimeout(() => setSaveFeedback(''), 1800);
  };

  const draftDataset = MOCK_DATASETS.find(item => item.id === (draftCell?.datasetId || activeDatasetId)) || activeDataset;
  const draftFields = draftDataset.fields || [];

  const renderModalSideMenu = () => {
    if (!draftCell) return null;

    if (draftCell.type === 'kpi') {
      return (
        <>
          <div className="px-4 py-3 rounded-2xl bg-slate-800/80 text-white font-semibold">基础配置</div>
          <div className="px-4 py-3 rounded-2xl text-slate-400 border border-slate-800">辅助指标</div>
          <div className="px-4 py-3 rounded-2xl text-slate-400 border border-slate-800">条件过滤</div>
        </>
      );
    }

    if (draftCell.type === 'table') {
      return (
        <>
          <div className="px-4 py-3 rounded-2xl bg-slate-800/80 text-white font-semibold">基础配置</div>
          <div className="px-4 py-3 rounded-2xl text-slate-400 border border-slate-800">字段选择</div>
          <div className="px-4 py-3 rounded-2xl text-slate-400 border border-slate-800">条件过滤</div>
        </>
      );
    }

    if (draftCell.type === 'insight') {
      return (
        <>
          <div className="px-4 py-3 rounded-2xl bg-slate-800/80 text-white font-semibold">基础配置</div>
          <div className="px-4 py-3 rounded-2xl text-slate-400 border border-slate-800">提示词策略</div>
          <div className="px-4 py-3 rounded-2xl text-slate-400 border border-slate-800">输出风格</div>
        </>
      );
    }

    return (
      <>
        <div className="px-4 py-3 rounded-2xl bg-slate-800/80 text-white font-semibold">基础配置</div>
        <div className="px-4 py-3 rounded-2xl text-slate-400 border border-slate-800">分类字段</div>
        <div className="px-4 py-3 rounded-2xl text-slate-400 border border-slate-800">数值字段</div>
      </>
    );
  };

  const renderDraftEditor = () => {
    if (!draftCell) return null;

    if (draftCell.type === 'kpi') {
      return (
        <div className="p-8 grid grid-cols-2 gap-x-12 gap-y-8">
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">显示标题</span>
            <input value={draftCell.title} onChange={(e) => setDraftCell({ ...draftCell, title: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition" />
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">数据集</span>
            <select value={draftCell.datasetId} onChange={(e) => setDraftCell({ ...draftCell, datasetId: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
              {MOCK_DATASETS.map(dataset => <option key={dataset.id} value={dataset.id}>{dataset.name}</option>)}
            </select>
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">指标字段</span>
            <select value={draftCell.valueField} onChange={(e) => setDraftCell({ ...draftCell, valueField: e.target.value, fields: [e.target.value].filter(Boolean).join(', ') })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
              <option value="">请选择字段</option>
              {draftFields.map(field => <option key={field} value={field}>{field}</option>)}
            </select>
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">聚合方式</span>
            <select value={draftCell.aggregation} onChange={(e) => setDraftCell({ ...draftCell, aggregation: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
              {AGGREGATIONS.map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">展示格式</span>
            <select value={draftCell.displayStyle} onChange={(e) => setDraftCell({ ...draftCell, displayStyle: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
              {['数值', '百分比', '带趋势箭头'].map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">小数位</span>
            <input type="number" min="0" max="4" value={draftCell.precision} onChange={(e) => setDraftCell({ ...draftCell, precision: Number(e.target.value) })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition" />
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">单位</span>
            <input value={draftCell.unit} onChange={(e) => setDraftCell({ ...draftCell, unit: e.target.value })} placeholder="例如：架 / % / 个" className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition" />
          </label>
          <div className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">指标宽度</span>
            <div className="flex items-center gap-6 pt-2 text-slate-300">
              <label className="flex items-center gap-2"><input type="radio" checked={draftCell.widthMode === 'half'} onChange={() => setDraftCell({ ...draftCell, widthMode: 'half' })} /> 1/2行</label>
              <label className="flex items-center gap-2"><input type="radio" checked={draftCell.widthMode === 'full'} onChange={() => setDraftCell({ ...draftCell, widthMode: 'full' })} /> 占满一行</label>
            </div>
          </div>
          <label className="space-y-3 col-span-2">
            <span className="text-sm font-semibold text-slate-200">结果描述</span>
            <textarea value={draftCell.resultDescription} onChange={(e) => setDraftCell({ ...draftCell, resultDescription: e.target.value })} className="w-full h-28 bg-slate-900 border border-slate-700 rounded-2xl px-4 py-4 text-white outline-none focus:border-cyan-500 resize-none transition" />
          </label>
        </div>
      );
    }

    if (draftCell.type === 'table') {
      return (
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-2 gap-x-12 gap-y-8">
            <label className="space-y-3">
              <span className="text-sm font-semibold text-slate-200">显示标题</span>
              <input value={draftCell.title} onChange={(e) => setDraftCell({ ...draftCell, title: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition" />
            </label>
            <label className="space-y-3">
              <span className="text-sm font-semibold text-slate-200">数据集</span>
              <select value={draftCell.datasetId} onChange={(e) => setDraftCell({ ...draftCell, datasetId: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
                {MOCK_DATASETS.map(dataset => <option key={dataset.id} value={dataset.id}>{dataset.name}</option>)}
              </select>
            </label>
            <div className="space-y-3">
              <span className="text-sm font-semibold text-slate-200">表格类型</span>
              <div className="flex items-center gap-6 pt-2 text-slate-300">
                {[
                  ['ranking', '排行榜'],
                  ['detail', '数据明细'],
                  ['dedup', '去重筛选'],
                ].map(([value, label]) => (
                  <label key={value} className="flex items-center gap-2">
                    <input type="radio" checked={draftCell.tableKind === value} onChange={() => setDraftCell({ ...draftCell, tableKind: value })} />
                    {label}
                  </label>
                ))}
              </div>
            </div>
            <label className="space-y-3">
              <span className="text-sm font-semibold text-slate-200">展示数据行数</span>
              <input type="number" min="5" max="30" value={draftCell.rowLimit} onChange={(e) => setDraftCell({ ...draftCell, rowLimit: Number(e.target.value) })} className="w-40 bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition" />
            </label>
          </div>
          <div className="border-t border-slate-800 pt-8">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xl font-semibold text-white">选择字段</div>
              <button
                onClick={() => {
                  const nextColumns = [...(draftCell.tableColumns || []), { field: '', alias: '', aggregation: '计数', sort: '默认', format: '原值', precision: 0 }];
                  setDraftCell({ ...draftCell, tableColumns: nextColumns });
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl border border-slate-700 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition"
              >
                <PlusCircle size={16} />
                添加字段
              </button>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-800">
              <div className="grid grid-cols-[1.1fr_1fr_0.9fr_0.9fr_0.9fr_0.6fr_0.4fr] bg-slate-900/90 text-sm font-semibold text-slate-300">
                {['字段名', '显示名称', '聚合方式', '排序方式', '展示格式', '小数位', '操作'].map(item => <div key={item} className="px-4 py-3">{item}</div>)}
              </div>
              {(draftCell.tableColumns || []).length === 0 ? (
                <div className="px-4 py-10 text-center text-slate-500">暂无字段，请点击上方“添加字段”。</div>
              ) : (
                (draftCell.tableColumns || []).map((column, index) => (
                  <div key={index} className="grid grid-cols-[1.1fr_1fr_0.9fr_0.9fr_0.9fr_0.6fr_0.4fr] border-t border-slate-800 bg-slate-950/40">
                    <div className="px-3 py-3">
                      <select value={column.field} onChange={(e) => {
                        const nextColumns = [...draftCell.tableColumns];
                        nextColumns[index] = { ...column, field: e.target.value };
                        setDraftCell({ ...draftCell, tableColumns: nextColumns, fields: nextColumns.map(item => item.field).filter(Boolean).join(', ') });
                      }} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">
                        <option value="">请选择</option>
                        {draftFields.map(field => <option key={field} value={field}>{field}</option>)}
                      </select>
                    </div>
                    <div className="px-3 py-3"><input value={column.alias} onChange={(e) => { const nextColumns = [...draftCell.tableColumns]; nextColumns[index] = { ...column, alias: e.target.value }; setDraftCell({ ...draftCell, tableColumns: nextColumns }); }} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white" /></div>
                    <div className="px-3 py-3"><select value={column.aggregation} onChange={(e) => { const nextColumns = [...draftCell.tableColumns]; nextColumns[index] = { ...column, aggregation: e.target.value }; setDraftCell({ ...draftCell, tableColumns: nextColumns }); }} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">{AGGREGATIONS.map(item => <option key={item} value={item}>{item}</option>)}</select></div>
                    <div className="px-3 py-3"><select value={column.sort} onChange={(e) => { const nextColumns = [...draftCell.tableColumns]; nextColumns[index] = { ...column, sort: e.target.value }; setDraftCell({ ...draftCell, tableColumns: nextColumns }); }} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">{['默认', '升序', '降序'].map(item => <option key={item} value={item}>{item}</option>)}</select></div>
                    <div className="px-3 py-3"><select value={column.format} onChange={(e) => { const nextColumns = [...draftCell.tableColumns]; nextColumns[index] = { ...column, format: e.target.value }; setDraftCell({ ...draftCell, tableColumns: nextColumns }); }} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white">{['原值', '百分比', '千分位'].map(item => <option key={item} value={item}>{item}</option>)}</select></div>
                    <div className="px-3 py-3"><input type="number" min="0" max="4" value={column.precision} onChange={(e) => { const nextColumns = [...draftCell.tableColumns]; nextColumns[index] = { ...column, precision: Number(e.target.value) }; setDraftCell({ ...draftCell, tableColumns: nextColumns }); }} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white" /></div>
                    <div className="px-3 py-3 flex items-center"><button onClick={() => { const nextColumns = draftCell.tableColumns.filter((_, columnIndex) => columnIndex !== index); setDraftCell({ ...draftCell, tableColumns: nextColumns, fields: nextColumns.map(item => item.field).filter(Boolean).join(', ') }); }} className="text-slate-400 hover:text-red-300"><Trash2 size={16} /></button></div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      );
    }

    if (draftCell.type === 'insight') {
      return (
        <div className="p-8 grid grid-cols-2 gap-x-12 gap-y-8">
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">显示标题</span>
            <input value={draftCell.title} onChange={(e) => setDraftCell({ ...draftCell, title: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition" />
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">数据集</span>
            <select value={draftCell.datasetId} onChange={(e) => setDraftCell({ ...draftCell, datasetId: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
              {MOCK_DATASETS.map(dataset => <option key={dataset.id} value={dataset.id}>{dataset.name}</option>)}
            </select>
          </label>
          <label className="space-y-3 col-span-2">
            <span className="text-sm font-semibold text-slate-200">分析语句</span>
            <textarea value={draftCell.analysisGoal} onChange={(e) => setDraftCell({ ...draftCell, analysisGoal: e.target.value })} className="w-full h-28 bg-slate-900 border border-slate-700 rounded-2xl px-4 py-4 text-white outline-none focus:border-cyan-500 resize-none transition" />
          </label>
          <label className="space-y-3 col-span-2">
            <span className="text-sm font-semibold text-slate-200">重点提示词</span>
            <textarea value={draftCell.focusPrompt} onChange={(e) => setDraftCell({ ...draftCell, focusPrompt: e.target.value, fields: e.target.value || draftCell.fields })} placeholder="例如：优先说明延期原因、客户风险和补救动作" className="w-full h-24 bg-slate-900 border border-slate-700 rounded-2xl px-4 py-4 text-white outline-none focus:border-cyan-500 resize-none transition" />
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">输出风格</span>
            <select value={draftCell.insightStyle} onChange={(e) => setDraftCell({ ...draftCell, insightStyle: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
              {['结论优先', '风险优先', '汇报口吻', '行动建议优先'].map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">引用字段</span>
            <input value={draftCell.fields} onChange={(e) => setDraftCell({ ...draftCell, fields: e.target.value })} placeholder="例如：风险等级, 客户备注, 计划值" className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition" />
          </label>
          <label className="space-y-3 col-span-2">
            <span className="text-sm font-semibold text-slate-200">结果描述</span>
            <textarea value={draftCell.resultDescription} onChange={(e) => setDraftCell({ ...draftCell, resultDescription: e.target.value })} className="w-full h-32 bg-slate-900 border border-slate-700 rounded-2xl px-4 py-4 text-white outline-none focus:border-cyan-500 resize-none transition" />
          </label>
        </div>
      );
    }

    return (
      <div className="p-8 space-y-8">
        <div className="grid grid-cols-2 gap-x-12 gap-y-8">
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">显示标题</span>
            <input value={draftCell.title} onChange={(e) => setDraftCell({ ...draftCell, title: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition" />
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">数据集</span>
            <select value={draftCell.datasetId} onChange={(e) => setDraftCell({ ...draftCell, datasetId: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
              {MOCK_DATASETS.map(dataset => <option key={dataset.id} value={dataset.id}>{dataset.name}</option>)}
            </select>
          </label>
          <div className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">图表类型</span>
            <div className="flex items-center gap-6 pt-2 text-slate-300">
              {[
                ['pie', '饼图'],
                ['line', '折线图'],
                ['bar', '柱状图'],
              ].map(([value, label]) => (
                <label key={value} className="flex items-center gap-2">
                  <input type="radio" checked={draftCell.chartKind === value} onChange={() => setDraftCell({ ...draftCell, chartKind: value })} />
                  {label}
                </label>
              ))}
            </div>
          </div>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">显示前</span>
            <input type="number" min="3" max="20" value={draftCell.topN} onChange={(e) => setDraftCell({ ...draftCell, topN: Number(e.target.value) })} className="w-40 bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition" />
          </label>
        </div>
        <div className="border-t border-slate-800 pt-8 grid grid-cols-2 gap-x-12 gap-y-8">
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">分类字段</span>
            <select value={draftCell.categoryField} onChange={(e) => setDraftCell({ ...draftCell, categoryField: e.target.value, fields: [e.target.value, draftCell.valueField].filter(Boolean).join(', ') })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
              <option value="">请选择字段</option>
              {draftFields.map(field => <option key={field} value={field}>{field}</option>)}
            </select>
          </label>
          <div />
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">数值字段</span>
            <select value={draftCell.valueField} onChange={(e) => setDraftCell({ ...draftCell, valueField: e.target.value, fields: [draftCell.categoryField, e.target.value].filter(Boolean).join(', ') })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
              <option value="">请选择字段</option>
              {draftFields.map(field => <option key={field} value={field}>{field}</option>)}
            </select>
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">聚合方式</span>
            <select value={draftCell.aggregation} onChange={(e) => setDraftCell({ ...draftCell, aggregation: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
              {AGGREGATIONS.map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">展示格式</span>
            <select value={draftCell.displayStyle} onChange={(e) => setDraftCell({ ...draftCell, displayStyle: e.target.value })} className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition">
              {['不处理', '千分位', '百分比'].map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-3">
            <span className="text-sm font-semibold text-slate-200">小数位</span>
            <input type="number" min="0" max="4" value={draftCell.precision} onChange={(e) => setDraftCell({ ...draftCell, precision: Number(e.target.value) })} className="w-40 bg-slate-900 border border-slate-700 rounded-2xl px-4 py-3 text-white outline-none focus:border-cyan-500 transition" />
          </label>
        </div>
      </div>
    );
  };

  return (
    <div className={`h-full flex flex-col ${shellClass}`}>
      <div className={`flex justify-between items-center px-6 py-4 border-b backdrop-blur-sm flex-shrink-0 ${topBarClass}`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-cyan-600/20 rounded-xl flex items-center justify-center text-cyan-300 shadow-sm border border-cyan-500/30">
            <Settings size={18} />
          </div>
          <div>
            <h2 className={`font-bold text-lg leading-tight ${isProjectionTheme ? 'text-slate-900' : 'text-white'}`}>AI卡片编辑器</h2>
            <p className={`${isProjectionTheme ? 'text-slate-500' : 'text-slate-400'} text-xs`}>先选择数据源，再用自然语言生成卡片草案，最后按需精修。</p>
          </div>
        </div>
        <button onClick={onClose} className={`p-2 rounded-full transition-colors ${isProjectionTheme ? 'text-slate-500 hover:bg-slate-200' : 'text-slate-500 hover:bg-slate-800'}`}>
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="h-full grid grid-cols-[minmax(0,1.7fr)_30rem]">
          <div className={`overflow-y-auto custom-scrollbar p-6 space-y-6 ${workspaceClass}`}>
            <div className={`rounded-3xl border overflow-hidden ${stepPanelClass}`}>
              <div className={`px-6 py-5 border-b ${stepHeaderClass}`}>
                <div className="flex items-center gap-3">
                  <Database size={18} className="text-cyan-300" />
                  <div>
                    <h3 className={`text-xl font-bold ${isProjectionTheme ? 'text-slate-900' : 'text-white'}`}>Step 0. 连接模拟数据源</h3>
                    <p className={`text-sm mt-1 ${isProjectionTheme ? 'text-slate-500' : 'text-slate-400'}`}>这是一个纯 Demo 场景，但我们仍然先构建“AI 已理解数据结构”的产品前提。</p>
                  </div>
                </div>
              </div>

              <div className="p-6 grid grid-cols-1 xl:grid-cols-[minmax(0,1.15fr)_22rem] gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {MOCK_DATASETS.map(dataset => {
                    const active = dataset.id === activeDatasetId;
                    return (
                      <button
                        key={dataset.id}
                        onClick={() => setActiveDatasetId(dataset.id)}
                        className={`text-left rounded-2xl border p-4 transition-all ${active ? 'border-cyan-400/70 bg-cyan-500/10 shadow-[0_0_0_1px_rgba(34,211,238,0.2)]' : isProjectionTheme ? 'border-slate-300 bg-white/90 hover:border-cyan-400/40' : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className={`text-sm font-bold ${isProjectionTheme ? 'text-slate-900' : 'text-white'}`}>{dataset.name}</h4>
                            <p className={`text-xs mt-2 leading-relaxed ${isProjectionTheme ? 'text-slate-500' : 'text-slate-400'}`}>{dataset.description}</p>
                          </div>
                          {active && <Check size={16} className="text-cyan-300 flex-shrink-0 mt-0.5" />}
                        </div>
                        <div className="flex flex-wrap gap-2 mt-4">
                          {dataset.fields.slice(0, 5).map(field => (
                            <span key={field} className={`px-2 py-1 rounded-full text-[11px] border ${isProjectionTheme ? 'bg-white text-slate-600 border-slate-300' : 'bg-slate-800 text-slate-300 border-slate-700'}`}>
                              {field}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className={`rounded-2xl border p-5 ${sideSubPanelClass}`}>
                  <div className="text-xs font-semibold tracking-[0.16em] text-cyan-400 uppercase">当前数据源上下文</div>
                  <div className={`mt-3 text-lg font-bold ${isProjectionTheme ? 'text-slate-900' : 'text-white'}`}>{activeDataset.name}</div>
                  <p className={`mt-2 text-sm leading-relaxed ${isProjectionTheme ? 'text-slate-500' : 'text-slate-400'}`}>{activeDataset.description}</p>
                  <div className={`mt-5 text-xs font-semibold tracking-[0.12em] uppercase ${isProjectionTheme ? 'text-slate-500' : 'text-slate-500'}`}>可用字段</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeDataset.fields.map(field => (
                      <span key={field} className={`px-2.5 py-1 rounded-full text-[11px] border ${isProjectionTheme ? 'bg-white text-slate-600 border-slate-300' : 'bg-slate-800 text-slate-300 border-slate-700'}`}>
                        {field}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className={`rounded-3xl border overflow-hidden ${stepPanelClass}`}>
              <div className={`px-6 py-5 border-b ${altStepHeaderClass}`}>
                <div className="flex items-center gap-3">
                  <Sparkles size={18} className="text-violet-300" />
                  <div>
                    <h3 className={`text-xl font-bold ${isProjectionTheme ? 'text-slate-900' : 'text-white'}`}>Step 1. 输入分析目标，AI 为你生成卡片</h3>
                    <p className={`text-sm mt-1 ${isProjectionTheme ? 'text-slate-500' : 'text-slate-400'}`}>建议直接描述你想看的经营主题、对比对象和风险点，系统会自动规划卡片类型与字段。</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <input
                  value={boardName}
                  onChange={(e) => updateBoard({ title: e.target.value })}
                  placeholder="先给这个新看板起个名字，例如：年度交付分析驾驶舱"
                  className="w-full bg-slate-950/70 border border-slate-700 rounded-2xl px-4 py-3 text-base text-white placeholder:text-slate-500 outline-none focus:border-cyan-500 transition"
                />

                <div className="grid grid-cols-[minmax(0,1fr)_16rem] gap-4 items-start">
                  <div className="space-y-3">
                    <textarea
                      value={analysisPrompt}
                      onChange={(e) => setAnalysisPrompt(e.target.value)}
                      placeholder="例如：分析各航司年度交付进度与风险，输出一个总体完成率指标、一个航司对比图和一个风险总结。"
                      className="w-full h-32 bg-slate-950/70 border border-slate-700 rounded-2xl px-4 py-4 text-base text-white placeholder:text-slate-500 outline-none focus:border-cyan-500 resize-none transition"
                    />
                    <div className="flex flex-wrap gap-2">
                      {[
                        '分析各航司年度交付进度与风险',
                        '分析总装异常原因及工位占用趋势',
                        '对比季度投产计划与实际偏差',
                      ].map(example => (
                        <button
                          key={example}
                          onClick={() => setAnalysisPrompt(example)}
                          className="px-3 py-1.5 rounded-full text-xs border border-slate-700 bg-slate-900 hover:border-cyan-500/40 hover:text-cyan-300 transition"
                        >
                          {example}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating || !analysisPrompt.trim()}
                    className="h-full min-h-32 rounded-2xl bg-gradient-to-br from-violet-500 via-cyan-500 to-sky-500 text-white font-bold text-base shadow-[0_20px_50px_rgba(56,189,248,0.28)] hover:scale-[1.01] active:scale-[0.99] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {isGenerating ? <LoaderCircle size={18} className="animate-spin" /> : <Wand2 size={18} />}
                    {isGenerating ? 'AI 规划中...' : 'AI 生成卡片'}
                  </button>
                </div>

                {isGenerating && (
                  <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/8 px-4 py-3 text-sm text-cyan-100">
                    AI 正在理解数据集结构、拆解分析目标，并自动规划 KPI、图表与洞察卡片的组合方式。
                  </div>
                )}
              </div>
            </div>

            <div className={`rounded-3xl border overflow-hidden ${stepPanelClass}`}>
              <div className={`px-6 py-5 border-b ${stepHeaderClass}`}>
                <div className="flex items-center gap-3">
                  <FileStack size={18} className="text-cyan-300" />
                  <div>
                    <h3 className={`text-xl font-bold ${isProjectionTheme ? 'text-slate-900' : 'text-white'}`}>Step 2. 生成的卡片，可重新编辑</h3>
                    <p className={`text-sm mt-1 ${isProjectionTheme ? 'text-slate-500' : 'text-slate-400'}`}>AI 先给出一版高可信草稿。你可以删改、补充，也可以手动添加更多卡片。</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-[15rem_minmax(0,1fr)] min-h-[32rem]">
                <div className={`border-r p-4 space-y-3 ${listSidebarClass}`}>
                  <div className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500 px-2">卡片分类</div>
                  {CATEGORY_TABS.map(tab => {
                    const Icon = tab.icon;
                    const count = tab.key === 'all'
                      ? cells.length
                      : cells.filter(cell => getCategoryKey(cell.type) === tab.key).length;

                    return (
                      <button
                        key={tab.key}
                        onClick={() => setSelectedCategory(tab.key)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border transition ${selectedCategory === tab.key ? 'border-cyan-400/70 bg-cyan-500/10 text-cyan-200' : isProjectionTheme ? 'border-slate-300 bg-white text-slate-700 hover:border-cyan-400/40' : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'}`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={18} />
                          <span className="font-medium">{tab.label}</span>
                        </span>
                        <span className="text-xs text-slate-400">{count}</span>
                      </button>
                    );
                  })}

                </div>

                <div className="p-5 overflow-y-auto custom-scrollbar flex flex-col">
                  {filteredCells.length === 0 ? (
                    <div className="h-full min-h-[26rem] flex flex-col items-center justify-center text-center text-slate-500 border-2 border-dashed border-slate-800 rounded-3xl">
                      <Sparkles size={28} className="text-slate-600" />
                      <p className="mt-4 text-base font-medium">还没有生成任何卡片草案</p>
                      <p className="mt-2 text-sm max-w-md">先在上方输入分析目标并点击“AI 生成卡片”，系统会基于当前数据源自动生成第一版看板方案。</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredCells.map(cell => {
                        const actualIndex = cells.findIndex(item => item.id === cell.id);

                        return (
                          <div
                            key={cell.id}
                            onClick={() => setSelectedIndex(actualIndex)}
                            draggable={selectedCategory === 'all'}
                            onDragStart={() => handleCellDragStart(cell.id)}
                            onDragEnd={handleCellDragEnd}
                            onDragOver={(e) => {
                              if (selectedCategory !== 'all' || draggingCellId === cell.id) return;
                              e.preventDefault();
                              setDragOverCellId(cell.id);
                            }}
                            onDrop={() => handleCellDrop(cell.id)}
                            className={`relative rounded-2xl border p-4 cursor-pointer transition ${selectedIndex === actualIndex ? 'border-cyan-400/70 bg-cyan-500/8 shadow-[0_0_0_1px_rgba(34,211,238,0.18)]' : isProjectionTheme ? 'border-slate-300 bg-white/95 hover:border-cyan-400/40' : 'border-slate-800 bg-slate-950/40 hover:border-slate-700'} ${selectedCategory === 'all' ? 'cursor-grab active:cursor-grabbing' : ''} ${draggingCellId === cell.id ? 'opacity-60 scale-[0.99]' : ''} ${dragOverCellId === cell.id && draggingCellId !== cell.id ? 'ring-2 ring-cyan-400/70 border-cyan-400/70' : ''}`}
                          >
                            {dragOverCellId === cell.id && draggingCellId !== cell.id && (
                              <div className="absolute inset-x-4 top-2 h-1 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.6)]" />
                            )}
                            <div className="flex items-start justify-between gap-4">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  {selectedCategory === 'all' && (
                                    <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg border ${cardTagClass}`}>
                                      <GripVertical size={14} />
                                    </span>
                                  )}
                                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] border ${cardTagClass}`}>
                                    {renderTypeIcon(cell.type, 13)}
                                    {CARD_TYPES.find(item => item.type === cell.type)?.badge || '卡片'}
                                  </span>
                                  <span className="inline-flex items-center px-2 py-1 rounded-full text-[11px] border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                                    {MOCK_DATASETS.find(item => item.id === cell.datasetId)?.name || activeDataset.name}
                                  </span>
                                </div>
                                <h4 className={`mt-3 text-lg font-bold ${isProjectionTheme ? 'text-slate-900' : 'text-white'}`}>{cell.title}</h4>
                                <p className={`mt-2 text-sm ${isProjectionTheme ? 'text-slate-600' : 'text-slate-400'}`}>{cell.analysisGoal}</p>
                                <p className="mt-2 text-xs text-slate-500">{getCellSummary(cell)}</p>
                                <p className="mt-1 text-xs text-cyan-400/80">结果描述：{cell.resultDescription}</p>
                              </div>

                              <div className="flex items-center gap-2 flex-shrink-0">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openEditModal(actualIndex);
                                  }}
                                  className="px-3 py-2 rounded-xl text-sm text-slate-300 border border-slate-700 hover:text-white hover:border-cyan-500/40 hover:bg-slate-800 transition inline-flex items-center gap-2"
                                  title="编辑卡片"
                                >
                                  <Pencil size={15} />
                                  编辑
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRemoveCell(actualIndex);
                                  }}
                                  className="px-3 py-2 rounded-xl text-sm text-slate-300 border border-slate-700 hover:text-red-300 hover:border-red-500/40 hover:bg-red-500/10 transition inline-flex items-center gap-2"
                                  title="删除卡片"
                                >
                                  <Trash2 size={15} />
                                  删除
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {quickAddActions.length > 0 && (
                  <div className="mt-5 pt-5 border-t border-slate-800 flex flex-wrap gap-3">
                    {quickAddActions.map(action => (
                      <button
                        key={action.type}
                        onClick={() => handleAddManualCard(action.type)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border border-slate-700 bg-slate-950/70 text-sm text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 hover:bg-slate-900 transition"
                      >
                        <PlusCircle size={16} />
                        {action.label}
                      </button>
                    ))}
                  </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <aside className={`border-l flex flex-col min-h-0 ${sidePanelClass}`}>
            <div className={`px-5 py-4 border-b ${isProjectionTheme ? 'border-slate-300' : 'border-slate-800'}`}>
              <div className="text-xs font-semibold tracking-[0.16em] uppercase text-cyan-400">实时预览</div>
              <h3 className={`mt-2 text-lg font-bold ${isProjectionTheme ? 'text-slate-900' : 'text-white'}`}>{boardName || '未命名分析看板'}</h3>
              <p className={`mt-1 text-sm ${isProjectionTheme ? 'text-slate-500' : 'text-slate-400'}`}>右侧预览会基于 AI 生成或你手动编辑的卡片方案实时刷新。</p>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-5">
              <div className={`rounded-2xl border p-4 ${sideSubPanelClass}`}>
                <div className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500">当前分析任务</div>
                <p className={`mt-3 text-sm leading-relaxed ${isProjectionTheme ? 'text-slate-600' : 'text-slate-300'}`}>
                  {analysisPrompt || '尚未输入分析目标。你可以在左侧 Step 1 里用自然语言描述要看的业务问题。'}
                </p>
              </div>

              <div className={`rounded-2xl border p-4 ${sideSubPanelClass}`}>
                <div className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500">预览画布</div>
                <div className={`mt-4 h-[34rem] overflow-hidden rounded-2xl border p-3 ${isProjectionTheme ? 'border-slate-300 bg-white' : 'border-slate-800 bg-[#08111f]'}`}>
                  <DynamicCard
                    data={currentPreviewData}
                    isFocused={false}
                    summaryMode="full"
                  />
                </div>
              </div>

              <div className={`rounded-2xl border p-4 ${sideSubPanelClass}`}>
                <div className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500">配置摘要</div>
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">数据源</span>
                    <span className={`${isProjectionTheme ? 'text-slate-800' : 'text-slate-200'} text-right`}>{activeDataset.name}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">生成卡片数</span>
                    <span className={isProjectionTheme ? 'text-slate-800' : 'text-slate-200'}>{cells.length}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">当前选中</span>
                    <span className={`${isProjectionTheme ? 'text-slate-800' : 'text-slate-200'} text-right`}>{selectedIndex !== null && cells[selectedIndex] ? cells[selectedIndex].title : '未选中'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-5 border-t ${isProjectionTheme ? 'border-slate-300 bg-white/92' : 'border-slate-800 bg-slate-950/90'}`}>
              <div className="space-y-3">
                <div className="flex items-center justify-between min-h-5">
                  <span className="text-xs text-slate-500">编辑器内修改实时生效，保存用于确认当前草稿版本。</span>
                  <span className="text-xs text-cyan-300">{saveFeedback}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleSaveCurrentConfig}
                    className="w-full flex items-center justify-center gap-2 border border-slate-700 text-slate-200 py-3.5 rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all active:scale-[0.99]"
                    disabled={!boardConfig || cells.length === 0 || !boardName.trim()}
                  >
                    <Save size={18} /> 保存当前配置
                  </button>
                  <button
                    onClick={() => onSave({ ...boardConfig, datasetId: activeDatasetId, analysisPrompt, cells })}
                    className="w-full flex items-center justify-center gap-2 bg-cyan-600 text-white py-3.5 rounded-2xl font-bold text-sm hover:bg-cyan-500 shadow-lg transition-all active:scale-[0.99] disabled:bg-slate-700 disabled:opacity-50"
                    disabled={!boardConfig || cells.length === 0 || !boardName.trim()}
                  >
                    <Save size={18} /> 生成并发布看板
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {draftCell && (
        <div className="absolute inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="w-full max-w-5xl max-h-full overflow-y-auto custom-scrollbar rounded-[2rem] border border-slate-800 bg-slate-950 shadow-[0_40px_120px_rgba(2,6,23,0.72)]">
            <div className="flex items-center justify-between px-7 py-5 border-b border-slate-800">
              <div>
                <h3 className="text-2xl font-bold text-white">【{FIELD_TYPE_OPTIONS.find(option => option.value === draftCell.type)?.label || '卡片'}】可视化配置</h3>
                <p className="text-sm text-slate-400 mt-1">这是一套高可信 mock 配置器，模拟 AI 生成后再人工精修的产品体验。</p>
              </div>
              <button onClick={closeEditModal} className="p-2 text-slate-500 hover:bg-slate-800 rounded-full transition">
                <X size={22} />
              </button>
            </div>

            <div className="grid grid-cols-[16rem_minmax(0,1fr)] min-h-[40rem]">
              <div className="border-r border-slate-800 bg-slate-950/60 p-5 space-y-3">
                {renderModalSideMenu()}
              </div>

              {renderDraftEditor()}
            </div>

            <div className="flex items-center justify-between px-7 py-5 border-t border-slate-800 bg-slate-950/90">
              <div className="text-sm text-slate-400">
                结果描述：{draftCell.resultDescription || '请补充这张卡片希望向用户解释的结果含义。'}
              </div>
              <div className="flex items-center gap-3">
                <button onClick={closeEditModal} className="px-6 py-3 rounded-2xl border border-slate-700 text-slate-300 hover:bg-slate-800 transition">
                  取消
                </button>
                <button onClick={saveDraftCell} className="px-6 py-3 rounded-2xl bg-cyan-600 text-white font-semibold hover:bg-cyan-500 transition">
                  确定
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConfigPanel;
