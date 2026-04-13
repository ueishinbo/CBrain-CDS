import React from 'react';
import { LayoutTemplate, BarChart3, Lightbulb, PieChart as PieChartIcon } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import DetailTabView from './DetailTabView';
import { 
  AnnualGoalSummary, ProductionSummary, DeliverySummary, ArchiveSummary,
  LineProgressSummary, FinalAssemblySummary, StepAssemblySummary,
  SupplierCapacitySummary, SupplierDeliverySummary, SupplierCompletenessSummary,
  SupplierRetentionEfficiencySummary, SupplierQualityOverviewSummary, SupplierFrrAchievementSummary,
  SupplierCrReportSummary, SupplierQualityPerformanceSummary, SupplierCorrectiveActionSummary
} from './StaticBizCards';
 
const componentMap = {
  annual_goal: { summary: AnnualGoalSummary },
  production_plan: { summary: ProductionSummary },
  delivery_plan: { summary: DeliverySummary },
  archive_plan: { summary: ArchiveSummary },
  line_progress: { summary: LineProgressSummary },
  final_assembly: { summary: FinalAssemblySummary },
  step_assembly: { summary: StepAssemblySummary },
  supplier_capacity_overview: { summary: SupplierCapacitySummary },
  supplier_delivery_panorama: { summary: SupplierDeliverySummary },
  supplier_completeness_analysis: { summary: SupplierCompletenessSummary },
  supplier_retention_efficiency: { summary: SupplierRetentionEfficiencySummary },
  supplier_quality_overview: { summary: SupplierQualityOverviewSummary },
  supplier_frr_achievement: { summary: SupplierFrrAchievementSummary },
  supplier_cr_report: { summary: SupplierCrReportSummary },
  supplier_quality_performance: { summary: SupplierQualityPerformanceSummary },
  supplier_corrective_action: { summary: SupplierCorrectiveActionSummary },
};
// 渲染单个图表组件
const getFieldList = (data) => {
  if (Array.isArray(data.tableColumns) && data.tableColumns.length > 0) {
    return data.tableColumns.map(column => column.alias || column.field).filter(Boolean);
  }

  return data.fields ? data.fields.split(/[,，]/).map(f => f.trim()).filter(f => f) : [];
};

const getMetricValue = (index, aggregation = '计数') => {
  const base = [128, 86, 42, 67][index % 4];
  if (aggregation === '占比') return `${Math.min(98, base)}%`;
  if (aggregation === '平均值') return (base / 3).toFixed(1);
  if (aggregation === '最大值') return `${base + 35}`;
  if (aggregation === '最小值') return `${Math.max(3, base - 18)}`;
  if (aggregation === '求和') return `${base * 12}`;
  return `${base}`;
};

const buildSeriesData = (data, fields) => {
  const categoryField = data.categoryField || fields[0] || '分类';
  const valueField = data.valueField || fields[1] || fields[0] || '数值';
  const topN = data.topN || 5;

  return Array.from({ length: Math.min(topN, 6) }, (_, index) => ({
    name: `${categoryField}${index + 1}`,
    value: Math.max(8, 96 - index * 12),
    secondary: Math.max(6, 72 - index * 9),
    valueLabel: valueField,
  }));
};

