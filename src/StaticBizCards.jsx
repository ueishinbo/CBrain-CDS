import React from 'react';
import { TrendingUp, CheckCircle, Package, FileArchive, Plane, GanttChartSquare, Workflow } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Legend, Tooltip } from 'recharts';

// 样式常量：适配深色科技风
// 表头保留蓝色，但增加发光感；单元格改为半透明深色
const TH = "p-2 border border-blue-500/30 bg-blue-600/20 text-blue-100 font-medium text-sm backdrop-blur-sm";
const TD = "p-2 border border-slate-700/50 text-slate-300 text-sm group-hover:bg-white/5 transition-colors";
const CARD_BG = "w-full bg-slate-900/60 border border-slate-700/50 shadow-inner backdrop-blur-sm overflow-x-auto my-2 rounded-lg";
const EMPHASIS_TEXT = "text-cyan-400 font-bold text-xl drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]"; // 荧光青色数字

// --- 概览视图 (Summary Views) ---

export const ArchiveSummary = () => (
  <div className="h-full flex flex-col items-center justify-center text-center">
    <FileArchive className="w-10 h-10 text-blue-400 mb-2" />
    <span className="text-3xl font-bold text-blue-300">108k</span>
    <span className="text-sm text-slate-400">本月归档数 (AO/AAO)</span>
  </div>
);

// --- 新增卡片组件 ---

export const AnnualGoalSummary = () => (
  <SummaryContainer>
    <AnnualGoalCard />
  </SummaryContainer>
);

export const ProductionSummary = () => (
  <SummaryContainer>
    <ProductionCard />
  </SummaryContainer>
);

export const DeliverySummary = () => (
  <SummaryContainer>
    <DeliveryCard />
  </SummaryContainer>
);

export const LineProgressSummary = () => (
  <div className="h-full flex flex-col justify-center text-center">
    <GanttChartSquare className="w-10 h-10 text-indigo-400 mx-auto mb-2" />
    <span className="text-3xl font-bold text-indigo-300">14 / 25 工位</span>
    <span className="text-sm text-slate-400">当前占用工位 / 总工位</span>
  </div>
);

export const FinalAssemblySummary = () => (
  <div className="h-full flex flex-col justify-center text-center">
    <Plane className="w-10 h-10 text-sky-400 mx-auto mb-2" />
    <span className="text-3xl font-bold text-sky-300">3 架</span>
    <span className="text-sm text-slate-400">正在总装</span>
  </div>
);

export const StepAssemblySummary = () => (
  <div className="h-full flex flex-col justify-center text-center">
    <Workflow className="w-10 h-10 text-teal-400 mx-auto mb-2" />
    <span className="text-3xl font-bold text-teal-300">88%</span>
    <span className="text-sm text-slate-400">步装工序齐套率</span>
  </div>
);


// --- 详细视图 (Detail Views) ---

// 新的概览视图容器，用于实现“丰富化+截断”效果
const SummaryContainer = ({ children }) => (
  <div className="h-full w-full overflow-hidden relative">
    {/* 
      使用-my-2的负margin来抵消内部Card组件自带的my-2，使其在外部卡片中上下顶格。
      scale-95和origin-top是为了让内容稍微缩小一点，能在有限空间内展示更多信息。
    */}
    <div className="-my-2 scale-95 origin-top">
      {children}
    </div>
    {/* 底部渐变蒙层，提示用户下方有更多内容 */}
    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-800/80 to-transparent pointer-events-none" />
  </div>
);

