import React from 'react';
import { TrendingUp, CheckCircle, Package, FileArchive, Plane, GanttChartSquare, Workflow, AlertTriangle, Smile, BarChart2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Legend, Tooltip, AreaChart, Area, LineChart, Line, ComposedChart, PieChart, Pie, Cell } from 'recharts';

// 样式常量：适配深色科技风
// 表头保留蓝色，但增加发光感；单元格改为半透明深色
const TH = "p-2 border border-blue-500/30 bg-blue-600/20 text-blue-100 font-medium text-[13px] backdrop-blur-sm";
const TD = "p-2 border border-slate-700/50 text-slate-300 text-[12px] group-hover:bg-white/5 transition-colors";
const CARD_BG = "w-full bg-slate-900/60 border border-slate-700/50 shadow-inner backdrop-blur-sm overflow-x-auto my-2 rounded-lg";
const EMPHASIS_TEXT = "text-cyan-400 font-bold text-lg drop-shadow-[0_0_5px_rgba(34,211,238,0.5)]"; // 荧光青色数字

const getSummaryModeConfig = (displayMode = 'full') => {
  const isMini = displayMode === 'mini';
  const isCompact = displayMode === 'compact';
  const isPresentation = displayMode === 'presentation';

  return {
    isMini,
    isCompact,
    isPresentation,
    primaryChartClass: isMini ? 'h-20' : isCompact ? 'h-24' : isPresentation ? 'h-[22rem]' : 'h-28',
    secondaryChartClass: isMini ? 'h-0 hidden' : isCompact ? 'h-20' : isPresentation ? 'h-[14rem]' : 'h-28',
    bodyTextClass: isMini ? 'text-xs' : isCompact ? 'text-sm' : isPresentation ? 'text-lg' : 'text-base',
    bodyClampClass: isMini ? 'summary-clamp-2' : isCompact ? 'summary-clamp-3' : '',
    containerGapClass: isMini ? 'gap-1.5' : isPresentation ? 'gap-5' : 'gap-2',
    numberClass: isMini ? 'text-xl' : isPresentation ? 'text-4xl' : 'text-2xl',
    heroNumberClass: isMini ? 'text-4xl' : isCompact ? 'text-5xl' : isPresentation ? 'text-7xl' : 'text-6xl',
  };
};

const C919_PLAN_ROWS = [
  { month: '1月', quarter: '一季度', launch: '4架（完成2架）', downline: '4架（完成2架）', deliveryReady: '4架（完成2架）', launchQuarter: '10架', downlineQuarter: '10架（完成2架）', deliveryQuarter: '10架（完成2架）' },
  { month: '2月', launch: '4', downline: '4', deliveryReady: '4' },
  { month: '3月', launch: '2', downline: '2', deliveryReady: '2' },
  { month: '4月', quarter: '二季度', launch: '4', downline: '4', deliveryReady: '4', launchQuarter: '12架', downlineQuarter: '12架', deliveryQuarter: '12架' },
  { month: '5月', launch: '5', downline: '5', deliveryReady: '5' },
  { month: '6月', launch: '3', downline: '3', deliveryReady: '3' },
  { month: '7月', quarter: '三季度', launch: '1', downline: '1', deliveryReady: '1', launchQuarter: '10架', downlineQuarter: '10架', deliveryQuarter: '10架' },
  { month: '8月', launch: '3', downline: '3', deliveryReady: '3' },
  { month: '9月', launch: '6', downline: '6', deliveryReady: '6' },
  { month: '10月', quarter: '四季度', launch: '5', downline: '5', deliveryReady: '5', launchQuarter: '14架', downlineQuarter: '14架', deliveryQuarter: '14架' },
  { month: '11月', launch: '3', downline: '3', deliveryReady: '3' },
  { month: '12月', launch: '6', downline: '6', deliveryReady: '6' },
];

const C919_PLAN_FOOTNOTES = [
  '2026年计划投产 54 架，四季度分别完成 12、12、15、15 架；',
  '2026年计划总装下线 50 架，四季度分别完成 6、12、15、17 架；',
  '2026年计划达接 50 架，四季度分别完成 6、12、15、17 架；',
];

const AO_AAO_BAR_DATA = [
  { dept: 'C909事业部', 一月计划: 13700, 一月完成: 11211 },
  { dept: '凯飞事业部', 一月计划: 500, 一月完成: 524 },
  { dept: '零件加工中心', 一月计划: 300, 一月完成: 332 },
  { dept: '维修交付中心', 一月计划: 500, 一月完成: 254 },
  { dept: '其它', 一月计划: 178, 一月完成: 99 },
];

const AO_AAO_DEPT_TABLE = [
  { dept: 'C909事业部', plan: 13700, actual: 11211, ao: 10491, aao: 720 },
  { dept: '凯飞事业部', plan: 500, actual: 524, ao: 510, aao: 14 },
  { dept: '零件加工中心', plan: 300, actual: 332, ao: 317, aao: 15 },
  { dept: '维修交付中心', plan: 500, actual: 254, ao: 128, aao: 126 },
  { dept: '其它', plan: 178, actual: 99, ao: 82, aao: 17 },
];

const AO_AAO_DAILY_TABLE = [
  { dept: 'C909事业部', total: 11211, workdays: 21, daily: 534 },
  { dept: '凯飞事业部', total: 524, workdays: 21, daily: 25 },
  { dept: '零件加工中心', total: 332, workdays: 21, daily: 16 },
  { dept: '维修交付中心', total: 254, workdays: 21, daily: 12 },
  { dept: '其它', total: 99, workdays: 21, daily: 5 },
];

const EXECUTION_SUMMARY_CARDS = [
  { label: '部装开工', plan: 3, actual: 2, accent: 'text-cyan-400' },
  { label: '部装下线', plan: 3, actual: 1, accent: 'text-amber-400' },
  { label: '待飞取证', plan: 3, actual: 1, accent: 'text-indigo-300' },
  { label: '生产试飞', plan: 3, actual: 2, accent: 'text-emerald-400' },
  { label: '达接', plan: 3, actual: 1, accent: 'text-fuchsia-400' },
  { label: '交付', plan: 3, actual: 1, accent: 'text-rose-400' },
];

const EXECUTION_TRACKING_ROWS = [
  { frame: '10987', airline: '国航', assemblyStart: '已完成', assemblyLine: '已完成', downline: '已完成', cert: '已完成', flightTest: '已完成', deliveryReady: '1-22', seatDelivery: '1月', remark: '备注信息备…' },
  { frame: '10987', airline: '东航', assemblyStart: '已完成', assemblyLine: '已完成', downline: '已完成', cert: '1-22', flightTest: '1-22', deliveryReady: '–', seatDelivery: '1月', remark: '备注信息备…' },
  { frame: '10987', airline: '华夏航', assemblyStart: '已完成', assemblyLine: '已完成', downline: '已完成', cert: '1-22', flightTest: '1-22', deliveryReady: '–', seatDelivery: '1月', remark: '备注信息备…' },
  { frame: '10987', airline: '国航', assemblyStart: '已完成', assemblyLine: '已完成', downline: '1-22', cert: '–', flightTest: '–', deliveryReady: '–', seatDelivery: '1月', remark: '备注信息备…' },
  { frame: '10987', airline: '多彩航', assemblyStart: '已完成', assemblyLine: '已完成', downline: '–', cert: '–', flightTest: '–', deliveryReady: '–', seatDelivery: '1月', remark: '备注信息备…' },
  { frame: '10987', airline: '国航', assemblyStart: '已完成', assemblyLine: '1-7', downline: '–', cert: '–', flightTest: '–', deliveryReady: '–', seatDelivery: '1月', remark: '备注信息备…' },
  { frame: '10987', airline: '国航', assemblyStart: '1-7', assemblyLine: '1-18', downline: '–', cert: '–', flightTest: '–', deliveryReady: '–', seatDelivery: '1月', remark: '备注信息备…' },
  { frame: '10987', airline: '乌航', assemblyStart: '1-18', assemblyLine: '–', downline: '–', cert: '–', flightTest: '–', deliveryReady: '–', seatDelivery: '1月', remark: '备注信息备…' },
  { frame: '10987', airline: '国航', assemblyStart: '1-7', assemblyLine: '–', downline: '–', cert: '–', flightTest: '–', deliveryReady: '–', seatDelivery: '1月', remark: '备注信息备…' },
  { frame: '10987', airline: '国航', assemblyStart: '1-7', assemblyLine: '–', downline: '–', cert: '–', flightTest: '–', deliveryReady: '–', seatDelivery: '2027-5-10', remark: '备注信息备…' },
];

const ANNUAL_EXECUTION_ROWS = [
  { task: '总装下线（移交110工位）', target: '45架', targetFrames: '(10179,10182,10188,10190,10193-10197,10199-10234)', shouldComplete: '4架', shouldFrames: '(10179,10182)', done: '0架', doneFrames: '(10179,10182)' },
  { task: '达接', target: '45架', targetFrames: '(10179,10182,10188,10190,10193-10197,10199-10234)', shouldComplete: '4架', shouldFrames: '(10179,10182)', done: '1架', doneFrames: '(10179,10182)' },
  { task: '交付', target: '45架', targetFrames: '(10179,10182,10188,10190,10193-10197,10199-10234)', shouldComplete: '4架', shouldFrames: '(10179,10182)', done: '1架', doneFrames: '(10179,10182)' },
];

const FINAL_ASSEMBLY_GROUPS = [
  {
    title: '213工位',
    headerClass: 'bg-lime-500 text-white',
    cardHeaderClass: 'bg-lime-100 text-slate-900',
    columns: 1,
    entries: [
      { airline: '多彩航', frame: '10205架', remain: '868' },
    ],
  },
  {
    title: '214/215工位',
    headerClass: 'bg-blue-600 text-white',
    cardHeaderClass: 'bg-blue-100 text-slate-900',
    columns: 3,
    entries: [
      { airline: '天娇航', frame: '10205架', remain: '868' },
      { airline: '成都航', frame: '10205架', remain: '868' },
      { airline: '华夏航', frame: '10205架', remain: '868' },
      { airline: '天娇航', frame: '10205架', remain: '868' },
      { airline: '成都航', frame: '10205架', remain: '868' },
      { airline: '东航', frame: '10205架', remain: '868' },
      { airline: '东航', frame: '10205架', remain: '868' },
      { airline: '成都航', frame: '10205架', remain: '868' },
      { airline: '华夏航', frame: '10205架', remain: '868' },
      { airline: '天娇航', frame: '10205架', remain: '868' },
      { airline: '东航', frame: '10205架', remain: '868' },
      { airline: '华夏航', frame: '10205架', remain: '868' },
    ],
  },
  {
    title: '214/215工位',
    headerClass: 'bg-amber-400 text-white',
    cardHeaderClass: 'bg-amber-100 text-slate-900',
    columns: 2,
    entries: [
      { airline: '天娇航', frame: '10205架', remain: '868' },
      { airline: '华夏航', frame: '10205架', remain: '868' },
      { airline: '成都航', frame: '10205架', remain: '868' },
      { airline: '东航', frame: '10205架', remain: '868' },
      { airline: '华夏航', frame: '10205架', remain: '868' },
      { airline: '天娇航', frame: '10205架', remain: '868' },
      { airline: '天娇航', frame: '10205架', remain: '868' },
      { airline: '天娇航', frame: '10205架', remain: '868' },
      { airline: '天娇航', frame: '10205架', remain: '868' },
      { airline: '天娇航', frame: '10205架', remain: '868' },
      { airline: '天娇航', frame: '10205架', remain: '868' },
    ],
  },
];

const SUPPLY_WORKPACK_LABELS = ['E-E舱设备架', '机头', '后机身前段', '中后机身', '后登舱门', '外翼', '前缘缝翼', '后缘襟翼', '副翼', '前机身', '中机身一中翼', '垂直安定面', '方向舵', '吊挂', '翼身整流罩', '后机身后段', '主起内舱门', '主起中舱门', '主起外舱门', '前起舱门', 'APU舱门', 'RAT舱门', '雷达罩'];

const SUPPLIER_CAPACITY_DATA = [
  { name: 'E-E舱设备架', current: 79, stage1: 62, stage2: 108, stage3: 148 },
  { name: '机头', current: 78, stage1: 61, stage2: 107, stage3: 147 },
  { name: '后机身前段', current: 77, stage1: 60, stage2: 106, stage3: 146 },
  { name: '中后机身', current: 77, stage1: 60, stage2: 106, stage3: 146 },
  { name: '后登舱门', current: 76, stage1: 59, stage2: 105, stage3: 145 },
  { name: '外翼', current: 76, stage1: 59, stage2: 105, stage3: 145 },
  { name: '前缘缝翼', current: 74, stage1: 57, stage2: 103, stage3: 143 },
  { name: '后缘襟翼', current: 74, stage1: 57, stage2: 103, stage3: 143 },
  { name: '副翼', current: 73, stage1: 56, stage2: 102, stage3: 142 },
  { name: '前机身', current: 69, stage1: 53, stage2: 98, stage3: 138 },
  { name: '中机身一中翼', current: 76, stage1: 59, stage2: 105, stage3: 145 },
  { name: '垂直安定面', current: 73, stage1: 56, stage2: 102, stage3: 142 },
  { name: '方向舵', current: 71, stage1: 55, stage2: 101, stage3: 141 },
  { name: '吊挂', current: 69, stage1: 54, stage2: 100, stage3: 140 },
  { name: '翼身整流罩', current: 69, stage1: 54, stage2: 100, stage3: 140 },
  { name: '后机身后段', current: 72, stage1: 57, stage2: 103, stage3: 143 },
  { name: '主起内舱门', current: 75, stage1: 60, stage2: 106, stage3: 146 },
  { name: '主起中舱门', current: 77, stage1: 62, stage2: 108, stage3: 148 },
  { name: '主起外舱门', current: 74, stage1: 59, stage2: 105, stage3: 145 },
  { name: '前起舱门', current: 72, stage1: 57, stage2: 103, stage3: 143 },
  { name: 'APU舱门', current: 71, stage1: 55, stage2: 101, stage3: 141 },
  { name: 'RAT舱门', current: 72, stage1: 57, stage2: 103, stage3: 143 },
  { name: '雷达罩', current: 68, stage1: 52, stage2: 97, stage3: 137 },
];