const renderWidget = (data) => {
  if (!data) return <div className="h-full flex items-center justify-center text-slate-600 text-xs">NO SIGNAL</div>;

  const fields = getFieldList(data);

  if (data.type === 'kpi') {
    const metricFields = fields.length > 0 ? fields : [data.valueField || '核心指标'];
    const gridClass = data.widthMode === 'full' ? 'grid-cols-1' : 'grid-cols-2';

    return (
      <div className="p-2">
        <h4 className="text-sm font-bold text-slate-300 mb-2">{data.title}</h4>
        <div className={`grid ${gridClass} gap-2`}>
          {metricFields.length === 0 ? <div className="col-span-2 text-center text-xs text-slate-500 py-4">请配置提取字段</div> : metricFields.slice(0, data.widthMode === 'full' ? 2 : 4).map((f, i) => (
            <div key={i} className="p-2 bg-slate-800/50 rounded flex flex-col justify-center border border-slate-700/50">
              <span className="text-[10px] text-slate-400 font-medium mb-1 truncate">{f}</span>
              <span className="text-lg font-black text-cyan-400">
                {getMetricValue(i, data.aggregation)}
                {data.unit && !String(getMetricValue(i, data.aggregation)).includes('%') ? <span className="ml-1 text-xs font-semibold text-slate-400">{data.unit}</span> : null}
              </span>
              <span className="text-[10px] text-slate-500 mt-1">{data.displayStyle || '标准'}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (data.type === 'table') {
    const columns = Array.isArray(data.tableColumns) && data.tableColumns.length > 0
      ? data.tableColumns
      : fields.map(field => ({ field, alias: field, aggregation: '计数', sort: '默认', format: '原值', precision: 0 }));
    const rows = Array.from({ length: Math.min(data.rowLimit || 8, 8) }, (_, index) => index + 1);

    return (
      <div className="p-2 h-full flex flex-col">
        <h4 className="text-sm font-bold text-slate-300 mb-2 flex-shrink-0">{data.title}</h4>
        <div className="flex-1 overflow-auto text-[10px] custom-scrollbar">
          <table className="w-full text-center border-collapse">
            <thead>
              <tr>{['序号', ...columns.map(column => column.alias || column.field)].map((h, i) => <th key={i} className="p-1.5 border border-blue-500/30 bg-blue-600/20 text-blue-100 font-medium truncate sticky top-0">{h || '-'}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map(row => (
                <tr key={row}>
                  <td className="p-1.5 text-slate-400 border border-slate-700/50 font-bold">#{row}</td>
                  {columns.map((column, i) => <td key={i} className="p-1.5 text-slate-300 border border-slate-700/50">{column.field || '-'} {row}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (data.type === 'bar_chart') {
    const chartData = buildSeriesData(data, fields);
    const chartKind = data.chartKind || 'bar';
    return (
      <div className="p-2 h-full flex flex-col">
        <h4 className="text-sm font-bold text-slate-300 mb-2">{data.title}</h4>
        <div className="flex-1 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartKind === 'line' ? (
              <LineChart data={chartData} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#94a3b8'}} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', fontSize: '12px', padding: '4px 8px' }}/>
                <Line type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={2} dot={{ r: 2 }} />
              </LineChart>
            ) : (
              <BarChart data={chartData} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 9, fill: '#94a3b8'}} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', fontSize: '12px', padding: '4px 8px' }}/>
                <Bar dataKey="value" fill="#22d3ee" radius={[2, 2, 0, 0]} barSize={12} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  if (data.type === 'pie_chart') {
    const chartData = fields.length > 0
      ? fields.map((f, index) => ({ name: f, value: Math.max(12, 42 - index * 6) }))
      : [{ name: '类别A', value: 400 }, { name: '类别B', value: 300 }, { name: '类别C', value: 300 }];
    const COLORS = ['#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'];
    return (
      <div className="p-2 h-full flex flex-col">
        <h4 className="text-sm font-bold text-slate-300 mb-2">{data.title}</h4>
        <div className="flex-1 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={chartData} cx="50%" cy="50%" labelLine={false} outerRadius={'80%'} fill="#8884d8" dataKey="value" nameKey="name" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelStyle={{ fontSize: '11px', fill: '#cbd5e1' }}
              >
                {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', fontSize: '12px', padding: '4px 8px' }}/>
              <Legend wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  if (data.type === 'insight') {
    const insightStyle = data.insightStyle || '结论优先';
    return (
      <div className="p-2 h-full flex flex-col">
        <h4 className="text-sm font-bold text-slate-300 mb-2">{data.title}</h4>
        <div className="flex-1 bg-slate-800/50 p-3 text-xs text-slate-400 leading-relaxed overflow-hidden rounded">
          <span className="font-bold text-cyan-400">{insightStyle} · 基于【{data.fields || '...'}】的 AI 诊断：</span>
          <br/>
          <div className="mt-2">
            {data.focusPrompt || '系统分析显示整体运行平稳，核心节点已达预期目标。建议进一步关注关键资源弹性，并为后续阶段变化预留调整空间。'}
          </div>
          {data.resultDescription ? <div className="mt-3 text-cyan-300/80">{data.resultDescription}</div> : null}
        </div>
      </div>
    );
  }
  return null;
};

const getVisibleCellCount = (summaryMode) => {
  if (summaryMode === 'mini') return 1;
  if (summaryMode === 'compact') return 2;
  return Infinity;
};

const getCustomCellHeight = (summaryMode) => {
  if (summaryMode === 'mini') return 'h-40';
  if (summaryMode === 'compact') return 'h-52';
  return 'h-72';
};

// 主控组件
const DynamicCard = ({ data, isFocused, summaryMode = 'full', showOverflowMask = false }) => {
  if (!data) return null;

  const components = componentMap[data.type];

  // 1. 静态业务卡片 (根据 isFocused 切换概览/详情)
  if (components) {
    if (isFocused) {
      return <DetailTabView cardType={data.type} />;
    }

    const SummaryComponent = components.summary;
    return (
      <div className="h-full w-full">
        <SummaryComponent displayMode={summaryMode} />
      </div>
    );
  }

  // 2. 动态自定义卡片
  if (data.type === 'custom') {
    const visibleCells = isFocused ? data.config : data.config.slice(0, getVisibleCellCount(summaryMode));
    const hiddenCount = data.config.length - visibleCells.length;
    const cellHeight = getCustomCellHeight(summaryMode);

    return (
      <div className={`h-full w-full ${isFocused ? 'overflow-y-auto custom-scrollbar pr-2' : 'overflow-hidden'} relative`}>
        <div className="space-y-4">
          {visibleCells.map((cellConfig, idx) => (
            <div key={idx} className={`bg-slate-900/30 rounded-lg overflow-hidden border border-slate-700/50 ${isFocused ? 'h-72' : cellHeight}`}>
              {renderWidget(cellConfig)}
            </div>
          ))}
        </div>
        {!isFocused && hiddenCount > 0 && (
          <div className="absolute left-3 top-3 z-10 rounded-full border border-cyan-500/30 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-cyan-300 backdrop-blur-sm">
            另有 {hiddenCount} 个组件已折叠
          </div>
        )}
        {!isFocused && showOverflowMask && (
          <>
            <div className="card-preview-mask" />
            <div className="card-preview-caption">缩略预览，展开查看完整组件</div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="h-full flex items-center justify-center text-slate-600">未知卡片类型</div>
  );
};

export default DynamicCard;