export const AnnualGoalCard = () => ( // This is now the Detail View
  <div className={CARD_BG}>
    <table className="w-full text-center border-collapse">
      <thead>
        <tr>
          <th className={TH}>任务</th>
          <th className={TH}>全年目标</th>
          <th className={TH}>截止2026/2/2应完成</th>
          <th className={TH}>目前已完成</th>
        </tr>
      </thead>
      <tbody>
        <tr className="group">
          <td className={TD}>部装开铆</td>
          <td className={TD}><span className={EMPHASIS_TEXT}>50</span> 架</td>
          <td className={TD}><span className="text-amber-400 font-bold text-xl">5</span> 架</td>
          <td className={TD}><span className="text-emerald-400 font-bold text-xl">6</span> 架</td>
        </tr>
        <tr className="group">
          <td className={TD}>总装开工</td>
          <td className={TD}><span className={EMPHASIS_TEXT}>48</span> 架</td>
          <td className={TD}><span className="text-amber-400 font-bold text-xl">5</span> 架</td>
          <td className={TD}><span className="text-emerald-400 font-bold text-xl">4</span> 架</td>
        </tr>
        <tr className="group">
          <td className={TD}>总装下线<br/><span className="text-xs text-slate-500">(移交110工位)</span></td>
          <td className={TD}><span className={EMPHASIS_TEXT}>45</span> 架<br/><span className="text-xs text-slate-500">(10179,10182...)</span></td>
          <td className={TD}><span className="text-amber-400 font-bold text-xl">4</span> 架</td>
          <td className={TD}><span className="text-rose-400 font-bold text-xl">0</span> 架</td>
        </tr>
        <tr className="group">
          <td className={TD}>达接</td>
          <td className={TD}><span className={EMPHASIS_TEXT}>45</span> 架</td>
          <td className={TD}><span className="text-amber-400 font-bold text-xl">4</span> 架</td>
          <td className={TD}><span className="text-emerald-400 font-bold text-xl">1</span> 架</td>
        </tr>
        <tr className="group">
          <td className={TD}>交付</td>
          <td className={TD}><span className={EMPHASIS_TEXT}>45</span> 架</td>
          <td className={TD}><span className="text-amber-400 font-bold text-xl">4</span> 架</td>
          <td className={TD}><span className="text-emerald-400 font-bold text-xl">1</span> 架</td>
        </tr>
        <tr className="group">
          <td className={TD}>生产试飞</td>
          <td className={TD}><span className={EMPHASIS_TEXT}>45</span> 架</td>
          <td className={TD}><span className="text-amber-400 font-bold text-xl">3</span> 架</td>
          <td className={TD}><span className="text-emerald-400 font-bold text-xl">2</span> 架</td>
        </tr>
      </tbody>
    </table>
    <div className="bg-blue-900/20 p-2 text-sm text-blue-200 font-medium border-t border-blue-500/20">
      ℹ️ 2026年共完成AO/AAO 12477份，约为2.5架当量
    </div>
  </div>
);