const SUPPLIER_DELIVERY_DATA = [
  { name: 'E-E舱设备架', delivered: 64, offsite: 15, remote: 0, demand: 110 },
  { name: '机头', delivered: 86, offsite: 15, remote: 0, demand: 109 },
  { name: '后机身前段', delivered: 96, offsite: 15, remote: 0, demand: 108 },
  { name: '中后机身', delivered: 73, offsite: 15, remote: 0, demand: 108 },
  { name: '后登舱门', delivered: 79, offsite: 15, remote: 0, demand: 107 },
  { name: '外翼', delivered: 63, offsite: 15, remote: 0, demand: 107 },
  { name: '前缘缝翼', delivered: 73, offsite: 15, remote: 0, demand: 106 },
  { name: '后缘襟翼', delivered: 54, offsite: 15, remote: 0, demand: 106 },
  { name: '副翼', delivered: 86, offsite: 15, remote: 0, demand: 105 },
  { name: '前机身', delivered: 79, offsite: 0, remote: 15, demand: 104 },
  { name: '中机身一中翼', delivered: 65, offsite: 15, remote: 0, demand: 104 },
  { name: '垂直安定面', delivered: 79, offsite: 15, remote: 0, demand: 104 },
  { name: '方向舵', delivered: 42, offsite: 0, remote: 15, demand: 104 },
  { name: '吊挂', delivered: 63, offsite: 15, remote: 0, demand: 104 },
  { name: '翼身整流罩', delivered: 67, offsite: 15, remote: 0, demand: 104 },
  { name: '后机身后段', delivered: 53, offsite: 15, remote: 0, demand: 105 },
  { name: '主起内舱门', delivered: 61, offsite: 15, remote: 0, demand: 107 },
  { name: '主起中舱门', delivered: 63, offsite: 15, remote: 0, demand: 108 },
  { name: '主起外舱门', delivered: 76, offsite: 0, remote: 15, demand: 107 },
  { name: '前起舱门', delivered: 62, offsite: 0, remote: 15, demand: 105 },
  { name: 'APU舱门', delivered: 59, offsite: 15, remote: 0, demand: 104 },
  { name: 'RAT舱门', delivered: 92, offsite: 0, remote: 15, demand: 105 },
  { name: '雷达罩', delivered: 42, offsite: 0, remote: 15, demand: 103 },
];

const SUPPLIER_COMPLETENESS_DATA = [
  { name: '外翼', xifei: 92, changfei: 0, haiying: 0, fass: 0, total: 76, demand: 113 },
  { name: '缝翼', xifei: 86, changfei: 15, haiying: 0, fass: 0, total: 89, demand: 125 },
  { name: '襟翼', xifei: 96, changfei: 0, haiying: 0, fass: 29, total: 84, demand: 120 },
  { name: '副翼', xifei: 73, changfei: 0, haiying: 50, fass: 0, total: 86, demand: 123 },
  { name: '扰流板', xifei: 79, changfei: 15, haiying: 0, fass: 0, total: 81, demand: 118 },
  { name: '小翼', xifei: 64, changfei: 15, haiying: 0, fass: 0, total: 78, demand: 115 },
];

const SUPPLIER_RETENTION_DATA = [
  { name: '海鹰', c909: 46, c919: 2 },
  { name: '哈飞', c909: 55, c919: 0 },
  { name: '洪都', c909: 50, c919: 33 },
  { name: '装备', c909: 41, c919: 0 },
  { name: '成飞', c909: 51, c919: 0 },
  { name: '沈飞', c909: 69, c919: 0 },
  { name: '西飞', c909: 94, c919: 0 },
];

const SUPPLIER_TROUBLESHOOT_DATA = [
  { name: '特种所', value: 7 },
  { name: '海鹰', value: 22 },
  { name: '昌航', value: 37 },
  { name: '哈飞', value: 75 },
  { name: '洪都', value: 15 },
  { name: '装备', value: 24 },
  { name: '成飞', value: 63 },
  { name: '沈飞', value: 20 },
  { name: '西飞', value: 14 },
];

const SUPPLIER_REPAIR_CYCLE_DATA = [
  { name: '中航西飞', nov: 3.5, dec: 5.5, jan: 2.5, cycle: 4.8 },
  { name: '成飞民机', nov: 3.5, dec: 5.5, jan: 2.5, cycle: 5.2 },
  { name: '沈飞民机', nov: 3.5, dec: 5.5, jan: 2.5, cycle: 6.8 },
  { name: '江西昌航', nov: 3.5, dec: 7.0, jan: 2.5, cycle: 5.6 },
  { name: '特种所', nov: 3.5, dec: 5.5, jan: 2.5, cycle: 5.4 },
  { name: '海鹰特材', nov: 3.5, dec: 5.5, jan: 2.5, cycle: 6.4 },
  { name: '洪都公司', nov: 3.5, dec: 5.5, jan: 2.5, cycle: 5.6 },
  { name: '上飞装备', nov: 3.5, dec: 5.5, jan: 2.5, cycle: 5.3 },
  { name: '哈飞公司', nov: 3.5, dec: 5.5, jan: 2.5, cycle: 4.7 },
];

const SUPPLIER_QUALITY_GROUPS = [
  {
    title: 'C909',
    cards: [
      { label: '单机故障偏离（FRR）', value: '159.65', compareText: '相较于2024年', delta: '基本持平', tone: 'neutral' },
      { label: '单机客户让步接收（CR）', value: '11.96', compareText: '相较于2024年', delta: '14.75% ↓', tone: 'down' },
      { label: '机体供应商单机故障偏离（FRR）', value: '33.15', compareText: '相较于2024年', delta: '10.5% ↑', tone: 'up' },
    ],
  },
  {
    title: 'C919',
    cards: [
      { label: '单机故障偏离（FRR）', value: '442', compareText: '相较于2024年', delta: '14.75% ↓', tone: 'down' },
      { label: '单机客户让步接收（CR）', value: '34.6', compareText: '相较于2024年', delta: '14.75% ↓', tone: 'down' },
      { label: '机体供应商单机故障偏离（FRR）', value: '168.13', compareText: '相较于2024年', delta: '10.5% ↓', tone: 'down' },
    ],
  },
];

const SUPPLIER_FRR_C909_ROWS = [
  { supplier: '沈飞民机', target: '10', actual: '12.65', highlight: true },
  { supplier: '上飞装备', target: '2', actual: '3.7', highlight: true },
  { supplier: '637 所', target: '1', actual: '2.72', highlight: true },
  { supplier: '中航西飞', target: '19', actual: '7.7', highlight: false },
  { supplier: '成飞民机', target: '8', actual: '6.85', highlight: false },
];

const SUPPLIER_FRR_C919_ROWS = [
  { supplier: '江西昌航', evenTarget: '16', evenActual: '20.25', oddTarget: '10', oddActual: '0.38（串件）', evenHighlight: true, oddHighlight: false },
  { supplier: '哈飞民机', evenTarget: '2', evenActual: '2', oddTarget: '2', oddActual: '3.7', evenHighlight: false, oddHighlight: false },
  { supplier: '沈飞民机', evenTarget: '1', evenActual: '1', oddTarget: '1', oddActual: '2.72', evenHighlight: false, oddHighlight: false },
  { supplier: '洪都公司', evenTarget: '19', evenActual: '19', oddTarget: '19', oddActual: '7.7', evenHighlight: false, oddHighlight: false },
  { supplier: '中航西飞', evenTarget: '8', evenActual: '8', oddTarget: '8', oddActual: '6.85', evenHighlight: false, oddHighlight: false },
  { supplier: '成飞民机', evenTarget: '19', evenActual: '2', oddTarget: '2', oddActual: '7.7', evenHighlight: false, oddHighlight: false },
  { supplier: '637 所', evenTarget: '8', evenActual: '1', oddTarget: '1', oddActual: '6.85', evenHighlight: false, oddHighlight: false },
  { supplier: '海鹰特材', evenTarget: '19', evenActual: '19', oddTarget: '19', oddActual: '7.7', evenHighlight: false, oddHighlight: false },
  { supplier: '中航光电', evenTarget: '8', evenActual: '8', oddTarget: '8', oddActual: '6.85', evenHighlight: false, oddHighlight: false },
  { supplier: '西子航空', evenTarget: '19', evenActual: '19', oddTarget: '19', oddActual: '7.7', evenHighlight: false, oddHighlight: false },
];

const SUPPLIER_CR_C909_ROWS = [
  { supplier: '中航西飞', actual: '10', highlight: true },
  { supplier: '沈飞民机', actual: '2', highlight: true },
  { supplier: '成飞民机', actual: '1', highlight: true },
  { supplier: '上飞装备', actual: '19', highlight: false },
  { supplier: '637 所', actual: '8', highlight: false },
];

const SUPPLIER_CR_C919_ROWS = [
  { supplier: '中航西飞', actual: '10', highlight: true },
  { supplier: '洪都民机', actual: '2', highlight: true },
  { supplier: '江西昌航', actual: '1', highlight: true },
  { supplier: '沈飞民机', actual: '19', highlight: false },
  { supplier: '哈飞民机', actual: '8', highlight: false },
  { supplier: '成飞民机', actual: '19', highlight: false },
  { supplier: '海鹰特材', actual: '8', highlight: false },
  { supplier: '637 所', actual: '19', highlight: false },
  { supplier: '中航光电', actual: '8', highlight: false },
  { supplier: '西子航空', actual: '19', highlight: false },
];

const SUPPLIER_QUALITY_C909_DATA = [
  { name: '沈飞民机', value: 49 },
  { name: '沈飞民机2', value: 49 },
  { name: '沈飞民机3', value: 49 },
  { name: '沈飞民机4', value: 49 },
  { name: '航天海鹰', value: 49 },
  { name: '昌河', value: 49 },
  { name: '洪都', value: 49 },
  { name: '637所', value: 49 },
  { name: '哈飞', value: 49 },
  { name: '西飞', value: 59 },
  { name: '成飞民机', value: 56 },
];

const SUPPLIER_QUALITY_C919_DATA = [
  { name: '沈飞民机', value: 49 },
  { name: '航天海鹰', value: 49 },
  { name: '昌河', value: 49 },
  { name: '洪都', value: 49 },
  { name: '637所', value: 49 },
  { name: '哈飞', value: 49 },
  { name: '西飞', value: 59 },
  { name: '成飞民机', value: 56 },
];

const SUPPLIER_QUALITY_ALERT_ROWS = [
  { supplier: '江西昌河航空工业有限公司', model: 'C919', month: '4月' },
  { supplier: '中航沈飞民用飞机有限责任公司', model: 'C909', month: '5月' },
  { supplier: '中航沈飞民用飞机有限责任公司', model: 'C919', month: '8月' },
  { supplier: '中航西安飞机工业集团股份有限公司', model: 'C919', month: '7月' },
];

const SUPPLIER_SCAN_REGION_C909 = [
  { name: '东北', value: 45, color: '#2563eb' },
  { name: '华北', value: 20, color: '#4ade80' },
  { name: '西北', value: 15, color: '#fb923c' },
  { name: '西南', value: 20, color: '#4cc9f0' },
];

const SUPPLIER_SCAN_REGION_C919 = [
  { name: '东北', value: 25, color: '#2563eb' },
  { name: '华北', value: 20, color: '#4ade80' },
  { name: '西北', value: 15, color: '#fb923c' },
  { name: '西南', value: 30, color: '#4cc9f0' },
  { name: '中部', value: 10, color: '#8b95f6' },
];

const supplierAxisStyle = { fontSize: 10, fill: '#94a3b8' };
const supplierTooltipStyle = { backgroundColor: '#0f172a', borderColor: '#334155', fontSize: '12px', padding: '6px 10px' };

