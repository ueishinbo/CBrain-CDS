import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const COLORS = ['#38bdf8', '#818cf8', '#34d399', '#f59e0b', '#f472b6'];

const genericBarData = [
  { name: '阶段A', plan: 72, actual: 68 },
  { name: '阶段B', plan: 84, actual: 79 },
  { name: '阶段C', plan: 66, actual: 61 },
  { name: '阶段D', plan: 91, actual: 88 },
];

const genericLineData = [
  { name: 'W1', value: 46 },
  { name: 'W2', value: 52 },
  { name: 'W3', value: 58 },
  { name: 'W4', value: 63 },
  { name: 'W5', value: 67 },
];

const genericPieData = [
  { name: '区域A', value: 38 },
  { name: '区域B', value: 27 },
  { name: '区域C', value: 21 },
  { name: '区域D', value: 14 },
];

const tableRows = [
  ['模块A', '已完成', '稳定'],
  ['模块B', '推进中', '正常'],
  ['模块C', '已完成', '关注'],
  ['模块D', '规划中', '正常'],
];

const shellTableClass = 'w-full text-left text-sm text-slate-300';
const thClass = 'border border-slate-700/60 bg-slate-800/70 px-3 py-2 text-slate-200';
const tdClass = 'border border-slate-700/60 px-3 py-2';

const ChartFrame = ({ title, subtitle, children, summary }) => (
  <div className="space-y-4">
    <div>
      <div className="text-lg font-semibold text-slate-100">{title}</div>
      {subtitle ? <div className="mt-1 text-sm text-slate-400">{subtitle}</div> : null}
    </div>
    <div className="rounded-2xl border border-slate-700/70 bg-slate-900/55 p-4">
      {children}
    </div>
    {summary ? <p className="text-sm leading-7 text-slate-300">{summary}</p> : null}
  </div>
);

const SummaryShell = ({ title, metric, helper, children, displayMode = 'full' }) => {
  const isMini = displayMode === 'mini';
  const isCompact = displayMode === 'compact';

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-700/70 bg-slate-900/55 p-4">
          <div className="text-xs text-slate-400">核心指标</div>
          <div className={`mt-2 font-black text-cyan-400 ${isMini ? 'text-2xl' : isCompact ? 'text-3xl' : 'text-4xl'}`}>{metric}</div>
          <div className="mt-2 text-xs text-slate-500">{helper}</div>
        </div>
        <div className="rounded-2xl border border-slate-700/70 bg-slate-900/55 p-4">
          <div className="text-xs text-slate-400">卡片主题</div>
          <div className="mt-2 text-base font-semibold text-slate-100">{title}</div>
          <div className="mt-2 text-xs text-slate-500">公开版演示数据</div>
        </div>
      </div>
      <div className={`flex-1 overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/55 p-4 ${isMini ? 'min-h-[8rem]' : isCompact ? 'min-h-[10rem]' : 'min-h-[14rem]'}`}>
        {children}
      </div>
    </div>
  );
};