export const ProductionCard = () => { // This is now the Detail View
  const data = [
    { m: '1月', q: '一季度', t1: '4', sub1: '10', t2: '4', sub2: '10', t3: '4', sub3: '10' },
    { m: '2月', t1: '4', t2: '4', t3: '4' },
    { m: '3月', t1: '2', t2: '2', t3: '2' },
    { m: '4月', q: '二季度', t1: '4', sub1: '12', t2: '4', sub2: '12', t3: '4', sub3: '12' },
    { m: '5月', t1: '4', t2: '4', t3: '4' },
    { m: '6月', t1: '4', t2: '4', t3: '4' },
    { m: '7月', q: '三季度', t1: '5', sub1: '15', t2: '5', sub2: '15', t3: '5', sub3: '15' },
    { m: '8月', t1: '5', t2: '5', t3: '5' },
    { m: '9月', t1: '5', t2: '5', t3: '5' },
    { m: '10月', q: '四季度', t1: '5', sub1: '15', t2: '5', sub2: '15', t3: '5', sub3: '15' },
    { m: '11月', t1: '5', t2: '5', t3: '5' },
    { m: '12月', t1: '5', t2: '5', t3: '5' },
  ];
  // 为了演示精简了部分行，逻辑保持不变
  return (
    <div className={CARD_BG}>
      <table className="w-full text-center border-collapse">
        <thead>
          <tr><th className={TH}>月度</th><th className={TH}>季度</th><th className={TH}>投产架份</th><th className={TH}>小计</th><th className={TH}>总装下线</th><th className={TH}>小计</th><th className={TH}>达接</th><th className={TH}>小计</th></tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="group">
              <td className={TD}>{row.m}</td>
              {i % 3 === 0 && <td className={TD} rowSpan={3}>{row.q}</td>}
              <td className={TD}>{row.t1}</td>
              {i % 3 === 0 && <td className={`${TD} bg-slate-800/40 font-bold text-blue-300`} rowSpan={3}>{row.sub1}</td>}
              <td className={TD}>{row.t2}</td>
              {i % 3 === 0 && <td className={`${TD} bg-slate-800/40 font-bold text-blue-300`} rowSpan={3}>{row.sub2}</td>}
              <td className={TD}>{row.t3}</td>
              {i % 3 === 0 && <td className={`${TD} bg-slate-800/40 font-bold text-blue-300`} rowSpan={3}>{row.sub3}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="bg-slate-800/30 p-3 text-xs text-slate-400 leading-relaxed border-t border-slate-700/50">
        <div className="flex gap-2"><span className="text-blue-500">●</span>2026年计划投产 <span className="text-cyan-400 underline">54</span> 架，四季度分别完成 12, 12, 15, 15 架</div>
      </div>
    </div>
  );
};

export const DeliveryCard = () => { // This is now the Detail View
  const deliveryData = [
    { month: '1月', customer: '东航', aircraft: '10180', status: '已交付' },
    { month: '2月', customer: '国航', aircraft: '10181', status: '已交付' },
    { month: '2月', customer: '东航', aircraft: '10182', status: '已交付' },
    { month: '3月', customer: '国航', aircraft: '10183', status: '计划中' },
    { month: '3月', customer: '南航', aircraft: '10184', status: '计划中' },
    { month: '4月', customer: '东航', aircraft: '10185', status: '计划中' },
    { month: '5月', customer: '国航', aircraft: '10186', status: '计划中' },
    { month: '6月', customer: '海航', aircraft: '10187', status: '计划中' },
    { month: '7月', customer: '南航', aircraft: '10188', status: '计划中' },
    { month: '8月', customer: '东航', aircraft: '10189', status: '计划中' },
    { month: '9月', customer: '国航', aircraft: '10190', status: '计划中' },
  ];

  const statusStyle = (status) => {
    switch (status) {
      case '已交付': return 'text-emerald-400';
      case '延迟': return 'text-rose-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className={CARD_BG}>
      <table className="w-full text-center border-collapse">
        <thead>
          <tr>
            <th className={TH}>交付月份</th>
            <th className={TH}>客户</th>
            <th className={TH}>计划交付架次</th>
            <th className={TH}>状态</th>
          </tr>
        </thead>
        <tbody>
          {deliveryData.map((d, i) => (
            <tr key={i} className="group">
              <td className={TD}>{d.month}</td>
              <td className={TD}>{d.customer}</td>
              <td className={`${TD} font-mono`}>{d.aircraft}</td>
              <td className={`${TD} ${statusStyle(d.status)}`}>{d.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// --- 大模型总结视图 (LLM Summary Views) ---

const LLMSummaryContainer = ({ children }) => (
  <div className="space-y-6 animate-in fade-in duration-500">
    {children}
  </div>
);

const SummaryTextBlock = ({ title, children }) => (
  <div>
    <h4 className="text-sm font-bold text-cyan-300 mb-2">{title}</h4>
    <p className="text-sm text-slate-300 leading-relaxed">{children}</p>
  </div>
);

const SummaryChartBlock = ({ title, children }) => (
  <div>
    <h4 className="text-sm font-bold text-cyan-300 mb-2">{title}</h4>
    <div className="h-56 w-full bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
      {children}
    </div>
  </div>
);

// 为“年度目标”卡片编写的剧本
export const AnnualGoalLLMSummary = () => {
  const data = [
    { name: '目标', value: 45 },
    { name: '应完成', value: 4 },
    { name: '已完成', value: 1 },
  ];
  return (
    <LLMSummaryContainer>
      <SummaryTextBlock title="📈 核心洞察">
        报告指挥官，数据显示，当前三大核心指标（总装下线、达接、交付）均未达到2月应完成的进度。特别是“总装下线”为0，是当前最大的瓶颈，风险等级最高。
      </SummaryTextBlock>
      <SummaryChartBlock title="交付任务完成情况对比 (架)">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
            <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#cbd5e1'}} width={60} />
            <Tooltip cursor={{fill: 'rgba(100, 116, 139, 0.1)'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
            <Bar dataKey="value" fill="#22d3ee" radius={[0, 4, 4, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </SummaryChartBlock>
      <SummaryTextBlock title="💡 初步诊断">
        数据穿透分析显示，“总装下线”延期的主要原因是前序的“总装站位”被上一年度的飞机长时间占用。这导致了计划内的新飞机无法按时进场开始总装流程。
      </SummaryTextBlock>
    </LLMSummaryContainer>
  );
};

// 为“生产计划”卡片编写的剧本
export const ProductionPlanLLMSummary = () => {
  const data = [
    { name: 'Q1', '计划投产': 10, '计划下线': 10 },
    { name: 'Q2', '计划投产': 12, '计划下线': 12 },
    { name: 'Q3', '计划投产': 15, '计划下线': 15 },
    { name: 'Q4', '计划投产': 15, '计划下线': 15 },
  ];
  return (
    <LLMSummaryContainer>
      <SummaryTextBlock title="📈 核心洞察">
        全年生产计划呈现“前低后高”的阶梯式增长趋势。一季度计划投产10架份，为全年最低，从二季度开始逐步加压，三、四季度达到峰值。这要求生产系统具备高度的弹性和爬坡能力。
      </SummaryTextBlock>
      <SummaryChartBlock title="各季度生产计划对比 (架)">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
            <Tooltip cursor={{fill: 'rgba(100, 116, 139, 0.1)'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
            <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
            <Bar dataKey="计划投产" fill="#22d3ee" radius={[2, 2, 0, 0]} barSize={12} />
            <Bar dataKey="计划下线" fill="#818cf8" radius={[2, 2, 0, 0]} barSize={12} />
          </BarChart>
        </ResponsiveContainer>
      </SummaryChartBlock>
    </LLMSummaryContainer>
  );
};

// 为“交付计划”卡片编写的剧本
export const DeliveryPlanLLMSummary = () => {
  const data = [
    { name: '国航', '已交付': 2, '目标': 12 },
    { name: '东航', '已交付': 1, '目标': 12 },
    { name: '南航', '已交付': 0, '目标': 11 },
  ];
  return (
    <LLMSummaryContainer>
        <SummaryTextBlock title="📈 核心洞察">
            全年交付计划主要面向国航、东航和南航三大客户。其中，国航和东航的年度交付目标均为12架，南航为11架。当前交付进度显示，我们已向东航交付1架，完成了其年度目标的8.3%。
            国航已交付2架，进度领先。南航目前尚未有交付记录，需要密切关注。
        </SummaryTextBlock>
        <SummaryChartBlock title="各客户交付进度对比 (架)">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
              <Tooltip cursor={{fill: 'rgba(100, 116, 139, 0.1)'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
              <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
              <Bar dataKey="已交付" fill="#22d3ee" radius={[2, 2, 0, 0]} barSize={12} />
              <Bar dataKey="目标" fill="#818cf8" radius={[2, 2, 0, 0]} barSize={12} />
            </BarChart>
          </ResponsiveContainer>
        </SummaryChartBlock>
        <SummaryTextBlock title="💡 风险提示">
          南航的交付计划目前处于滞后状态，需要立即与销售和生产部门沟通，了解具体原因并制定追赶计划。国航的交付进度良好，但仍需确保后续批次按时完成。
        </SummaryTextBlock>
    </LLMSummaryContainer>
  );
};

// --- 新增卡片详情视图 (Mock) ---

const DetailCardMock = ({ title, children }) => (
  <div className={CARD_BG}>
    <div className="p-4">
      <h3 className="text-lg font-bold text-cyan-300 mb-3">{title}</h3>
      {children}
    </div>
  </div>
);

export const LineProgressCard = () => (
  <DetailCardMock title="生产线实时状态">
    <p className="text-sm text-slate-300">此处应为生产线工位占用的实时甘特图或可视化视图。</p>
    <div className="mt-4 p-4 bg-slate-800/50 rounded-lg text-xs text-slate-400">模拟数据：110工位（总装）预计空闲时间：3天后。</div>
  </DetailCardMock>
);

export const FinalAssemblyCard = () => (
  <DetailCardMock title="总装进展详情">
     <table className="w-full text-left border-collapse">
      <thead>
        <tr><th className={TH}>架次号</th><th className={TH}>状态</th><th className={TH}>计划下线</th></tr>
      </thead>
      <tbody>
        <tr className="group"><td className={TD}>10185</td><td className={`${TD} text-amber-400`}>物料延迟</td><td className={TD}>2026-03-28</td></tr>
        <tr className="group"><td className={TD}>10186</td><td className={`${TD} text-emerald-400`}>正常</td><td className={TD}>2026-04-05</td></tr>
        <tr className="group"><td className={TD}>10187</td><td className={`${TD} text-emerald-400`}>正常</td><td className={TD}>2026-04-12</td></tr>
      </tbody>
    </table>
  </DetailCardMock>
);

export const StepAssemblyCard = () => (
  <DetailCardMock title="步装进展详情">
    <p className="text-sm text-slate-300">此处应为各部件装配站位的详细数据，如工时、完成率等。</p>
    <div className="mt-4 p-4 bg-slate-800/50 rounded-lg text-xs text-slate-400">模拟数据：机翼对接站位（工位205）当前无在制产品。</div>
  </DetailCardMock>
);

// --- Tab-specific Mock Views ---

export const AnnualViewMock = ({ title = "年度情况" }) => (
    <DetailCardMock title={title}>
        <p className="text-sm text-slate-300">此视图展示全年的宏观数据和趋势图表。</p>
        <div className="mt-4 p-4 bg-slate-800/50 rounded-lg text-xs text-slate-400">模拟数据：全年计划完成率 95%，当前进度符合预期。</div>
    </DetailCardMock>
);

export const MonthlyViewMock = ({ title = "月度计划与情况" }) => (
    <DetailCardMock title={title}>
        <p className="text-sm text-slate-300">此视图展示各个月份的计划与实际完成情况对比。</p>
        <div className="mt-4 p-4 bg-slate-800/50 rounded-lg text-xs text-slate-400">模拟数据：3月份计划完成100项，实际完成102项，超额完成。</div>
    </DetailCardMock>
);

export const AircraftViewMock = ({ title = "架次情况" }) => (
    <DetailCardMock title={title}>
        <p className="text-sm text-slate-300">此视图按飞机架次号展示详细的生命周期状态。</p>
        <div className="mt-4 p-4 bg-slate-800/50 rounded-lg text-xs text-slate-400">模拟数据：10188号机已进入总装阶段，所有前序工作已完成。</div>
    </DetailCardMock>
);

export const ArchiveCard = () => ( // This is now the Detail View
  <div className={CARD_BG}>
    <table className="w-full text-center border-collapse">
      <thead>
        <tr><th className={TH}>月份</th><th className={TH}>季度</th><th className={TH}>卓越计划归档</th><th className={TH}>实际归档</th></tr>
      </thead>
      <tbody>
        {[
            {m:'1月',q:'1季度',p:'26380',a:'12'},
            {m:'2月',q:null,p:'25468',a:'108291'},
            {m:'3月',q:null,p:'26380',a:'-'}
        ].map((row,i)=>(
            <tr key={i} className="group">
                <td className={TD}>{row.m}</td>
                {row.q && <td className={TD} rowSpan={3}>{row.q}</td>}
                <td className={`${TD} font-mono text-blue-200`}>{row.p}</td>
                <td className={`${TD} font-mono text-emerald-400`}>{row.a}</td>
            </tr>
        ))}
      </tbody>
    </table>
  </div>
);