const SupplierSectionTabs = ({ items, active }) => (
  <div className="inline-flex rounded-xl border border-slate-700/70 bg-slate-900/65 p-1">
    {items.map((item) => (
      <span
        key={item}
        className={`px-3 py-1.5 text-sm font-medium ${item === active ? 'rounded-lg bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
      >
        {item}
      </span>
    ))}
  </div>
);

const SupplierChartFrame = ({ title, rightNode, children }) => (
  <div className="w-full rounded-2xl border border-slate-700/60 bg-slate-900/45 p-4">
    <div className="mb-4 flex items-start justify-between gap-4">
      <h3 className="text-2xl font-black text-blue-300">{title}</h3>
      {rightNode}
    </div>
    {children}
  </div>
);

const SupplierMetricCard = ({ label, value, compareText, delta, tone = 'neutral' }) => {
  const deltaClass = tone === 'up'
    ? 'text-rose-400'
    : tone === 'down'
      ? 'text-lime-400'
      : 'text-cyan-400';

  return (
    <div className="rounded-2xl border border-slate-700/60 bg-slate-900/45 p-5">
      <div className="text-lg text-slate-300">{label}</div>
      <div className="mt-4 text-6xl font-black text-slate-100">{value}</div>
      <div className="mt-6 border-t border-slate-700/50 pt-4 text-lg text-slate-400">
        {compareText} <span className={`font-semibold ${deltaClass}`}>{delta}</span>
      </div>
    </div>
  );
};

const SupplierDonutBlock = ({ title, total, data }) => (
  <div className="grid grid-cols-[1fr_auto] gap-8 rounded-2xl border border-slate-700/60 bg-slate-900/45 p-6">
    <div>
      <div className="mb-5 text-2xl font-black text-slate-100">{title}</div>
      <div className="flex items-center gap-8">
        <div className="h-56 w-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={62}
                outerRadius={92}
                stroke="transparent"
                paddingAngle={5}
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-blue-400 text-5xl font-black">
                {total}
              </text>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-4 text-lg">
          {data.map((entry) => (
            <div key={entry.name} className="flex items-center gap-3 text-slate-300">
              <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: entry.color }}></span>
              <span className="min-w-16">{entry.name}</span>
              <span className="font-semibold text-slate-100">{entry.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const getExecutionCellClass = (value) => {
  if (value === '已完成') return `${TD} bg-emerald-500/20 text-emerald-300 font-semibold`;
  if (value && value.includes('1-')) return `${TD} bg-amber-400/25 text-amber-200 font-semibold`;
  return TD;
};

// --- 概览视图 (Summary Views) ---

const SummaryKPI = ({ label, value, status, displayMode = 'full' }) => {
  const statusColor = status === 'on-track' ? 'text-emerald-400' : status === 'at-risk' ? 'text-amber-400' : 'text-rose-500';
  const { numberClass, isMini } = getSummaryModeConfig(displayMode);
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <span className={`text-slate-400 ${isMini ? 'text-[11px]' : 'text-xs'}`}>{label}</span>
      <span className={`${numberClass} font-bold ${statusColor}`}>{value}</span>
    </div>
  );
};

export const AnnualGoalSummary = ({ displayMode = 'full' }) => {
    const mode = getSummaryModeConfig(displayMode);
    const quarterRows = [
      { quarter: '一季度', launch: '10架', downline: '10架（完成2架）', deliveryReady: '10架（完成2架）' },
      { quarter: '二季度', launch: '12架', downline: '12架', deliveryReady: '12架' },
      { quarter: '三季度', launch: '10架', downline: '10架', deliveryReady: '10架' },
      { quarter: '四季度', launch: '14架', downline: '14架', deliveryReady: '14架' },
    ];
    return (
      <div className={`h-full flex flex-col ${mode.isPresentation ? 'justify-between' : 'justify-start'} ${mode.containerGapClass}`}>
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/8 px-4 py-3 text-left">
            <div className="text-[11px] text-slate-400">年度投产计划</div>
            <div className="mt-1 text-3xl font-black text-cyan-400">54架</div>
            <div className="mt-1 text-xs text-slate-500">Q1 已开工 2 架 / 计划 10 架</div>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/8 px-4 py-3 text-left">
            <div className="text-[11px] text-slate-400">年度总装下线计划</div>
            <div className="mt-1 text-3xl font-black text-amber-400">50架</div>
            <div className="mt-1 text-xs text-slate-500">Q1 已完成 2 架 / 计划 10 架</div>
          </div>
          <div className="rounded-2xl border border-blue-500/20 bg-blue-500/8 px-4 py-3 text-left">
            <div className="text-[11px] text-slate-400">年度达接计划</div>
            <div className="mt-1 text-3xl font-black text-blue-300">50架</div>
            <div className="mt-1 text-xs text-slate-500">Q1 已完成 2 架 / 计划 10 架</div>
          </div>
        </div>
        <div className={`w-full flex-shrink-0 ${mode.isPresentation ? 'flex-1' : ''}`}>
          <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/55">
            <table className="w-full text-center border-collapse text-[11px]">
              <thead>
                <tr>
                  <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">季度</th>
                  <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">投产架份</th>
                  <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">总装下线</th>
                  <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">达接</th>
                </tr>
              </thead>
              <tbody>
                {quarterRows.map((row) => (
                  <tr key={row.quarter} className="group">
                    <td className="p-2 border border-slate-700/50 text-slate-300 font-medium">{row.quarter}</td>
                    <td className="p-2 border border-slate-700/50 text-cyan-300 font-semibold">{row.launch}</td>
                    <td className="p-2 border border-slate-700/50 text-amber-300 font-semibold">{row.downline}</td>
                    <td className="p-2 border border-slate-700/50 text-indigo-300 font-semibold">{row.deliveryReady}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 ${mode.isPresentation ? 'space-y-3' : 'space-y-1'} leading-relaxed text-left`}>
            <p className={mode.bodyClampClass}>
              <span className="font-bold text-slate-300">核心结论：</span>
              全年计划呈现“<span className="text-cyan-400 font-semibold">前低后高</span>”的节奏分布，一季度投产、总装下线、达接计划均为 10 架，后续三季度逐步抬升至 12、10、14 架。
            </p>
            {!mode.isMini && (
            <p className={mode.bodyClampClass}>
              <span className="font-bold text-slate-300">初步诊断：</span>
              当前截图口径中，一季度三项计划均已记录<span className="text-cyan-400 font-semibold">完成 2 架</span>，说明年度任务已启动，但后续季度爬坡压力仍较大。
            </p>
            )}
        </div>
        {!mode.isMini && (
        <div className={`${mode.secondaryChartClass} w-full flex-shrink-0`}>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[ { week: 'Q1', value: 10 }, { week: 'Q2', value: 12 }, { week: 'Q3', value: 10 }, { week: 'Q4', value: 14 } ]} margin={{ top: 20, right: 15, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                    <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', fontSize: '10px', padding: '4px 8px' }} itemStyle={{color: '#eab308'}}/>
                    <Legend wrapperStyle={{ fontSize: '10px' }} iconSize={8} verticalAlign="top" align="right"/>
                    <Line type="monotone" dataKey="value" name="季度计划总量" stroke="#eab308" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
        )}
        {!mode.isMini && (
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 ${mode.isPresentation ? 'space-y-3 pt-4' : 'space-y-1 pt-2 mt-1'} leading-relaxed text-left border-t border-slate-700/50`}>
            <p className="font-bold text-slate-300 flex items-center gap-2"><AlertTriangle size={14} className="text-rose-400"/> 年度计划解读</p>
            <p className={`pl-6 ${mode.bodyClampClass}`}>
                从计划编排看，二季度开始进入稳定爬坡区间，三季度存在短暂回落，四季度再次抬升至全年高点。该安排更像是以总装与达接资源匹配为核心的年度节拍控制逻辑。
            </p>
        </div>
        )}
      </div>
    );
};


export const ProductionSummary = ({ displayMode = 'full' }) => {
    const mode = getSummaryModeConfig(displayMode);
    return (
      <div className={`h-full flex flex-col items-center justify-start ${mode.containerGapClass} text-center`}>
        <div className="grid grid-cols-3 gap-2 w-full">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/8 px-4 py-3 text-left">
            <div className="text-[11px] text-slate-400">1月计划完成</div>
            <div className="mt-1 text-3xl font-black text-cyan-400">15178</div>
            <div className="mt-1 text-xs text-slate-500">AO/AAO 合计计划量</div>
          </div>
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/8 px-4 py-3 text-left">
            <div className="text-[11px] text-slate-400">1月实际完成</div>
            <div className="mt-1 text-3xl font-black text-emerald-400">12420</div>
            <div className="mt-1 text-xs text-slate-500">完成率约 81.8%</div>
          </div>
          <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/8 px-4 py-3 text-left">
            <div className="text-[11px] text-slate-400">日均完成量</div>
            <div className="mt-1 text-3xl font-black text-indigo-300">591</div>
            <div className="mt-1 text-xs text-slate-500">工作日 21 天</div>
          </div>
        </div>
        <div className={`${mode.primaryChartClass} w-full flex-shrink-0`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={AO_AAO_BAR_DATA} margin={{ top: 18, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', fontSize: '10px', padding: '4px 8px' }} itemStyle={{color: '#e2e8f0'}}/>
              <Legend wrapperStyle={{ fontSize: '10px' }} iconSize={8} verticalAlign="top" align="right" />
              <Bar dataKey="一月计划" fill="#1d4ed8" radius={[2, 2, 0, 0]} barSize={10} />
              <Bar dataKey="一月完成" fill="#84cc16" radius={[2, 2, 0, 0]} barSize={10} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 space-y-1 leading-relaxed text-left`}>
            <p className={mode.bodyClampClass}>
              <span className="font-bold text-slate-300">核心结论：</span>
              截止 1 月 31 日，C909 项目共完成 AO/AAO <span className="text-cyan-400 font-semibold">12420 份</span>，其中 C909 事业部贡献占比最高，是指令完成的主体部门。
            </p>
            {!mode.isMini && (
            <p className={mode.bodyClampClass}>
              <span className="font-bold text-slate-300">趋势分析：</span>
              当前月度完成量相对计划仍有差距，但凯飞事业部与零件加工中心均已实现<span className="text-emerald-400">超计划完成</span>，说明局部产能具备弹性。
            </p>
            )}
        </div>
        {!mode.isMini && (
        <div className={`${mode.secondaryChartClass} w-full flex-shrink-0`}>
          <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/55">
            <table className="w-full text-center border-collapse text-[11px]">
              <thead>
                <tr>
                  <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">部门</th>
                  <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">计划</th>
                  <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">实际</th>
                  <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">AO</th>
                  <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">AAO</th>
                </tr>
              </thead>
              <tbody>
                {AO_AAO_DEPT_TABLE.slice(0, 3).map((row) => (
                  <tr key={row.dept}>
                    <td className="p-2 border border-slate-700/50 text-slate-300">{row.dept}</td>
                    <td className="p-2 border border-slate-700/50 text-slate-300">{row.plan}</td>
                    <td className="p-2 border border-slate-700/50 text-cyan-300 font-semibold">{row.actual}</td>
                    <td className="p-2 border border-slate-700/50 text-slate-300">{row.ao}</td>
                    <td className="p-2 border border-slate-700/50 text-slate-300">{row.aao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        )}
        {!mode.isMini && (
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 space-y-1 leading-relaxed text-left border-t border-slate-700/50 pt-2 mt-1`}>
            <p className="font-bold text-slate-300 flex items-center gap-2"><BarChart2 size={14} className="text-blue-400"/> 月度执行解读</p>
            <p className={`pl-6 ${mode.bodyClampClass}`}>
                截止 1 月 31 日单日最高完成量为 <span className="text-cyan-400 font-semibold">845 份</span>，全月日均完成量为 <span className="text-cyan-400 font-semibold">591 份</span>，其中 C909 事业部日均完成 534 份，负荷最重。
            </p>
        </div>
        )}
      </div>
    );
};


export const DeliverySummary = ({ displayMode = 'full' }) => {
    const mode = getSummaryModeConfig(displayMode);
    return (
      <div className={`h-full flex flex-col justify-start ${mode.containerGapClass}`}>
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/8 px-4 py-3 text-left">
            <div className="text-[11px] text-slate-400">年度总装下线</div>
            <div className="mt-1 text-3xl font-black text-cyan-400">45架</div>
            <div className="mt-1 text-xs text-slate-500">截至 2/2 应完成 4 架，当前完成 0 架</div>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/8 px-4 py-3 text-left">
            <div className="text-[11px] text-slate-400">年度达接</div>
            <div className="mt-1 text-3xl font-black text-amber-400">45架</div>
            <div className="mt-1 text-xs text-slate-500">截至 2/2 应完成 4 架，当前完成 1 架</div>
          </div>
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/8 px-4 py-3 text-left">
            <div className="text-[11px] text-slate-400">年度交付</div>
            <div className="mt-1 text-3xl font-black text-emerald-400">45架</div>
            <div className="mt-1 text-xs text-slate-500">截至 2/2 应完成 4 架，当前完成 1 架</div>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/55">
          <table className="w-full text-center border-collapse text-[11px]">
            <thead>
              <tr>
                <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">任务</th>
                <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">全年目标</th>
                <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">截至2/2应完成</th>
                <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">目前已完成</th>
              </tr>
            </thead>
            <tbody>
              {ANNUAL_EXECUTION_ROWS.map((row) => (
                <tr key={row.task} className="group">
                  <td className="p-2 border border-slate-700/50 text-slate-300 font-medium">{row.task}</td>
                  <td className="p-2 border border-slate-700/50">
                    <div className="text-cyan-300 font-bold">{row.target}</div>
                  </td>
                  <td className="p-2 border border-slate-700/50">
                    <div className="text-amber-300 font-bold">{row.shouldComplete}</div>
                  </td>
                  <td className="p-2 border border-slate-700/50">
                    <div className="text-emerald-300 font-bold">{row.done}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 space-y-1 leading-relaxed text-left`}>
            <p className={mode.bodyClampClass}>
              <span className="font-bold text-slate-300">核心结论：</span>
              当前计划执行呈现“季度节点推进已启动，但年度目标兑现偏慢”的状态，总装下线仍是整体执行链条中的最薄弱环节。
            </p>
            {!mode.isMini && (
            <p className={mode.bodyClampClass}>
              <span className="font-bold text-slate-300">执行判断：</span>
              截止 2 月 2 日，达接与交付均已实现 <span className="text-emerald-400 font-semibold">1架</span>，但总装下线仍为
              <span className="text-rose-400 font-semibold"> 0架</span>，说明前端计划推进与后端节点兑现之间仍存在明显断点。
            </p>
            )}
        </div>
        {!mode.isMini && (
        <div className={`${mode.secondaryChartClass} w-full flex-shrink-0`}>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {EXECUTION_SUMMARY_CARDS.slice(0, 3).map((item) => (
                <div key={item.label} className="rounded-xl border border-slate-700/60 bg-slate-900/45 px-3 py-2 text-left">
                  <div className="text-slate-300 font-medium">{item.label}</div>
                  <div className="mt-1 text-slate-400">计划：<span className={`${item.accent} font-semibold`}>{item.plan}架</span></div>
                  <div className="text-slate-400">实际：<span className="text-slate-200 font-semibold">{item.actual}架</span></div>
                </div>
              ))}
            </div>
        </div>
        )}
        {!mode.isMini && (
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 space-y-1 leading-relaxed text-left border-t border-slate-700/50 pt-2 mt-1`}>
            <p className="font-bold text-slate-300 flex items-center gap-2"><Smile size={14} className="text-emerald-400"/> 节点执行提示</p>
            <p className={`pl-6 ${mode.bodyClampClass}`}>
                1 月节点表中，部装开工、部装下线、待飞取证、达接、交付等多个环节均存在“计划 3 架、实际 1-2 架”的缺口，说明当前不是单一节点异常，而是全链条推进效率需要整体提升。
            </p>
        </div>
        )}
      </div>
    );
};


export const ArchiveSummary = () => (
  <div className="h-full flex flex-col items-center justify-center text-center">
    <FileArchive className="w-10 h-10 text-blue-400 mb-2" />
    <span className="text-2xl font-bold text-blue-300">108k</span>
    <span className="text-xs text-slate-400">本月归档数 (AO/AAO)</span>
  </div>
);

// --- 新增卡片组件 ---

export const LineProgressSummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  return (
    <div className="h-full flex flex-col justify-center text-center">
      <GanttChartSquare className={`${mode.isMini ? 'w-8 h-8' : 'w-10 h-10'} text-indigo-400 mx-auto mb-2`} />
      <span className={`${mode.numberClass} font-bold text-indigo-300`}>14 / 25 工位</span>
      <span className={`${mode.isMini ? 'text-[11px]' : 'text-xs'} text-slate-400`}>当前占用工位 / 总工位</span>
    </div>
  );
};

export const FinalAssemblySummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  return (
    <div className={`h-full flex flex-col justify-start ${mode.containerGapClass}`}>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-lime-500/20 bg-lime-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">213工位</div>
          <div className="mt-1 text-3xl font-black text-lime-400">1架</div>
          <div className="mt-1 text-xs text-slate-500">多彩航 · 10205架 · 剩余AOAAO 868</div>
        </div>
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">214/215工位（蓝区）</div>
          <div className="mt-1 text-3xl font-black text-blue-300">12架</div>
          <div className="mt-1 text-xs text-slate-500">天娇航 / 成都航 / 华夏航 / 东航</div>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">214/215工位（黄区）</div>
          <div className="mt-1 text-3xl font-black text-amber-300">11架</div>
          <div className="mt-1 text-xs text-slate-500">天娇航 / 华夏航 / 成都航 / 东航</div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 text-left">
        {FINAL_ASSEMBLY_GROUPS.map((group) => (
          <div key={group.title + group.headerClass} className="rounded-2xl border border-slate-700/60 bg-slate-900/45 overflow-hidden">
            <div className={`px-3 py-2 text-sm font-bold ${group.headerClass}`}>{group.title}</div>
            <div className={`grid gap-2 p-2 ${group.columns === 1 ? 'grid-cols-1' : group.columns === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {group.entries.slice(0, mode.isMini ? 1 : mode.isCompact ? 3 : 4).map((entry, index) => (
                <div key={`${entry.airline}-${index}`} className="rounded-lg border border-slate-700/60 bg-slate-950/55 overflow-hidden">
                  <div className={`px-2 py-1 text-center text-xs font-semibold ${group.cardHeaderClass}`}>{entry.airline}</div>
                  <div className="p-2 text-[11px] text-slate-300">
                    <div className="font-semibold text-slate-100">{entry.frame}</div>
                    <div className="mt-1 text-slate-400">剩余AOAAO：<span className="text-cyan-300 font-semibold">{entry.remain}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {!mode.isMini && (
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 leading-relaxed text-left`}>
          <span className="font-bold text-slate-300">核心结论：</span>
          当前总装任务主要集中在两组 214/215 工位，合计承载 <span className="text-blue-300 font-semibold">23架</span>，是当前总装站位资源最密集的区域。
        </div>
      )}
    </div>
  );
};

export const SupplierCapacitySummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  const avgCurrent = Math.round(SUPPLIER_CAPACITY_DATA.reduce((sum, item) => sum + item.current, 0) / SUPPLIER_CAPACITY_DATA.length);
  const avgStage3 = Math.round(SUPPLIER_CAPACITY_DATA.reduce((sum, item) => sum + item.stage3, 0) / SUPPLIER_CAPACITY_DATA.length);
  const gap = avgStage3 - avgCurrent;

  return (
    <div className={`h-full flex flex-col justify-start ${mode.containerGapClass}`}>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">当前平均产能</div>
          <div className="mt-1 text-3xl font-black text-cyan-400">{avgCurrent}</div>
          <div className="mt-1 text-xs text-slate-500">工作包当前产能均值</div>
        </div>
        <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">第三阶段目标均值</div>
          <div className="mt-1 text-3xl font-black text-indigo-300">{avgStage3}</div>
          <div className="mt-1 text-xs text-slate-500">产能建设最终目标</div>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">当前目标差值</div>
          <div className="mt-1 text-3xl font-black text-amber-300">{gap}</div>
          <div className="mt-1 text-xs text-slate-500">当前与阶段三目标差值</div>
        </div>
      </div>
      <div className={`${mode.primaryChartClass} w-full flex-shrink-0`}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={SUPPLIER_CAPACITY_DATA} margin={{ top: 16, right: 18, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={supplierAxisStyle} interval={0} angle={-40} textAnchor="end" height={70} />
            <YAxis axisLine={false} tickLine={false} tick={supplierAxisStyle} domain={[30, 155]} />
            <Tooltip contentStyle={supplierTooltipStyle} />
            <Legend wrapperStyle={{ fontSize: '11px' }} verticalAlign="top" />
            <Line type="monotone" dataKey="current" name="当前产能(产业大脑)" stroke="#1d74d8" strokeWidth={2.5} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="stage1" name="产能第一阶段目标" stroke="#ff5d5d" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="stage2" name="产能第二阶段目标" stroke="#98a5ff" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="stage3" name="产能第三阶段目标" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className={`${mode.bodyTextClass} text-slate-400 px-2 leading-relaxed text-left space-y-1`}>
        <p className={mode.bodyClampClass}><span className="font-bold text-slate-300">核心结论：</span>当前工作包维度产能整体处于第一阶段目标与第二阶段目标之间，与第三阶段目标仍有明显差距，说明供应链产能建设还处于持续爬坡阶段。</p>
        {!mode.isMini && <p className={mode.bodyClampClass}><span className="font-bold text-slate-300">重点关注：</span>外翼、方向舵、雷达罩等部段的当前产能与第三阶段目标差值较大，应优先纳入后续产能建设与资源倾斜清单。</p>}
      </div>
    </div>
  );
};

export const SupplierDeliverySummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  const totalDelivered = SUPPLIER_DELIVERY_DATA.reduce((sum, item) => sum + item.delivered, 0);
  const totalOffsite = SUPPLIER_DELIVERY_DATA.reduce((sum, item) => sum + item.offsite, 0);
  const totalRemote = SUPPLIER_DELIVERY_DATA.reduce((sum, item) => sum + item.remote, 0);

  return (
    <div className={`h-full flex flex-col justify-start ${mode.containerGapClass}`}>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">已交付架次</div>
          <div className="mt-1 text-3xl font-black text-cyan-400">{totalDelivered}</div>
          <div className="mt-1 text-xs text-slate-500">3月底累计交付口径</div>
        </div>
        <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">偏离生产现场</div>
          <div className="mt-1 text-3xl font-black text-indigo-300">{totalOffsite}</div>
          <div className="mt-1 text-xs text-slate-500">需重点跟踪资源回流</div>
        </div>
        <div className="rounded-2xl border border-sky-500/20 bg-sky-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">异地交付架次</div>
          <div className="mt-1 text-3xl font-black text-sky-300">{totalRemote}</div>
          <div className="mt-1 text-xs text-slate-500">异地保障占用量</div>
        </div>
      </div>
      <div className={`${mode.primaryChartClass} w-full flex-shrink-0`}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={SUPPLIER_DELIVERY_DATA} margin={{ top: 18, right: 16, left: 0, bottom: 12 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={supplierAxisStyle} interval={0} angle={-40} textAnchor="end" height={72} />
            <YAxis axisLine={false} tickLine={false} tick={supplierAxisStyle} domain={[30, 150]} />
            <Tooltip contentStyle={supplierTooltipStyle} />
            <Legend wrapperStyle={{ fontSize: '11px' }} verticalAlign="top" />
            <Bar dataKey="offsite" name="偏离生产现场" stackId="delivery" fill="#8b95f6" radius={[3, 3, 0, 0]} barSize={18} />
            <Bar dataKey="delivered" name="已交付架次" stackId="delivery" fill="#156fd0" radius={[3, 3, 0, 0]} barSize={18} />
            <Bar dataKey="remote" name="异地交付架次" stackId="delivery" fill="#8fd4f4" radius={[3, 3, 0, 0]} barSize={18} />
            <Line type="monotone" dataKey="demand" name="3月底配置需求" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className={`${mode.bodyTextClass} text-slate-400 px-2 leading-relaxed text-left space-y-1`}>
        <p className={mode.bodyClampClass}><span className="font-bold text-slate-300">核心结论：</span>当前工作包交付仍以现场交付为主，但局部部段已出现偏离生产现场与异地交付并存的现象，说明保交付压力已从单点供给转向多区域协同。</p>
        {!mode.isMini && <p className={mode.bodyClampClass}><span className="font-bold text-slate-300">重点关注：</span>外翼、后机身前段、副翼、雷达罩等部段的异地交付和配置需求波动更明显，需要持续跟踪现场资源与交付节奏匹配情况。</p>}
      </div>
    </div>
  );
};

export const SupplierCompletenessSummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  const totalDeliveryAvg = Math.round(SUPPLIER_COMPLETENESS_DATA.reduce((sum, item) => sum + item.total, 0) / SUPPLIER_COMPLETENESS_DATA.length);
  const demandAvg = Math.round(SUPPLIER_COMPLETENESS_DATA.reduce((sum, item) => sum + item.demand, 0) / SUPPLIER_COMPLETENESS_DATA.length);
  return (
    <div className={`h-full flex flex-col justify-start ${mode.containerGapClass}`}>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">总交付均值</div>
          <div className="mt-1 text-3xl font-black text-cyan-400">{totalDeliveryAvg}</div>
          <div className="mt-1 text-xs text-slate-500">一季度部段口径</div>
        </div>
        <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">季度需求均值</div>
          <div className="mt-1 text-3xl font-black text-indigo-300">{demandAvg}</div>
          <div className="mt-1 text-xs text-slate-500">一季度需求线</div>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">平均缺口</div>
          <div className="mt-1 text-3xl font-black text-amber-300">{Math.max(0, demandAvg - totalDeliveryAvg)}</div>
          <div className="mt-1 text-xs text-slate-500">总交付与需求差值</div>
        </div>
      </div>
      <div className={`${mode.primaryChartClass} w-full flex-shrink-0`}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={SUPPLIER_COMPLETENESS_DATA} margin={{ top: 18, right: 16, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={supplierAxisStyle} interval={0} />
            <YAxis axisLine={false} tickLine={false} tick={supplierAxisStyle} domain={[30, 150]} />
            <Tooltip contentStyle={supplierTooltipStyle} />
            <Legend wrapperStyle={{ fontSize: '11px' }} verticalAlign="top" />
            <Bar dataKey="xifei" name="西飞" stackId="sup" fill="#156fd0" barSize={26} radius={[3, 3, 0, 0]} />
            <Bar dataKey="changfei" name="昌飞" stackId="sup" fill="#8fd4f4" barSize={26} radius={[3, 3, 0, 0]} />
            <Bar dataKey="haiying" name="海鹰" stackId="sup" fill="#8b95f6" barSize={26} radius={[3, 3, 0, 0]} />
            <Bar dataKey="fass" name="FASS" stackId="sup" fill="#16a5e8" barSize={26} radius={[3, 3, 0, 0]} />
            <Line type="monotone" dataKey="total" name="总交付" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="demand" name="一季度要求" stroke="#4f46e5" strokeWidth={2.5} dot={{ r: 4 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className={`${mode.bodyTextClass} text-slate-400 px-2 leading-relaxed text-left space-y-1`}>
        <p className={mode.bodyClampClass}><span className="font-bold text-slate-300">核心结论：</span>部段工位器齐套性当前呈现明显的供应商结构差异，西飞承担主供，昌飞、海鹰与 FASS 在局部部段形成补位。</p>
        {!mode.isMini && <p className={mode.bodyClampClass}><span className="font-bold text-slate-300">重点关注：</span>襟翼、副翼和小翼的总交付与季度需求之间存在更明显缺口，后续应继续跟踪供应商侧的分工与齐套节拍。</p>}
      </div>
    </div>
  );
};

export const SupplierRetentionEfficiencySummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  const totalRetained = SUPPLIER_RETENTION_DATA.reduce((sum, item) => sum + item.c909 + item.c919, 0);
  const totalTroubleshot = SUPPLIER_TROUBLESHOOT_DATA.reduce((sum, item) => sum + item.value, 0);
  const avgCycle = (SUPPLIER_REPAIR_CYCLE_DATA.reduce((sum, item) => sum + item.jan, 0) / SUPPLIER_REPAIR_CYCLE_DATA.length).toFixed(1);

  return (
    <div className={`h-full flex flex-col justify-start ${mode.containerGapClass}`}>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">撤保留总量</div>
          <div className="mt-1 text-3xl font-black text-cyan-400">{totalRetained}</div>
          <div className="mt-1 text-xs text-slate-500">2025年供应商现场口径</div>
        </div>
        <div className="rounded-2xl border border-sky-500/20 bg-sky-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">排故总量</div>
          <div className="mt-1 text-3xl font-black text-sky-300">{totalTroubleshot}</div>
          <div className="mt-1 text-xs text-slate-500">年度排故问题关闭量</div>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">近3月平均周期</div>
          <div className="mt-1 text-3xl font-black text-amber-300">{avgCycle}天</div>
          <div className="mt-1 text-xs text-slate-500">2026年1月排故周期均值</div>
        </div>
      </div>
      <div className={`${mode.primaryChartClass} w-full flex-shrink-0`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={SUPPLIER_RETENTION_DATA} layout="vertical" margin={{ top: 10, right: 18, left: 12, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
            <XAxis type="number" axisLine={false} tickLine={false} tick={supplierAxisStyle} />
            <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={supplierAxisStyle} width={48} />
            <Tooltip contentStyle={supplierTooltipStyle} />
            <Legend wrapperStyle={{ fontSize: '11px' }} verticalAlign="top" />
            <Bar dataKey="c909" name="C909" fill="#156fd0" radius={[0, 6, 6, 0]} barSize={10} />
            <Bar dataKey="c919" name="C919" fill="#b794f4" radius={[0, 6, 6, 0]} barSize={10} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className={`${mode.bodyTextClass} text-slate-400 px-2 leading-relaxed text-left space-y-1`}>
        <p className={mode.bodyClampClass}><span className="font-bold text-slate-300">核心结论：</span>供应商现场保留与排故工作量主要集中在西飞、沈飞、哈飞和洪都，说明主结构件和关键系统类供应商仍是当前现场保障投入的重点来源。</p>
        {!mode.isMini && <p className={mode.bodyClampClass}><span className="font-bold text-slate-300">执行判断：</span>近3个月排故周期已稳定压降至 <span className="text-cyan-400 font-semibold">2.5天</span> 左右，但沈飞民机、洪都公司等单位的周期压力仍需要继续压降。</p>}
      </div>
    </div>
  );
};

export const SupplierQualityOverviewSummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  return (
    <div className={`h-full flex flex-col justify-start ${mode.containerGapClass}`}>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">C909 单机FRR</div>
          <div className="mt-1 text-3xl font-black text-cyan-400">159.65</div>
          <div className="mt-1 text-xs text-slate-500">较2024年基本持平</div>
        </div>
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">C919 单机FRR</div>
          <div className="mt-1 text-3xl font-black text-rose-300">442</div>
          <div className="mt-1 text-xs text-slate-500">较2024年下降 14.75%</div>
        </div>
        <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">C919 机体供应商FRR</div>
          <div className="mt-1 text-3xl font-black text-indigo-300">168.13</div>
          <div className="mt-1 text-xs text-slate-500">供应商侧质量压力更高</div>
        </div>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-3">
        {SUPPLIER_QUALITY_GROUPS.map((group) => (
          <div key={group.title} className="rounded-2xl border border-slate-700/60 bg-slate-900/45 p-3">
            <div className="mb-3 rounded-xl border border-slate-700/50 bg-slate-800/55 px-4 py-2 text-lg font-black text-blue-200">{group.title}</div>
            <div className="grid gap-3">
              {group.cards.map((card) => (
                <div key={card.label} className="rounded-xl border border-slate-700/50 bg-slate-950/45 px-4 py-3">
                  <div className="text-sm text-slate-300">{card.label}</div>
                  <div className="mt-2 text-4xl font-black text-slate-100">{card.value}</div>
                  <div className="mt-2 text-sm text-slate-400">{card.compareText} <span className={card.tone === 'up' ? 'text-rose-400 font-semibold' : card.tone === 'down' ? 'text-lime-400 font-semibold' : 'text-cyan-400 font-semibold'}>{card.delta}</span></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {!mode.isMini && (
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 leading-relaxed text-left`}>
          <span className="font-bold text-slate-300">核心结论：</span>
          从两型机对比看，<span className="text-rose-400 font-semibold">C919</span> 在单机故障偏离、客户让步接收、机体供应商单机故障偏离三个口径下均显著高于 C909，说明当前供应商质量压力主要集中在 C919。
        </div>
      )}
    </div>
  );
};

export const SupplierFrrAchievementSummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  return (
    <div className={`h-full flex flex-col justify-start ${mode.containerGapClass}`}>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">C909 未达标家数</div>
          <div className="mt-1 text-3xl font-black text-rose-300">3家</div>
          <div className="mt-1 text-xs text-slate-500">2025 单机均值口径</div>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">C919 未达标家数</div>
          <div className="mt-1 text-3xl font-black text-amber-300">1家</div>
          <div className="mt-1 text-xs text-slate-500">2025 偶/奇数架口径</div>
        </div>
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">最大偏差值</div>
          <div className="mt-1 text-3xl font-black text-cyan-400">4.25</div>
          <div className="mt-1 text-xs text-slate-500">江西昌航偶数架偏差</div>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/55">
        <table className="w-full text-center border-collapse text-[11px]">
          <thead>
            <tr>
              <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">供应商名称</th>
              <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">2025目标值</th>
              <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">2025实现值</th>
            </tr>
          </thead>
          <tbody>
            {SUPPLIER_FRR_C909_ROWS.map((row) => (
              <tr key={row.supplier}>
                <td className="p-2 border border-slate-700/50 text-slate-300">{row.supplier}</td>
                <td className="p-2 border border-slate-700/50 text-slate-300">{row.target}</td>
                <td className={`p-2 border border-slate-700/50 font-semibold ${row.highlight ? 'text-rose-400' : 'text-slate-100'}`}>{row.actual}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!mode.isMini && (
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 leading-relaxed text-left`}>
          <span className="font-bold text-slate-300">核心结论：</span>
          C909 项目目前有 <span className="text-rose-400 font-semibold">3家</span> 供应商 FRR 未达标，C919 项目有 <span className="text-amber-300 font-semibold">1家</span> 未达标，FRR 压降重点已基本锁定。
        </div>
      )}
    </div>
  );
};

export const SupplierCrReportSummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  const c909Total = SUPPLIER_CR_C909_ROWS.reduce((sum, item) => sum + Number(item.actual), 0);
  const c919Total = SUPPLIER_CR_C919_ROWS.reduce((sum, item) => sum + Number(item.actual), 0);

  return (
    <div className={`h-full flex flex-col justify-start ${mode.containerGapClass}`}>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">C909 CR总量</div>
          <div className="mt-1 text-3xl font-black text-cyan-400">{c909Total}</div>
          <div className="mt-1 text-xs text-slate-500">机体结构供应商口径</div>
        </div>
        <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">C919 CR总量</div>
          <div className="mt-1 text-3xl font-black text-indigo-300">{c919Total}</div>
          <div className="mt-1 text-xs text-slate-500">机体结构供应商口径</div>
        </div>
        <div className="rounded-2xl border border-rose-500/20 bg-rose-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">共同高发供应商</div>
          <div className="mt-1 text-3xl font-black text-rose-300">西飞</div>
          <div className="mt-1 text-xs text-slate-500">两型机口径均为高发</div>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/55">
        <table className="w-full text-center border-collapse text-[11px]">
          <thead>
            <tr>
              <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">供应商名称</th>
              <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">C909 2025年实现值</th>
              <th className="p-2 border border-blue-500/20 bg-blue-600/15 text-blue-100 font-medium">C919 2025年实现值</th>
            </tr>
          </thead>
          <tbody>
            {SUPPLIER_CR_C919_ROWS.slice(0, 5).map((row, index) => (
              <tr key={`${row.supplier}-${index}`}>
                <td className="p-2 border border-slate-700/50 text-slate-300">{row.supplier}</td>
                <td className="p-2 border border-slate-700/50 text-slate-100">{SUPPLIER_CR_C909_ROWS.find((item) => item.supplier === row.supplier)?.actual || '—'}</td>
                <td className={`p-2 border border-slate-700/50 font-semibold ${row.highlight ? 'text-rose-400' : 'text-slate-100'}`}>{row.actual}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!mode.isMini && (
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 leading-relaxed text-left`}>
          <span className="font-bold text-slate-300">核心结论：</span>
          当前 CR 高发供应商主要集中在 <span className="text-rose-400 font-semibold">中航西飞</span>、沈飞民机、成飞民机等结构件主供单位，说明让步接收压力仍然集中在关键结构供应链。
        </div>
      )}
    </div>
  );
};

export const SupplierQualityPerformanceSummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  return (
    <div className={`h-full flex flex-col justify-start ${mode.containerGapClass}`}>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">C909 最高绩效值</div>
          <div className="mt-1 text-3xl font-black text-cyan-400">59</div>
          <div className="mt-1 text-xs text-slate-500">西飞</div>
        </div>
        <div className="rounded-2xl border border-sky-500/20 bg-sky-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">C919 最高绩效值</div>
          <div className="mt-1 text-3xl font-black text-sky-300">59</div>
          <div className="mt-1 text-xs text-slate-500">西飞</div>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">质量警示条数</div>
          <div className="mt-1 text-3xl font-black text-amber-300">{SUPPLIER_QUALITY_ALERT_ROWS.length}</div>
          <div className="mt-1 text-xs text-slate-500">当前警示供应商</div>
        </div>
      </div>
      <div className={`${mode.primaryChartClass} w-full flex-shrink-0`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={SUPPLIER_QUALITY_C909_DATA} margin={{ top: 10, right: 16, left: 0, bottom: 12 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={supplierAxisStyle} interval={0} />
            <YAxis axisLine={false} tickLine={false} tick={supplierAxisStyle} domain={[0, 100]} />
            <Tooltip contentStyle={supplierTooltipStyle} />
            <Bar dataKey="value" name="C909-IB类质量绩效" fill="#156fd0" radius={[4, 4, 0, 0]} barSize={22} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      {!mode.isMini && (
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 leading-relaxed text-left`}>
          <span className="font-bold text-slate-300">核心结论：</span>
          西飞、成飞民机在 C909 与 C919 两个口径下质量绩效值均相对更高，同时江西昌河、中航沈飞、西安飞机已进入质量警示清单，后续需持续跟踪其月度绩效波动。
        </div>
      )}
    </div>
  );
};

export const SupplierCorrectiveActionSummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  return (
    <div className={`h-full flex flex-col justify-start ${mode.containerGapClass}`}>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">SCAN总量</div>
          <div className="mt-1 text-3xl font-black text-cyan-400">610</div>
          <div className="mt-1 text-xs text-slate-500">C909 238 / C919 372</div>
        </div>
        <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">答复接受率均值</div>
          <div className="mt-1 text-3xl font-black text-indigo-300">85.68%</div>
          <div className="mt-1 text-xs text-slate-500">近一年口径</div>
        </div>
        <div className="rounded-2xl border border-amber-500/20 bg-amber-500/8 px-4 py-3 text-left">
          <div className="text-[11px] text-slate-400">开口SCAN</div>
          <div className="mt-1 text-3xl font-black text-amber-300">37</div>
          <div className="mt-1 text-xs text-slate-500">超一月未关闭 5 份</div>
        </div>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-4">
        <SupplierDonutBlock title="C909" total="238" data={SUPPLIER_SCAN_REGION_C909} />
        <SupplierDonutBlock title="C919" total="372" data={SUPPLIER_SCAN_REGION_C919} />
      </div>
      {!mode.isMini && (
        <div className={`${mode.bodyTextClass} text-slate-400 px-2 leading-relaxed text-left`}>
          <span className="font-bold text-slate-300">核心结论：</span>
          当前纠正措施压力主要集中在 <span className="text-indigo-300 font-semibold">C919</span>，其 SCAN 总量明显高于 C909；同时仍有 37 份开口 SCAN 未关闭，其中 5 份已超过一月，说明问题闭环节奏仍需加强。
        </div>
      )}
    </div>
  );
};

export const SupplierCrReportCard = () => (
  <div className="space-y-4">
    <div className="rounded-2xl border border-slate-700/60 bg-slate-900/45 px-5 py-4 text-xl font-bold text-blue-200">
      供应商客户让步接收报告
    </div>
    <div className={CARD_BG}>
      <table className="w-full text-center border-collapse whitespace-nowrap">
        <thead>
          <tr>
            <th className={TH}>供应商名称</th>
            <th className={TH}>C909 2025实现值</th>
            <th className={TH}>C919 2025实现值</th>
          </tr>
        </thead>
        <tbody>
          {SUPPLIER_CR_C919_ROWS.map((row, index) => {
            const c909Row = SUPPLIER_CR_C909_ROWS.find((item) => item.supplier === row.supplier);
            return (
              <tr key={`${row.supplier}-${index}`} className="group">
                <td className={TD}>{row.supplier}</td>
                <td className={`${TD} ${c909Row?.highlight ? 'text-amber-300 font-semibold' : ''}`}>{c909Row?.actual || '—'}</td>
                <td className={`${TD} ${row.highlight ? 'text-rose-400 font-semibold' : 'text-cyan-300 font-semibold'}`}>{row.actual}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

export const SupplierQualityPerformanceCard = () => (
  <div className="space-y-4">
    <div className="rounded-2xl border border-slate-700/60 bg-slate-900/45 px-5 py-4 text-xl font-bold text-blue-200">
      供应商质量绩效表现
    </div>
    <div className={CARD_BG}>
      <div className="px-4 py-3 text-lg text-slate-100">
        <span className="mr-2 inline-block h-6 w-1 rounded-full bg-blue-500 align-middle"></span>
        C909 供应商 IB 类质量绩效
      </div>
      <div className="h-[24rem] px-4 pb-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={SUPPLIER_QUALITY_C909_DATA} margin={{ top: 16, right: 20, left: 0, bottom: 30 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={supplierAxisStyle} interval={0} angle={-25} textAnchor="end" height={72} />
            <YAxis axisLine={false} tickLine={false} tick={supplierAxisStyle} domain={[0, 100]} />
            <Tooltip contentStyle={supplierTooltipStyle} />
            <Bar dataKey="value" name="C909-IB类质量绩效" fill="#156fd0" radius={[4, 4, 0, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
    <div className={CARD_BG}>
      <div className="px-4 py-3 text-lg text-slate-100">
        <span className="mr-2 inline-block h-6 w-1 rounded-full bg-cyan-500 align-middle"></span>
        C919 供应商 IB 类质量绩效
      </div>
      <div className="h-[24rem] px-4 pb-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={SUPPLIER_QUALITY_C919_DATA} margin={{ top: 16, right: 20, left: 0, bottom: 30 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={supplierAxisStyle} interval={0} angle={-25} textAnchor="end" height={72} />
            <YAxis axisLine={false} tickLine={false} tick={supplierAxisStyle} domain={[0, 100]} />
            <Tooltip contentStyle={supplierTooltipStyle} />
            <Bar dataKey="value" name="C919-IB类质量绩效" fill="#38bdf8" radius={[4, 4, 0, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
    <div className={CARD_BG}>
      <table className="w-full text-center border-collapse whitespace-nowrap">
        <thead>
          <tr>
            <th className={TH}>质量警示供应商</th>
            <th className={TH}>项目</th>
            <th className={TH}>质量绩效值</th>
          </tr>
        </thead>
        <tbody>
          {SUPPLIER_QUALITY_ALERT_ROWS.map((row, index) => (
            <tr key={`${row.supplier}-${row.model}-${index}`} className="group">
              <td className={TD}>{row.supplier}</td>
              <td className={TD}>{row.model}</td>
              <td className={`${TD} text-amber-300 font-semibold`}>{row.month}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const SupplierCorrectiveActionCard = () => (
  <div className="space-y-4">
    <div className="rounded-2xl border border-slate-700/60 bg-slate-900/45 px-5 py-4 text-xl font-bold text-blue-200">
      供应商纠正措施闭环情况
    </div>
    <div className="grid grid-cols-2 gap-4">
      <div className={CARD_BG}>
        <div className="px-4 py-3 text-lg text-slate-100">C909 SCAN 区域分布</div>
        <div className="p-4">
          <SupplierDonutBlock title="C909" total="238" data={SUPPLIER_SCAN_REGION_C909} />
        </div>
      </div>
      <div className={CARD_BG}>
        <div className="px-4 py-3 text-lg text-slate-100">C919 SCAN 区域分布</div>
        <div className="p-4">
          <SupplierDonutBlock title="C919" total="372" data={SUPPLIER_SCAN_REGION_C919} />
        </div>
      </div>
    </div>
    <div className={CARD_BG}>
      <div className="grid grid-cols-3 gap-4 p-4 text-center">
        <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4">
          <div className="text-sm text-slate-400">SCAN总量</div>
          <div className="mt-2 text-4xl font-black text-cyan-400">610</div>
        </div>
        <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4">
          <div className="text-sm text-slate-400">答复接受率均值</div>
          <div className="mt-2 text-4xl font-black text-indigo-300">85.68%</div>
        </div>
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
          <div className="text-sm text-slate-400">开口SCAN</div>
          <div className="mt-2 text-4xl font-black text-amber-300">37</div>
        </div>
      </div>
    </div>
  </div>
);

export const SupplierCrReportLLMSummary = () => (
  <LLMSummaryContainer>
    <SummaryTextBlock title="📌 客户让步接收核心结论">
      当前客户让步接收压力主要集中在结构件主供应商，尤其是中航西飞在 C909 和 C919 两个口径下都处于高位，说明该类问题并非单机型偶发，而是跨项目持续暴露。
    </SummaryTextBlock>
    <SummaryTextBlock title="💡 风险判断">
      若让步接收长期集中在主结构供应链，将直接放大后续总装、交付和客户满意度风险。当前需要优先盯防高频供应商的重复性问题，而不是只看总体数量。
    </SummaryTextBlock>
    <SummaryTextBlock title="🚀 管理建议">
      建议按“供应商 + 典型问题类型 + 月度变化趋势”建立 CR 跟踪台账，对连续高发单位开展专项整改复盘。
    </SummaryTextBlock>
  </LLMSummaryContainer>
);

export const SupplierQualityPerformanceLLMSummary = () => (
  <LLMSummaryContainer>
    <SummaryTextBlock title="📊 质量绩效核心结论">
      西飞、成飞民机等供应商在两型机口径下绩效值都处于高位，说明当前质量表现存在明显的头部集中效应，关键主供单位仍是质量治理的重点对象。
    </SummaryTextBlock>
    <SummaryTextBlock title="💡 风险判断">
      江西昌河、中航沈飞、西安飞机已进入警示清单，这意味着局部质量波动已经进入需要持续跟踪和干预的阶段，不能只按月做静态观察。
    </SummaryTextBlock>
    <SummaryTextBlock title="🚀 管理建议">
      建议把绩效值、警示状态和问题闭环效率联动分析，识别“绩效高且闭环慢”的重点供应商，优先安排专项督办。
    </SummaryTextBlock>
  </LLMSummaryContainer>
);

export const SupplierCorrectiveActionLLMSummary = () => (
  <LLMSummaryContainer>
    <SummaryTextBlock title="🛠 纠正措施闭环核心结论">
      当前纠正措施压力明显向 C919 倾斜，SCAN 总量高于 C909，说明新型号或复杂供应链场景下的问题闭环负荷更重。
    </SummaryTextBlock>
    <SummaryTextBlock title="💡 风险判断">
      仍有 37 份开口 SCAN 未关闭，其中 5 份已超过一月，说明闭环时效已出现拖尾风险。如果持续累积，会直接影响重复问题压降效果。
    </SummaryTextBlock>
    <SummaryTextBlock title="🚀 管理建议">
      建议按“开口时长、问题区域、供应商归属”三维度建立超期预警，优先压降超一月未关闭事项。
    </SummaryTextBlock>
  </LLMSummaryContainer>
);

export const StepAssemblySummary = ({ displayMode = 'full' }) => {
  const mode = getSummaryModeConfig(displayMode);
  return (
    <div className="h-full flex flex-col justify-center text-center">
      <Workflow className={`${mode.isMini ? 'w-8 h-8' : 'w-10 h-10'} text-teal-400 mx-auto mb-2`} />
      <span className={`${mode.numberClass} font-bold text-teal-300`}>88%</span>
      <span className={`${mode.isMini ? 'text-[11px]' : 'text-xs'} text-slate-400`}>步装工序齐套率</span>
    </div>
  );
};


// --- 详细视图 (Detail Views) ---

export const SupplierCapacityCard = () => (
  <div className="space-y-4">
    <SupplierChartFrame title="当前产能(工作包维度)">
      <div className="h-[34rem] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={SUPPLIER_CAPACITY_DATA} margin={{ top: 18, right: 16, left: 0, bottom: 24 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} interval={0} angle={-40} textAnchor="end" height={88} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} domain={[0, 150]} />
            <Tooltip contentStyle={supplierTooltipStyle} />
            <Legend wrapperStyle={{ fontSize: '13px' }} verticalAlign="top" />
            <Line type="monotone" dataKey="current" name="当前产能(产业大脑)" stroke="#1d74d8" strokeWidth={3} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="stage1" name="产能第一阶段目标" stroke="#ff5d5d" strokeWidth={2.5} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="stage2" name="产能第二阶段目标" stroke="#98a5ff" strokeWidth={2.5} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="stage3" name="产能第三阶段目标" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </SupplierChartFrame>
  </div>
);

export const SupplierDeliveryCard = () => (
  <div className="space-y-4">
    <SupplierChartFrame title="2026年度工作包交付情况" rightNode={<SupplierSectionTabs items={['3月底', '6月底', '9月底', '当年底']} active="3月底" />}>
      <div className="h-[34rem] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={SUPPLIER_DELIVERY_DATA} margin={{ top: 18, right: 16, left: 0, bottom: 24 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} interval={0} angle={-40} textAnchor="end" height={88} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} domain={[0, 150]} />
            <Tooltip contentStyle={supplierTooltipStyle} />
            <Legend wrapperStyle={{ fontSize: '13px' }} verticalAlign="top" />
            <Bar dataKey="offsite" name="偏离生产现场" stackId="delivery" fill="#8b95f6" radius={[4, 4, 0, 0]} barSize={24} />
            <Bar dataKey="delivered" name="已交付架次" stackId="delivery" fill="#156fd0" radius={[4, 4, 0, 0]} barSize={24} />
            <Bar dataKey="remote" name="异地交付架次" stackId="delivery" fill="#8fd4f4" radius={[4, 4, 0, 0]} barSize={24} />
            <Line type="monotone" dataKey="demand" name="3月底配置需求" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </SupplierChartFrame>
  </div>
);

export const SupplierCompletenessCard = () => (
  <div className="space-y-4">
    <SupplierChartFrame title="部段工位齐套性分析" rightNode={<SupplierSectionTabs items={['一季度', '二季度', '三季度', '四季度', '全年']} active="一季度" />}>
      <div className="h-[34rem] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={SUPPLIER_COMPLETENESS_DATA} margin={{ top: 18, right: 16, left: 0, bottom: 24 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} interval={0} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} domain={[0, 150]} />
            <Tooltip contentStyle={supplierTooltipStyle} />
            <Legend wrapperStyle={{ fontSize: '13px' }} verticalAlign="top" />
            <Bar dataKey="xifei" name="西飞" stackId="sup" fill="#156fd0" barSize={32} radius={[4, 4, 0, 0]} />
            <Bar dataKey="changfei" name="昌飞" stackId="sup" fill="#8fd4f4" barSize={32} radius={[4, 4, 0, 0]} />
            <Bar dataKey="haiying" name="海鹰" stackId="sup" fill="#8b95f6" barSize={32} radius={[4, 4, 0, 0]} />
            <Bar dataKey="fass" name="FASS" stackId="sup" fill="#16a5e8" barSize={32} radius={[4, 4, 0, 0]} />
            <Line type="monotone" dataKey="total" name="总交付" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="demand" name="一季度要求" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </SupplierChartFrame>
  </div>
);

export const SupplierRetentionEfficiencyCard = () => (
  <div className="space-y-4">
    <div className="grid grid-cols-2 gap-4">
      <SupplierChartFrame title="2025年撤保留">
        <div className="h-[22rem] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SUPPLIER_RETENTION_DATA} layout="vertical" margin={{ top: 8, right: 18, left: 8, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#cbd5e1' }} width={56} />
              <Tooltip contentStyle={supplierTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px' }} verticalAlign="top" />
              <Bar dataKey="c909" name="C909" fill="#156fd0" radius={[0, 6, 6, 0]} barSize={14} />
              <Bar dataKey="c919" name="C919" fill="#b794f4" radius={[0, 6, 6, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </SupplierChartFrame>
      <SupplierChartFrame title="2025年排故">
        <div className="h-[22rem] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SUPPLIER_TROUBLESHOOT_DATA} layout="vertical" margin={{ top: 8, right: 18, left: 8, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} domain={[0, 100]} />
              <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#cbd5e1' }} width={56} />
              <Tooltip contentStyle={supplierTooltipStyle} />
              <Bar dataKey="value" name="排故量" fill="#23a5e8" radius={[0, 6, 6, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </SupplierChartFrame>
    </div>
    <SupplierChartFrame title="近3个月供应商排故周期(天)">
      <div className="h-[28rem] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={SUPPLIER_REPAIR_CYCLE_DATA} margin={{ top: 18, right: 16, left: 0, bottom: 24 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} interval={0} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} domain={[0, 10]} />
            <Tooltip contentStyle={supplierTooltipStyle} />
            <Legend wrapperStyle={{ fontSize: '12px' }} verticalAlign="top" />
            <Bar dataKey="nov" name="2025年11月" fill="#156fd0" barSize={14} radius={[3, 3, 0, 0]} />
            <Bar dataKey="dec" name="2025年12月" fill="#8b95f6" barSize={14} radius={[3, 3, 0, 0]} />
            <Bar dataKey="jan" name="2026年1月" fill="#22b8ff" barSize={14} radius={[3, 3, 0, 0]} />
            <Line type="monotone" dataKey="cycle" name="施工周期" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 rounded-2xl border border-slate-700/60 bg-slate-950/45 px-5 py-4 text-sm leading-8 text-slate-300">
        <div><span className="text-cyan-400">●</span> 资源保障：加大撤保留人力及物料投入，严格落实撤保留计划，降低外观类故障，排故效率提升至 6 天以内；</div>
        <div><span className="text-cyan-400">●</span> 现场管控：严格执行生产现场安全管理及 6S 标准，人员资质完备、工具清单完整，入厂及工具核验统一“钉钉”平台打卡；</div>
        <div><span className="text-cyan-400">●</span> 培训承诺：入厂首日开展案例警示教育，同步签署安全承诺书；</div>
        <div><span className="text-cyan-400">●</span> 责任机制：要求各驻厂供应商主动报告异常，强化责任意识，严重问题启动约谈机制。</div>
      </div>
    </SupplierChartFrame>
  </div>
);

export const SupplierQualityOverviewCard = () => (
  <div className="space-y-5">
    {SUPPLIER_QUALITY_GROUPS.map((group) => (
      <div key={group.title} className="space-y-3">
        <div className="rounded-2xl border border-slate-700/60 bg-slate-900/45 px-4 py-3 text-2xl font-black text-blue-200">
          {group.title}
        </div>
        <div className="grid grid-cols-3 gap-4">
          {group.cards.map((card) => (
            <SupplierMetricCard
              key={`${group.title}-${card.label}`}
              label={card.label}
              value={card.value}
              compareText={card.compareText}
              delta={card.delta}
              tone={card.tone}
            />
          ))}
        </div>
      </div>
    ))}
  </div>
);

export const SupplierFrrAchievementCard = () => (
  <div className="space-y-4">
    <div className="rounded-2xl border border-slate-700/60 bg-slate-900/45 px-5 py-4 text-xl font-bold text-blue-200">
      供应商FRR指标实现情况
    </div>
    <div className={CARD_BG}>
      <div className="px-4 py-3 text-lg text-slate-100">
        <span className="mr-2 inline-block h-6 w-1 rounded-full bg-blue-500 align-middle"></span>
        C909 项目 5 家机体结构供应商，2025 年单机 FRR 指标 <span className="text-rose-400">3家</span> 未达标。（单机均值）
      </div>
      <table className="w-full text-center border-collapse whitespace-nowrap">
        <thead>
          <tr>
            <th className={TH}>供应商名称</th>
            <th className={TH}>2025 目标值</th>
            <th className={TH}>2025 实现值</th>
          </tr>
        </thead>
        <tbody>
          {SUPPLIER_FRR_C909_ROWS.map((row) => (
            <tr key={row.supplier}>
              <td className={TD}>{row.supplier}</td>
              <td className={TD}>{row.target}</td>
              <td className={`${TD} ${row.highlight ? 'text-rose-400 font-bold' : 'text-slate-100 font-semibold'}`}>{row.actual}</td>
            </tr>
          ))}
          <tr>
            <td className="p-4 border border-blue-500/30 bg-blue-500/20 text-left text-xl font-bold text-slate-100" colSpan={3}>
              2025 年西飞单机FRR实现值较目标值降低 <span className="text-lime-400">60%</span>。
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div className={CARD_BG}>
      <div className="px-4 py-3 text-lg text-slate-100">
        <span className="mr-2 inline-block h-6 w-1 rounded-full bg-blue-500 align-middle"></span>
        C919 项目 10 家机体结构供应商，2025 年单机 FRR 指标 <span className="text-rose-400">1家</span> 未达标。（单机均值）
      </div>
      <table className="w-full text-center border-collapse whitespace-nowrap">
        <thead>
          <tr>
            <th className={TH}>供应商名称</th>
            <th className={TH}>2025 偶数架目标值</th>
            <th className={TH}>偶数架实现值</th>
            <th className={TH}>2025 奇数架目标值</th>
            <th className={TH}>奇数架次实现值</th>
          </tr>
        </thead>
        <tbody>
          {SUPPLIER_FRR_C919_ROWS.map((row) => (
            <tr key={row.supplier}>
              <td className={TD}>{row.supplier}</td>
              <td className={TD}>{row.evenTarget}</td>
              <td className={`${TD} ${row.evenHighlight ? 'text-rose-400 font-bold' : 'text-slate-100 font-semibold'}`}>{row.evenActual}</td>
              <td className={TD}>{row.oddTarget}</td>
              <td className={`${TD} ${row.oddHighlight ? 'text-rose-400 font-bold' : 'text-slate-100 font-semibold'}`}>{row.oddActual}</td>
            </tr>
          ))}
          <tr>
            <td className="p-4 border border-blue-500/30 bg-blue-500/20 text-left text-xl font-bold text-slate-100" colSpan={5}>
              2025 年航天海鹰单机 FRR 实现值较目标值降低 <span className="text-lime-400">60%</span>。洪都、西飞、沈飞单机 FRR 实现较目标值降低 <span className="text-lime-400">30%</span>。
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export const AnnualGoalCard = () => (
  <div className={CARD_BG}>
    <table className="w-full text-center border-collapse whitespace-nowrap">
      <thead>
        <tr>
          <th className={TH}>月度</th>
          <th className={TH}>季度</th>
          <th className={TH}>投产架份<br/><span className="text-[11px] font-normal">(213工位开工)</span></th>
          <th className={TH}>小计</th>
          <th className={TH}>总装下线<br/><span className="text-[11px] font-normal">(移交110工位)</span></th>
          <th className={TH}>小计</th>
          <th className={TH}>达接</th>
          <th className={TH}>小计</th>
        </tr>
      </thead>
      <tbody>
        {C919_PLAN_ROWS.map((row, index) => (
          <tr key={row.month} className="group">
            <td className={TD}>{row.month}</td>
            {row.quarter ? <td className={TD} rowSpan={3}>{row.quarter}</td> : null}
            <td className={TD}>{row.launch}</td>
            {row.launchQuarter ? <td className={`${TD} bg-slate-800/40 font-bold text-blue-300`} rowSpan={3}>{row.launchQuarter}</td> : null}
            <td className={TD}>{row.downline}</td>
            {row.downlineQuarter ? <td className={`${TD} bg-slate-800/40 font-bold text-blue-300`} rowSpan={3}>{row.downlineQuarter}</td> : null}
            <td className={TD}>{row.deliveryReady}</td>
            {row.deliveryQuarter ? <td className={`${TD} bg-slate-800/40 font-bold text-blue-300`} rowSpan={3}>{row.deliveryQuarter}</td> : null}
          </tr>
        ))}
        <tr className="group">
          <td className={`${TD} bg-blue-900/20 font-bold text-left pl-6`} colSpan={2}>年度计划</td>
          <td className={`${TD} bg-blue-900/20`} colSpan={2}>
            <span className="text-cyan-400 font-bold text-2xl">54</span>
            <span className="ml-1 text-slate-300 font-semibold">架</span>
            <div className="mt-1 text-[11px] text-slate-400">(10179,10182,10188,10190,10193-10197,10199-10234)</div>
          </td>
          <td className={`${TD} bg-blue-900/20`} colSpan={2}>
            <span className="text-cyan-400 font-bold text-2xl">50</span>
            <span className="ml-1 text-slate-300 font-semibold">架</span>
            <div className="mt-1 text-[11px] text-slate-400">(10179,10182,10188,10190,10193-10197,10199-10234)</div>
          </td>
          <td className={`${TD} bg-blue-900/20`} colSpan={2}>
            <span className="text-cyan-400 font-bold text-2xl">50</span>
            <span className="ml-1 text-slate-300 font-semibold">架</span>
            <div className="mt-1 text-[11px] text-slate-400">(10179,10182,10188,10190,10193-10197,10199-10234)</div>
          </td>
        </tr>
      </tbody>
    </table>
    <div className="bg-slate-800/30 p-4 text-[12px] text-slate-300 leading-relaxed border-t border-slate-700/50 space-y-2">
      {C919_PLAN_FOOTNOTES.map((item) => (
        <div key={item} className="flex gap-2">
          <span className="text-blue-400">●</span>
          <span>{item}</span>
        </div>
      ))}
    </div>
  </div>
);

export const ProductionCard = () => { // This is now the Detail View
  return (
    <div className="space-y-4">
      <div className={CARD_BG}>
        <div className="border-b border-slate-700/50 bg-blue-600/20 px-4 py-3 text-center text-lg font-semibold text-blue-100">
          1月AO/AAO计划完成统计
        </div>
        <div className="p-4">
          <div className="h-[26rem] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={AO_AAO_BAR_DATA} margin={{ top: 20, right: 20, left: 16, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
                <XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#cbd5e1' }} interval={0} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip
                  cursor={{ fill: 'rgba(100, 116, 139, 0.08)' }}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#e2e8f0' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} verticalAlign="top" align="center" />
                <Bar dataKey="一月计划" fill="#1d4ed8" radius={[3, 3, 0, 0]} barSize={18} />
                <Bar dataKey="一月完成" fill="#84cc16" radius={[3, 3, 0, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-slate-300">
            <span className="mt-1 text-blue-400">●</span>
            <span>
              截止1月31日，C909项目共计完成AO/AAO <span className="font-semibold text-cyan-400">12420</span> 份，日均完成
              <span className="font-semibold text-cyan-400"> 591 </span>份，其中1月27日单日完成AO/AAO
              <span className="font-semibold text-cyan-400"> 845 </span>份。
            </span>
          </div>
        </div>
      </div>

      <div className={CARD_BG}>
        <table className="w-full text-center border-collapse whitespace-nowrap">
          <thead>
            <tr>
              <th className={TH} rowSpan={2}>部门</th>
              <th className={TH} colSpan={1}>计划完成</th>
              <th className={TH} colSpan={3}>实际完成</th>
            </tr>
            <tr>
              <th className={TH}>总量</th>
              <th className={TH}>总量</th>
              <th className={TH}>AO</th>
              <th className={TH}>AAO</th>
            </tr>
          </thead>
          <tbody>
            {AO_AAO_DEPT_TABLE.map((row) => (
              <tr key={row.dept} className="group">
                <td className={TD}>{row.dept}</td>
                <td className={TD}>{row.plan}</td>
                <td className={`${TD} font-semibold text-cyan-300`}>{row.actual}</td>
                <td className={TD}>{row.ao}</td>
                <td className={TD}>{row.aao}</td>
              </tr>
            ))}
            <tr className="group">
              <td className={`${TD} bg-blue-900/20 font-bold text-blue-200`}>总计</td>
              <td className={`${TD} bg-blue-900/20 font-bold text-blue-200`}>15178</td>
              <td className={`${TD} bg-blue-900/20 font-bold text-cyan-300`}>12420</td>
              <td className={`${TD} bg-blue-900/20 font-bold text-blue-200`}>11528</td>
              <td className={`${TD} bg-blue-900/20 font-bold text-blue-200`}>892</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className={CARD_BG}>
        <table className="w-full text-center border-collapse whitespace-nowrap">
          <thead>
            <tr>
              <th className={TH}>部门</th>
              <th className={TH}>完成总量</th>
              <th className={TH}>工作日</th>
              <th className={TH}>日均完成量</th>
            </tr>
          </thead>
          <tbody>
            {AO_AAO_DAILY_TABLE.map((row) => (
              <tr key={row.dept} className="group">
                <td className={TD}>{row.dept}</td>
                <td className={`${TD} font-semibold text-cyan-300`}>{row.total}</td>
                <td className={TD}>{row.workdays}</td>
                <td className={TD}>{row.daily}</td>
              </tr>
            ))}
            <tr className="group">
              <td className={`${TD} bg-blue-900/20 font-bold text-blue-200`}>总计</td>
              <td className={`${TD} bg-blue-900/20 font-bold text-cyan-300`}>12420</td>
              <td className={`${TD} bg-blue-900/20 font-bold text-blue-200`}>21</td>
              <td className={`${TD} bg-blue-900/20 font-bold text-blue-200`}>591</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const DeliveryCard = () => (
  <div className="space-y-4">
    <div className={CARD_BG}>
      <div className="border-b border-slate-700/50 bg-blue-600/20 px-4 py-3 text-left text-lg font-semibold text-blue-100">
        1月计划
      </div>
      <div className="grid grid-cols-3 gap-4 p-4">
        {EXECUTION_SUMMARY_CARDS.map((item) => (
          <div key={item.label} className="rounded-xl border border-slate-700/60 bg-slate-900/45 p-3">
            <div className="mb-2 inline-flex rounded-lg bg-slate-700/60 px-3 py-2 text-sm font-semibold text-slate-100">{item.label}</div>
            <div className="space-y-1 text-sm text-slate-300">
              <div>计划：<span className={`${item.accent} font-semibold`}>{item.plan}架</span> 10225、10226、10227</div>
              <div>实际：<span className="font-semibold text-slate-100">{item.actual}架</span> 10225、10226、10227</div>
            </div>
          </div>
        ))}
      </div>
      <div className="px-4 pb-4 text-sm text-slate-300">
        <span className="mr-4 inline-flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-sm bg-lime-500"></span>已完成</span>
        <span className="inline-flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-sm bg-amber-400"></span>未完成</span>
      </div>
    </div>

    <div className={CARD_BG}>
      <table className="w-full text-center border-collapse whitespace-nowrap">
        <thead>
          <tr>
            <th className={TH}>架次</th>
            <th className={TH}>航次</th>
            <th className={TH}>部装开工</th>
            <th className={TH}>部装线</th>
            <th className={TH}>下线移交</th>
            <th className={TH}>取得特飞证</th>
            <th className={TH}>完成生产试飞/检飞</th>
            <th className={TH}>达接</th>
            <th className={TH}>机位交付</th>
            <th className={TH}>备注</th>
          </tr>
        </thead>
        <tbody>
          {EXECUTION_TRACKING_ROWS.map((row, index) => (
            <tr key={`${row.frame}-${index}`} className="group">
              <td className={TD}>{row.frame}</td>
              <td className={TD}>{row.airline}</td>
              <td className={getExecutionCellClass(row.assemblyStart)}>{row.assemblyStart}</td>
              <td className={getExecutionCellClass(row.assemblyLine)}>{row.assemblyLine}</td>
              <td className={getExecutionCellClass(row.downline)}>{row.downline}</td>
              <td className={getExecutionCellClass(row.cert)}>{row.cert}</td>
              <td className={getExecutionCellClass(row.flightTest)}>{row.flightTest}</td>
              <td className={getExecutionCellClass(row.deliveryReady)}>{row.deliveryReady}</td>
              <td className={TD}>{row.seatDelivery}</td>
              <td className={TD}>{row.remark}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className={CARD_BG}>
      <table className="w-full text-center border-collapse whitespace-nowrap">
        <thead>
          <tr>
            <th className={TH}>任务</th>
            <th className={TH}>全年目标</th>
            <th className={TH}>截止2026/2/2应完成</th>
            <th className={TH}>目前已完成</th>
          </tr>
        </thead>
        <tbody>
          {ANNUAL_EXECUTION_ROWS.map((row) => (
            <tr key={row.task} className="group">
              <td className={`${TD} leading-relaxed`}>{row.task}</td>
              <td className={TD}>
                <div className="text-3xl font-black text-cyan-400">{row.target}</div>
                <div className="mt-1 text-[11px] text-slate-400">{row.targetFrames}</div>
              </td>
              <td className={TD}>
                <div className="text-3xl font-black text-amber-400">{row.shouldComplete}</div>
                <div className="mt-1 text-[11px] text-slate-400">{row.shouldFrames}</div>
              </td>
              <td className={TD}>
                <div className="text-3xl font-black text-emerald-400">{row.done}</div>
                <div className="mt-1 text-[11px] text-slate-400">{row.doneFrames}</div>
              </td>
            </tr>
          ))}
          <tr>
            <td className="p-4 border border-blue-500/30 bg-blue-500/20 text-left text-2xl font-bold text-slate-100" colSpan={4}>
              2026年共完成AO/AAO <span className="text-cyan-400">12477</span>份，约为<span className="text-cyan-400">2.5架</span>当量
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

// --- 大模型总结视图 (LLM Summary Views) ---

const LLMSummaryContainer = ({ children }) => (
  <div className="space-y-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 shadow-inner animate-in fade-in duration-500">
    {children} {/* 增加背景、边框和内边距 */}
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
    <h4 className="text-base font-bold text-cyan-300 mb-3">{title}</h4> {/* 标题字号略大 */}
    <div className="h-64 w-full bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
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
      <SummaryTextBlock title="📊 核心洞察与当前态势"> {/* 标题图标更具象 */}
        报告指挥官，当前数据显示，我们三大核心指标——总装下线、达接和交付——均未达到截至2月份的预期进度。其中，“总装下线”指标尤为严峻，目前完成数量为0，这已成为制约整体进度的最大瓶颈，其风险等级被评估为最高。**系统预警：若不及时干预，年度交付目标将面临巨大挑战。**
      </SummaryTextBlock>
      <SummaryChartBlock title="🎯 年度目标与当前完成情况对比 (架)">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 20, right: 20, left: 20, bottom: 20 }}> {/* 调整图表边距 */}
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} /> {/* 字体大小 */}
            <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 14, fill: '#cbd5e1'}} width={80} /> {/* Y轴宽度略增 */}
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
  return (
    <LLMSummaryContainer>
      <SummaryTextBlock title="📈 1月AO/AAO指令完成核心洞察">
        截止1月31日，C909项目 AO/AAO 指令累计完成 <span className="text-cyan-400 font-semibold">12420 份</span>，整体完成率约
        <span className="text-cyan-400 font-semibold"> 81.8%</span>。从部门结构看，C909事业部承担了最主要的指令消化任务，完成总量
        <span className="text-cyan-400 font-semibold"> 11211 </span>份，占总体完成量绝对主体地位。
      </SummaryTextBlock>
      <SummaryChartBlock title="📅 1月各部门AO/AAO计划与完成对比">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={AO_AAO_BAR_DATA} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} interval={0} />
            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
            <Tooltip cursor={{fill: 'rgba(100, 116, 139, 0.1)'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Bar dataKey="一月计划" fill="#1d4ed8" radius={[2, 2, 0, 0]} barSize={18} />
            <Bar dataKey="一月完成" fill="#84cc16" radius={[2, 2, 0, 0]} barSize={18} />
          </BarChart>
        </ResponsiveContainer>
      </SummaryChartBlock>
      <SummaryTextBlock title="💡 诊断结论">
        当前结构性特征比较明显：凯飞事业部与零件加工中心分别完成 <span className="text-emerald-400 font-semibold">524</span>、
        <span className="text-emerald-400 font-semibold">332</span> 份，均已高于计划值，说明局部产能具备补位能力；维修交付中心完成
        <span className="text-amber-400 font-semibold">254</span> 份，低于计划值 <span className="text-amber-400 font-semibold">500</span>，
        后续应重点关注该环节资源匹配与作业节拍。
      </SummaryTextBlock>
      <SummaryTextBlock title="🚀 执行提示">
        当前全月日均完成量为 <span className="text-cyan-400 font-semibold">591</span> 份，其中1月27日单日完成达到
        <span className="text-cyan-400 font-semibold"> 845 </span>份，说明系统在高峰时具备冲刺能力。建议将该峰值日的排班、工序衔接和异常闭环方式固化为可复用经验。
      </SummaryTextBlock>
    </LLMSummaryContainer>
  );
};

// 为“交付计划”卡片编写的剧本
export const DeliveryPlanLLMSummary = () => (
    <LLMSummaryContainer>
        <SummaryTextBlock title="📈 计划执行核心洞察">
            当前计划执行情况可以拆成两个层面看：从季度/月度节点看，1月部装开工、部装下线、待飞取证、达接、交付等关键节点均已启动，但大多数环节仍存在
            <span className="text-amber-400 font-semibold">“计划3架、实际1-2架”</span> 的差距；从年度目标看，总装下线、达接、交付全年目标均为
            <span className="text-cyan-400 font-semibold">45架</span>，但截至 2026/2/2 仅达接与交付各完成 1 架，总装下线仍为 0 架。
        </SummaryTextBlock>
        <SummaryTextBlock title="💡 诊断结论">
            这说明当前问题不是单一交付节点推进缓慢，而是整条执行链路的节拍一致性不足。前端部装、试飞、取证等节点虽然在推进，但总装下线未兑现，导致后续达接和交付的年度兑现能力受到明显制约。
        </SummaryTextBlock>
        <SummaryTextBlock title="🚀 管理建议">
            建议将“季度节点达成率”和“年度关键里程碑兑现率”分层管理：月内重点盯部装、试飞、取证等前端节点节拍，季度内重点盯总装下线、达接和交付的闭环转化效率，避免出现前端忙、后端慢的结构性堆积。
        </SummaryTextBlock>
    </LLMSummaryContainer>
);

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
  <div className="grid grid-cols-[0.75fr_2.15fr_1.6fr] gap-4">
    {FINAL_ASSEMBLY_GROUPS.map((group) => (
      <div key={group.title + group.headerClass} className={`${CARD_BG} my-0`}>
        <div className={`px-4 py-3 text-center text-2xl font-black ${group.headerClass}`}>{group.title}</div>
        <div className={`grid gap-2 p-2 ${group.columns === 1 ? 'grid-cols-1' : group.columns === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
          {group.entries.map((entry, index) => (
            <div key={`${group.title}-${entry.airline}-${index}`} className="overflow-hidden border border-slate-700/50 bg-slate-950/50">
              <div className={`px-3 py-2 text-center text-xl font-bold ${group.cardHeaderClass}`}>{entry.airline}</div>
              <div className="p-4 text-left text-slate-200">
                <div className="text-2xl font-black">{entry.frame}</div>
                <div className="mt-2 text-lg text-slate-300">剩余AOAAO：<span className="ml-2 text-2xl font-semibold text-cyan-300">{entry.remain}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export const FinalAssemblyLLMSummary = () => (
  <LLMSummaryContainer>
    <SummaryTextBlock title="🏭 总装工位核心洞察">
      当前总装进展视图按工位组进行管理呈现：<span className="text-lime-400 font-semibold">213工位</span> 当前承载 1 架，
      <span className="text-blue-300 font-semibold">蓝色 214/215工位组</span>承载 12 架，
      <span className="text-amber-300 font-semibold">黄色 214/215工位组</span>承载 11 架。整体上 214/215 工位仍是当前总装任务的主承载区域。
    </SummaryTextBlock>
    <SummaryTextBlock title="📌 架次与客户分布">
      当前截图口径下，多组工位均显示为 <span className="text-cyan-400 font-semibold">10205架</span>，并带有“剩余AOAAO 868”的统一余量信息，说明该视图更偏向工位占位与总装状态总览，而不是按单一架次生命周期拆解。
    </SummaryTextBlock>
    <SummaryTextBlock title="🚀 管理建议">
      建议将此视图作为总装站位调度看板使用：持续跟踪各工位剩余 AO/AAO 余量，并结合站位释放计划识别是否存在局部工位拥塞。若 214/215 工位长期高负荷，可进一步按客户或任务类型做分层调度。
    </SummaryTextBlock>
  </LLMSummaryContainer>
);

export const SupplierCapacityLLMSummary = () => (
  <LLMSummaryContainer>
    <SummaryTextBlock title="📈 年度交付概览与产能建设核心结论">
      当前工作包维度产能整体分布稳定，但从当前产能到第三阶段目标之间仍存在明显缺口。当前产能大多落在 <span className="text-cyan-400 font-semibold">68-79</span> 区间，第三阶段目标大多位于
      <span className="text-amber-400 font-semibold"> 137-148</span> 区间，说明后续产能建设仍需持续爬坡。
    </SummaryTextBlock>
    <SummaryTextBlock title="💡 风险判断">
      外翼、方向舵、雷达罩等部段当前产能与第三阶段目标差值较大，如果产能建设节奏不能按阶段推进，将直接影响后续供应链交付兑现能力。
    </SummaryTextBlock>
    <SummaryTextBlock title="🚀 管理建议">
      建议将工作包划分为“已接近阶段目标”“仍存在较大缺口”两类，对差值最大的部段优先投放资源，并按阶段目标持续滚动跟踪兑现情况。
    </SummaryTextBlock>
  </LLMSummaryContainer>
);

export const SupplierDeliveryLLMSummary = () => (
  <LLMSummaryContainer>
    <SummaryTextBlock title="📦 工作保交付全景概览">
      当前多数工作包以已交付架次为主，但偏离生产现场和异地交付在局部部段中占比不低，说明交付保障正在从单一现场履约转向多区域联动协调。
    </SummaryTextBlock>
    <SummaryTextBlock title="💡 风险判断">
      外翼、后机身前段、副翼、雷达罩等部段同时存在配置需求较高和异地交付补位的特征，是当前保交付最需要重点跟踪的工作包。
    </SummaryTextBlock>
    <SummaryTextBlock title="🚀 管理建议">
      建议将“已交付架次”“偏离生产现场”“异地交付架次”拆开做周维度跟踪，及时识别是否存在现场保障不足导致异地补位放大的情况。
    </SummaryTextBlock>
  </LLMSummaryContainer>
);

export const SupplierCompletenessLLMSummary = () => (
  <LLMSummaryContainer>
    <SummaryTextBlock title="🧩 部段工位器齐套性分析结论">
      当前一季度口径下，西飞是主供单位，昌飞、海鹰与 FASS 在部分部段承担补位角色。不同部段的供应商结构差异较大，齐套问题并非单一供应商短板，而是分部段呈现不同结构。
    </SummaryTextBlock>
    <SummaryTextBlock title="💡 风险判断">
      襟翼、副翼、小翼等部段的总交付与一季度需求之间差值更明显，说明这些部段更容易成为后续供应链齐套与装配配套的风险点。
    </SummaryTextBlock>
    <SummaryTextBlock title="🚀 管理建议">
      建议对关键部段建立“供应商贡献结构 + 总交付 + 季度需求”三维联动跟踪口径，优先对差值大的部段安排专项保供动作。
    </SummaryTextBlock>
  </LLMSummaryContainer>
);

export const SupplierRetentionEfficiencyLLMSummary = () => (
  <LLMSummaryContainer>
    <SummaryTextBlock title="🛠 供应商现场保留与排故效率结论">
      当前现场保留与排故工作量主要集中在西飞、沈飞、哈飞和洪都，说明主结构件和关键系统类供应商依旧是现场问题处置的主力来源。撤保留与排故两类工作在供应商间分布不均，现场保障资源需要持续向高负荷单位倾斜。
    </SummaryTextBlock>
    <SummaryTextBlock title="💡 风险判断">
      近3个月排故周期已逐步压降到 <span className="text-cyan-400 font-semibold">2.5天</span> 左右，但沈飞民机、江西昌航、洪都公司仍有阶段性波动，说明部分供应商在异常闭环与现场资源保障方面仍存在短板。
    </SummaryTextBlock>
    <SummaryTextBlock title="🚀 管理建议">
      建议围绕“撤保留工作量高 + 排故周期偏长”的供应商建立专项台账，持续跟踪资源保障、现场 6S 管控、培训承诺和问题约谈机制是否真正闭环。
    </SummaryTextBlock>
  </LLMSummaryContainer>
);

export const SupplierQualityOverviewLLMSummary = () => (
  <LLMSummaryContainer>
    <SummaryTextBlock title="📊 年度供应商总体质量情况结论">
      当前两型机质量表现差异明显。C909 口径下单机故障偏离、客户让步接收整体相对稳定，而 C919 在单机故障偏离、客户让步接收和机体供应商 FRR 口径下均显著高于 C909，说明供应商质量压力主要集中在 C919 项目。
    </SummaryTextBlock>
    <SummaryTextBlock title="💡 风险判断">
      C919 机体供应商单机故障偏离达到 <span className="text-rose-400 font-semibold">168.13</span>，是当前最需要重点盯防的结构性质量指标。若该指标不能持续压降，将直接带来客户让步接收和单机质量偏离的同步放大。
    </SummaryTextBlock>
    <SummaryTextBlock title="🚀 管理建议">
      建议后续将质量分析拆成“机型维度 + 指标维度 + 供应商维度”三层口径，优先对 C919 的机体供应商质量偏差开展专项治理。
    </SummaryTextBlock>
  </LLMSummaryContainer>
);

export const SupplierFrrAchievementLLMSummary = () => (
  <LLMSummaryContainer>
    <SummaryTextBlock title="🎯 供应商FRR指标实现情况结论">
      当前 C909 项目有 <span className="text-rose-400 font-semibold">3家</span> 供应商 FRR 未达标，C919 项目有 <span className="text-amber-300 font-semibold">1家</span> 未达标。整体上，FRR 风险点已从“面上分散”逐步收敛到少数重点供应商。
    </SummaryTextBlock>
    <SummaryTextBlock title="💡 风险判断">
      C909 中沈飞民机、上飞装备、637 所的实现值高于目标值，说明这些单位仍需继续压降；C919 中江西昌航的偶数架 FRR 实现值 <span className="text-rose-400 font-semibold">20.25</span>，是最突出的异常项。
    </SummaryTextBlock>
    <SummaryTextBlock title="🚀 管理建议">
      建议以“未达标供应商 + 最大偏差值 + 压降幅度目标”为牵引，形成年度 FRR 专项治理清单，按机型和偶/奇数架分别跟踪压降结果。
    </SummaryTextBlock>
  </LLMSummaryContainer>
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