const GenericSummary = ({ title, metric, displayMode = 'full', type = 'bar' }) => {
  if (type === 'line') {
    return (
      <SummaryShell title={title} metric={metric} helper="示例趋势" displayMode={displayMode}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={genericLineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
            <Line type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={3} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </SummaryShell>
    );
  }

  if (type === 'pie') {
    return (
      <SummaryShell title={title} metric={metric} helper="示例结构" displayMode={displayMode}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={genericPieData} dataKey="value" nameKey="name" innerRadius={38} outerRadius={72}>
              {genericPieData.map((item, index) => <Cell key={item.name} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
          </PieChart>
        </ResponsiveContainer>
      </SummaryShell>
    );
  }

  return (
    <SummaryShell title={title} metric={metric} helper="示例对比" displayMode={displayMode}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={genericBarData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
          <Bar dataKey="plan" fill="#38bdf8" radius={[4, 4, 0, 0]} />
          <Bar dataKey="actual" fill="#818cf8" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </SummaryShell>
  );
};

const GenericDetailCard = ({ title, subtitle, chart = 'bar', summary }) => (
  <ChartFrame title={title} subtitle={subtitle} summary={summary}>
    {chart === 'table' ? (
      <table className={shellTableClass}>
        <thead>
          <tr>
            <th className={thClass}>对象</th>
            <th className={thClass}>状态</th>
            <th className={thClass}>说明</th>
          </tr>
        </thead>
        <tbody>
          {tableRows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell) => <td key={cell} className={tdClass}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    ) : chart === 'pie' ? (
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={genericPieData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={110}>
              {genericPieData.map((item, index) => <Cell key={item.name} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    ) : chart === 'line' ? (
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={genericLineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
            <Line type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    ) : (
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={genericBarData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
            <Bar dataKey="plan" fill="#38bdf8" radius={[4, 4, 0, 0]} />
            <Bar dataKey="actual" fill="#818cf8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    )}
  </ChartFrame>
);

const GenericLlmSummary = ({ title }) => (
  <div className="rounded-2xl border border-cyan-500/20 bg-slate-900/55 p-6 text-sm leading-7 text-slate-300">
    <div className="text-lg font-semibold text-cyan-300">{title}</div>
    <p className="mt-3">
      当前公开版使用的是通用演示数据。此区域用于展示围绕当前卡片自动生成的总结、风险提示和建议动作，
      但不包含任何真实业务对象、真实指标口径或真实经营结论。
    </p>
  </div>
);

const makeSummary = (title, metric, type) => ({ displayMode = 'full' }) => <GenericSummary title={title} metric={metric} displayMode={displayMode} type={type} />;
const makeCard = (title, subtitle, chart, summary) => () => <GenericDetailCard title={title} subtitle={subtitle} chart={chart} summary={summary} />;
const makeLlm = (title) => () => <GenericLlmSummary title={title} />;

export const AnnualGoalSummary = makeSummary('总体进度总览', '78%', 'bar');
export const ProductionSummary = makeSummary('执行节奏分析', '64', 'line');
export const DeliverySummary = makeSummary('里程碑兑现视图', '91%', 'bar');
export const ArchiveSummary = makeSummary('档案状态总览', '24', 'table');
export const LineProgressSummary = makeSummary('流程推进概况', '66%', 'line');
export const FinalAssemblySummary = makeSummary('资源占用概览', '12', 'bar');
export const StepAssemblySummary = makeSummary('阶段拆解视图', '8', 'line');
export const SupplierCapacitySummary = makeSummary('容量对比概览', '82%', 'bar');
export const SupplierDeliverySummary = makeSummary('任务分布结构', '4区', 'pie');
export const SupplierCompletenessSummary = makeSummary('完备性观察', '73%', 'bar');
export const SupplierRetentionEfficiencySummary = makeSummary('处理效率趋势', '2.4d', 'line');
export const SupplierQualityOverviewSummary = makeSummary('稳定性总览', '95.2', 'bar');
export const SupplierFrrAchievementSummary = makeSummary('目标达成', '87%', 'bar');
export const SupplierCrReportSummary = makeSummary('问题记录分布', '31', 'pie');
export const SupplierQualityPerformanceSummary = makeSummary('绩效波动', 'A-', 'line');
export const SupplierCorrectiveActionSummary = makeSummary('闭环情况', '89%', 'pie');

export const AnnualGoalCard = makeCard('总体进度总览', '示例阶段与节点完成情况', 'bar', '此处展示公开版的通用对比数据，用于表现大屏卡片结构和分析节奏。');
export const ProductionCard = makeCard('执行节奏分析', '示例周维度趋势', 'line', '此处用于表现节奏变化趋势，不对应真实业务条线。');
export const DeliveryCard = makeCard('里程碑兑现视图', '示例节点清单', 'table', '此处展示的是通用节点状态表，仅用于说明详情页表格布局。');
export const ArchiveCard = makeCard('档案状态总览', '示例清单', 'table', '此处用于说明列表型卡片的详情展开方式。');
export const LineProgressCard = makeCard('流程推进概况', '示例阶段推进曲线', 'line', '此处用于展示流程型分析卡片的通用结构。');
export const FinalAssemblyCard = makeCard('资源占用概览', '示例资源分配情况', 'bar', '此处用于展示资源类卡片的细节页。');
export const StepAssemblyCard = makeCard('阶段拆解视图', '示例阶段性拆解', 'line', '此处用于展示阶段拆解视图的详情内容。');
export const SupplierCapacityCard = makeCard('容量对比概览', '示例容量与目标对比', 'bar', '公开版中所有容量相关数据均为占位数据。');
export const SupplierDeliveryCard = makeCard('任务分布结构', '示例结构占比', 'pie', '公开版用通用结构图替代真实分布信息。');
export const SupplierCompletenessCard = makeCard('完备性观察', '示例完备性对比', 'bar', '此处用于展示通用完备性分析。');
export const SupplierRetentionEfficiencyCard = makeCard('处理效率趋势', '示例处理周期变化', 'line', '此处用于展示处理效率的通用趋势。');
export const SupplierQualityOverviewCard = makeCard('稳定性总览', '示例稳定性指标', 'bar', '此处用于展示公开版稳定性概览。');
export const SupplierFrrAchievementCard = makeCard('目标达成情况', '示例目标与实际', 'table', '此处用于说明目标达成类看板的布局。');
export const SupplierCrReportCard = makeCard('问题记录分布', '示例记录结构', 'table', '此处用于说明问题记录类详情页。');
export const SupplierQualityPerformanceCard = makeCard('绩效波动观察', '示例周期变化', 'bar', '此处用于说明绩效波动类卡片。');
export const SupplierCorrectiveActionCard = makeCard('闭环情况观察', '示例闭环结构', 'pie', '此处用于说明闭环类图表的详情页结构。');

export const AnnualViewMock = makeCard('年度视图', '通用年度示例', 'bar', '公开版示例内容。');
export const MonthlyViewMock = makeCard('月度视图', '通用月度示例', 'line', '公开版示例内容。');
export const AircraftViewMock = makeCard('明细视图', '通用明细示例', 'table', '公开版示例内容。');

export const AnnualGoalLLMSummary = makeLlm('总体进度 AI 总结');
export const ProductionPlanLLMSummary = makeLlm('执行节奏 AI 总结');
export const DeliveryPlanLLMSummary = makeLlm('里程碑兑现 AI 总结');
export const FinalAssemblyLLMSummary = makeLlm('资源占用 AI 总结');
export const SupplierCapacityLLMSummary = makeLlm('容量对比 AI 总结');
export const SupplierDeliveryLLMSummary = makeLlm('任务分布 AI 总结');
export const SupplierCompletenessLLMSummary = makeLlm('完备性 AI 总结');
export const SupplierRetentionEfficiencyLLMSummary = makeLlm('处理效率 AI 总结');
export const SupplierQualityOverviewLLMSummary = makeLlm('稳定性总览 AI 总结');
export const SupplierFrrAchievementLLMSummary = makeLlm('目标达成 AI 总结');
export const SupplierCrReportLLMSummary = makeLlm('问题记录 AI 总结');
export const SupplierQualityPerformanceLLMSummary = makeLlm('绩效波动 AI 总结');
export const SupplierCorrectiveActionLLMSummary = makeLlm('闭环情况 AI 总结');
