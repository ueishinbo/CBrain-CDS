import React, { useState, useEffect, useRef } from 'react';
import { Send, Settings, LayoutDashboard, Maximize, Box, Activity, X, Bot, Plus, Save, Cog, Trash2, GripVertical, Pencil, Presentation, Minimize2, PanelLeftClose, PanelLeftOpen, MessageSquareText, Sparkles, Mic, FolderKanban, ChevronRight, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts';
import DynamicCard from './components/DynamicCard';
import ConfigModal from './components/ConfigModal';
import ThemeHub from './components/ThemeHub';
import { THEME_HUB_ITEMS } from './data/themeHubData';
import {
  CARD_HEIGHT_OPTIONS,
  CARD_WIDTH_OPTIONS,
  getCardSummaryMode,
  getHomepageCardClass,
} from './config/dashboardLayout';
import {
  OPS_DEFAULT_CARDS,
  getThemeDefaultCards,
  getThemeStorageKey,
  normalizeCard,
  orderCards,
} from './config/dashboardThemes';
import { getInitialInsight, HOME_INITIAL_INSIGHT } from './data/insightContent';
import reactLogo from './assets/react.svg';
import './App.css';

const AI_SHELL = 'ai';
const TOPIC_SHELL = 'topic';
const CHAT_VIEW = 'chat';
const HUB_VIEW = 'hub';
const DASHBOARD_VIEW = 'dashboard';

const parseAppLocation = () => {
  const params = new URLSearchParams(window.location.search);
  const shell = params.get('shell') === TOPIC_SHELL ? TOPIC_SHELL : AI_SHELL;
  const requestedView = params.get('view');
  const fallbackView = shell === TOPIC_SHELL ? HUB_VIEW : CHAT_VIEW;
  const allowedViews = shell === TOPIC_SHELL
    ? [HUB_VIEW, DASHBOARD_VIEW]
    : [CHAT_VIEW, HUB_VIEW, DASHBOARD_VIEW];

  return {
    shell,
    view: allowedViews.includes(requestedView) ? requestedView : fallbackView,
    themeId: params.get('theme') || null,
    chatId: params.get('chat') || null,
  };
};

const buildAppUrl = ({ shell, view, themeId, chatId }) => {
  const params = new URLSearchParams();

  if (shell === TOPIC_SHELL) {
    params.set('shell', TOPIC_SHELL);
  }

  if (view && !(shell === AI_SHELL && view === CHAT_VIEW)) {
    params.set('view', view);
  }

  if (view === DASHBOARD_VIEW && themeId) {
    params.set('theme', themeId);
  }

  if (shell === AI_SHELL && view === CHAT_VIEW && chatId) {
    params.set('chat', chatId);
  }

  const query = params.toString();
  return `${window.location.pathname}${query ? `?${query}` : ''}`;
};

const MOCK_CHAT_SESSIONS = [
  {
    id: 'chat_1',
    title: '如何介绍这个演示系统',
    updatedAt: '2026-04-11 09:40',
    messages: [
      { sender: 'user', text: '如何介绍这个演示系统？' },
      { sender: 'ai', text: '你可以把它理解成一个“AI 产品壳 + 专题分析子模块”的前端演示系统。左侧负责历史与入口，右侧负责聊天、专题看板、编辑和汇报展示。' },
    ],
  },
  {
    id: 'chat_2',
    title: '这个项目有哪些能力',
    updatedAt: '2026-04-10 16:20',
    messages: [
      { sender: 'user', text: '这个项目有哪些能力？' },
      { sender: 'ai', text: '当前公开版主要演示五类能力：普通问答、专题切换、看板浏览、卡片聚焦分析，以及通过编辑器生成和发布自定义卡片。' },
    ],
  },
  {
    id: 'chat_3',
    title: '公开版数据说明',
    updatedAt: '2026-04-09 11:05',
    messages: [
      { sender: 'user', text: '公开版数据说明' },
      { sender: 'ai', text: '公开版只保留了产品结构和交互，所有主题名称、指标数值、图片资源和业务语义都已经替换成通用演示内容。' },
    ],
  },
];

const CHAT_THEME_COVER_CLASS = {
  cyan: 'from-cyan-500/20 via-sky-400/10 to-white',
  indigo: 'from-indigo-500/20 via-blue-400/10 to-white',
  amber: 'from-amber-400/22 via-orange-300/10 to-white',
  emerald: 'from-emerald-500/18 via-teal-400/10 to-white',
  rose: 'from-rose-500/18 via-pink-400/10 to-white',
  sky: 'from-sky-500/20 via-cyan-400/10 to-white',
};

const getNowTimestamp = () => {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

const buildChatTitle = (text) => text.trim().slice(0, 18) || '新对话';

const getGeneralAiReply = (query) => {
  const q = query.toLowerCase();

  if (q.includes('专题') || q.includes('看板') || q.includes('模块')) {
    return '左侧固定入口会新开专题子壳；如果你直接点击左侧某条专题记录，右侧会在当前标签页打开对应的专题看板。';
  }

  if (q.includes('汇报') || q.includes('演示')) {
    return '演示时可以先从普通问答进入，再切到专题子壳，最后展示看板页、汇报模式和编辑器，这样链路最完整。';
  }

  if (q.includes('数据') || q.includes('脱敏') || q.includes('公开')) {
    return '当前公开版仅保留交互结构、布局关系和组件能力，所有业务名词、业务图片和具体数值都已改成通用演示内容。';
  }

  return '这是一个纯前端 demo，所以当前普通问答以演示交互为主。你也可以从左侧切到专题记录，右侧会直接展示对应看板内容。';
};

const CARD_QUERY_MATCHERS = [
  { keywords: ['容量', '资源', '概览'], targetId: 'supplier_capacity_overview' },
  { keywords: ['效率', '处理', '周期'], targetId: 'supplier_retention_efficiency' },
  { keywords: ['记录', '问题', '清单'], targetId: 'supplier_cr_report' },
  { keywords: ['质量', '稳定性', '指标'], targetId: 'supplier_quality_overview' },
  { keywords: ['绩效', '波动', '观察'], targetId: 'supplier_quality_performance' },
  { keywords: ['达成', '目标', '完成率'], targetId: 'supplier_frr_achievement' },
  { keywords: ['闭环', '整改', '跟进'], targetId: 'supplier_corrective_action' },
  { keywords: ['完备', '齐套', '结构'], targetId: 'supplier_completeness_analysis' },
  { keywords: ['分布', '区域', '任务'], targetId: 'supplier_delivery_panorama' },
  { keywords: ['节奏', '计划', '排期'], targetId: 'production_plan' },
  { keywords: ['里程碑', '兑现', '节点'], targetId: 'delivery_plan' },
  { keywords: ['占用', '资源池', '负荷'], targetId: 'final_assembly' },
  { keywords: ['进度', '总览', '目标'], targetId: 'annual_goal' },
];

const Typewriter = ({ text, speed = 30 }) => {
  const [displayText, setDisplayText] = useState('');
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    setIsDone(false);
    setDisplayText('');
    let i = 0;
    const intervalId = setInterval(() => {
      if (i < text.length) {
        setDisplayText(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(intervalId);
        setIsDone(true);
      }
    }, speed);

    return () => clearInterval(intervalId);
  }, [text, speed]);

  return <>{displayText}{!isDone && <span className="inline-block w-0.5 h-4 bg-cyan-400 animate-pulse ml-1 translate-y-0.5"></span>}</>;
};

const ConversationChart = ({ chart }) => {
  if (!chart) return null;

  if (chart.type === 'bar') {
    const keys = Object.keys(chart.data[0]).filter(k => k !== 'name');
    const colors = ['#22d3ee', '#818cf8', '#f472b6'];
    
    // 动态计算Y轴domain，防止所有值为0时图表不显示
    const allZero = chart.data.every(d => keys.every(key => d[key] === 0 || d[key] === undefined)); // 考虑undefined情况
    const yDomain = allZero ? [0, 1] : [0, 'dataMax + 1'];

    return (
      <div className="mt-3 h-56 w-full bg-slate-800/50 p-2 rounded-md border border-slate-700 animate-in fade-in duration-500">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chart.data} margin={{ top: 20, right: 20, left: 0, bottom: 20 }} isAnimationActive={true} animationDuration={800} animationEasing="ease-out">
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{fontSize: 11, fill: '#94a3b8'}} 
              interval={0} 
              textAnchor="end"
              angle={-15}
            />
            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} domain={yDomain} allowDecimals={false} />
            <Tooltip
              cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9', fontSize: '12px' }}
              itemStyle={{ color: '#e2e8f0' }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} verticalAlign="top" height={36} />
            {keys.map((key, index) => (
              <Bar key={key} dataKey={key} fill={colors[index % colors.length]} radius={[2, 2, 0, 0]} barSize={25} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return null;
};

function App() {
  const initialLocationState = parseAppLocation();
  const [shellMode, setShellMode] = useState(initialLocationState.shell);
  const [currentView, setCurrentView] = useState(initialLocationState.view);
  const dashboardScrollRef = useRef(null);
  const cardRefs = useRef({});
  const defaultFavoriteThemeIds = THEME_HUB_ITEMS.filter((item) => item.favoriteDefault).map((item) => item.id);

  // 核心状态
  const [inputText, setInputText] = useState('');
  const [focusedCardId, setFocusedCardId] = useState(null); // 当前聚焦的卡片ID
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [copilotInputText, setCopilotInputText] = useState(''); // 新增：聚焦视图下的输入框状态
  const [layoutMode, setLayoutMode] = useState(() => window.localStorage.getItem('layoutMode') || 'bottom'); // 'bottom' | 'right'
  const [displayTheme, setDisplayTheme] = useState(() => window.localStorage.getItem('displayTheme') || 'projection');
  const [isHomeCopilotOpen, setIsHomeCopilotOpen] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isThemeQuickNavOpen, setIsThemeQuickNavOpen] = useState(false);
  const [activeNavCardId, setActiveNavCardId] = useState(OPS_DEFAULT_CARDS[0]?.id || null);
  const [isReportMode, setIsReportMode] = useState(false);
  const [activeThemeId, setActiveThemeId] = useState(() => initialLocationState.themeId || window.localStorage.getItem('activeThemeId') || 'ops_overview');
  const [isCreateThemeOpen, setIsCreateThemeOpen] = useState(false);
  const [newThemeName, setNewThemeName] = useState('');
  const [newThemeDataSource, setNewThemeDataSource] = useState('');
  const [customThemeMeta, setCustomThemeMeta] = useState(null);
  const [selectedChatId, setSelectedChatId] = useState(initialLocationState.chatId || MOCK_CHAT_SESSIONS[0]?.id || null);
  const [chatInputText, setChatInputText] = useState('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [chatSessions, setChatSessions] = useState(MOCK_CHAT_SESSIONS);
  const [favoriteThemeIds, setFavoriteThemeIds] = useState(() => {
    const saved = window.localStorage.getItem('favoriteThemeIds');
    if (!saved) return defaultFavoriteThemeIds;

    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length ? parsed : defaultFavoriteThemeIds;
    } catch {
      return defaultFavoriteThemeIds;
    }
  });
  
  // 持久化常用设置（demo增强）
  useEffect(() => {
    window.localStorage.setItem('layoutMode', layoutMode);
  }, [layoutMode]);

  useEffect(() => {
    window.localStorage.setItem('displayTheme', displayTheme);
  }, [displayTheme]);

  useEffect(() => {
    window.localStorage.setItem('activeThemeId', activeThemeId);
  }, [activeThemeId]);

  useEffect(() => {
    window.localStorage.setItem('favoriteThemeIds', JSON.stringify(favoriteThemeIds));
  }, [favoriteThemeIds]);

  useEffect(() => {
    const nextUrl = buildAppUrl({
      shell: shellMode,
      view: currentView,
      themeId: activeThemeId,
      chatId: selectedChatId,
    });

    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [activeThemeId, currentView, selectedChatId, shellMode]);

  useEffect(() => {
    const handlePopState = () => {
      const nextLocationState = parseAppLocation();
      setShellMode(nextLocationState.shell);
      setCurrentView(nextLocationState.view);
      if (nextLocationState.themeId) {
        setActiveThemeId(nextLocationState.themeId);
      }
      if (nextLocationState.chatId) {
        setSelectedChatId(nextLocationState.chatId);
      }
      setFocusedCardId(null);
      setConversation([]);
      setInputText('');
      setCopilotInputText('');
      setIsHomeCopilotOpen(false);
      setIsNavOpen(false);
      setIsThemeQuickNavOpen(false);
      setIsReportMode(false);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // --- 编辑模式状态 ---
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingCard, setEditingCard] = useState(null); // 正在编辑的卡片配置
  const [isGlobalConfigOpen, setIsGlobalConfigOpen] = useState(false); // 控制全局配置抽屉的显示
  const [draggingCardId, setDraggingCardId] = useState(null);
  const [dragOverCardId, setDragOverCardId] = useState(null);

  const [userConfig, setUserConfig] = useState({
    slots: [{ key: '演示范围', value: '公开版' }],
    tone: 'detailed',
  });

  // --- AI Copilot 模式所需状态 ---
  const [conversation, setConversation] = useState([]);
  const [focusedCardState, setFocusedCardState] = useState({
    // 此处可为未来功能保留，如：highlightedRows: []
  });
  // ---------------------------------
  const messagesEndRef = useRef(null);
  const chatMessagesEndRef = useRef(null);

  // 新的三列大卡片布局
  const [cards, setCards] = useState(() => {
    const initialThemeId = window.localStorage.getItem('activeThemeId') || 'ops_overview';
    if (initialThemeId === 'custom_create') return [];
    const savedCards = window.localStorage.getItem(getThemeStorageKey(initialThemeId))
      || (initialThemeId === 'ops_overview' ? window.localStorage.getItem('dashboardCards') : null);
    if (!savedCards) {
      return getThemeDefaultCards(initialThemeId).map((card) => normalizeCard(card, initialThemeId));
    }

    try {
      return orderCards(JSON.parse(savedCards), initialThemeId);
    } catch {
      return getThemeDefaultCards(initialThemeId).map((card) => normalizeCard(card, initialThemeId));
    }
  });

  useEffect(() => {
    const themeId = activeThemeId;
    if (themeId === 'custom_create') {
      setCards([]);
      setActiveNavCardId(null);
      return;
    }

    const savedCards = window.localStorage.getItem(getThemeStorageKey(themeId))
      || (themeId === 'ops_overview' ? window.localStorage.getItem('dashboardCards') : null);

    if (!savedCards) {
      const defaults = getThemeDefaultCards(themeId).map((card) => normalizeCard(card, themeId));
      setCards(defaults);
      setActiveNavCardId(defaults[0]?.id || null);
      return;
    }

    try {
      const ordered = orderCards(JSON.parse(savedCards), themeId);
      setCards(ordered);
      setActiveNavCardId(ordered[0]?.id || null);
    } catch {
      const defaults = getThemeDefaultCards(themeId).map((card) => normalizeCard(card, themeId));
      setCards(defaults);
      setActiveNavCardId(defaults[0]?.id || null);
    }
  }, [activeThemeId]);

  useEffect(() => {
    if (activeThemeId === 'custom_create') return;
    const storageKey = getThemeStorageKey(activeThemeId);
    window.localStorage.setItem(storageKey, JSON.stringify(cards));
    if (activeThemeId === 'ops_overview') {
      window.localStorage.setItem('dashboardCards', JSON.stringify(cards));
    }
  }, [activeThemeId, cards]);

  const navigateWithinShell = ({ shell = shellMode, view = currentView, themeId = activeThemeId, chatId = selectedChatId }) => {
    const nextUrl = buildAppUrl({ shell, view, themeId, chatId });
    window.history.pushState(null, '', nextUrl);
    setShellMode(shell);
    setCurrentView(view);
    if (themeId) {
      setActiveThemeId(themeId);
    }
    if (chatId) {
      setSelectedChatId(chatId);
    }
  };

  const openTopicShellInNewTab = ({ view = HUB_VIEW, themeId = activeThemeId } = {}) => {
    const targetUrl = buildAppUrl({ shell: TOPIC_SHELL, view, themeId });
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const handleToggleGlobalConfig = () => {
    setIsGlobalConfigOpen(!isGlobalConfigOpen);
  };

  const handleToggleEditMode = () => {
    setIsEditMode(!isEditMode);
    setEditingCard(null); // 退出编辑模式时，清除正在编辑的卡片
  };

  const handleStartAddNewCard = () => {
    setEditingCard({
      id: `custom_${Date.now()}`,
      title: '未命名分析看板',
      cells: [],
      datasetId: 'production_schedule',
      analysisPrompt: '',
    });
  };

  const handleSaveCard = (newConfig) => {
    // 检查看板是否为空
    if (!newConfig || newConfig.cells.every(c => c === null)) {
      alert("无法保存空看板！请至少添加一个组件。");
      return;
    }
    const newCard = {
      id: newConfig.id,
      title: newConfig.title,
      type: 'custom',
      config: newConfig.cells,
      datasetId: newConfig.datasetId || 'production_schedule',
      analysisPrompt: newConfig.analysisPrompt || '',
      layout: cards.find(card => card.id === newConfig.id)?.layout || { width: 'single', height: 'standard' }
    };
    setCards(prev => {
      const exists = prev.some(card => card.id === newConfig.id);
      if (!exists) return [...prev, newCard];
      return prev.map(card => (card.id === newConfig.id ? { ...card, ...newCard } : card));
    });
    setEditingCard(null);
    setIsEditMode(false);
  };

  const handleSaveCardDraft = (newConfig) => {
    if (!newConfig || newConfig.cells.every(c => c === null)) {
      alert("无法保存空看板！请至少添加一个组件。");
      return;
    }

    const draftCard = {
      id: newConfig.id,
      title: newConfig.title,
      type: 'custom',
      config: newConfig.cells,
      datasetId: newConfig.datasetId || 'production_schedule',
      analysisPrompt: newConfig.analysisPrompt || '',
      layout: cards.find(card => card.id === newConfig.id)?.layout || { width: 'single', height: 'standard' }
    };

    setCards(prev => {
      const exists = prev.some(card => card.id === newConfig.id);
      if (!exists) return [...prev, draftCard];
      return prev.map(card => (card.id === newConfig.id ? { ...card, ...draftCard } : card));
    });
  };

  const handleEditCard = (card) => {
    if (card.type !== 'custom') return;
    setEditingCard({
      id: card.id,
      title: card.title,
      cells: (card.config || []).map((cell) => ({ ...cell })),
      datasetId: card.datasetId || 'production_schedule',
      analysisPrompt: card.analysisPrompt || '',
    });
  };
  
  // 底部主输入框的查询处理
  const handleQuery = () => {
    if (!inputText.trim()) {
      setConversation(prev => [...prev, { sender: 'ai', text: '请输入问题，例如：“请展示总体进度”“请对比阶段执行情况”。'}]);
      return;
    }
    // 这个函数现在只负责识别卡片并打开聚焦模式
    setFocusedCardId(null); // 先重置

    setTimeout(() => {
      const q = inputText.toLowerCase();
      let targetId = null;
      let analysisText = "";

      const matchedCard = CARD_QUERY_MATCHERS.find(({ keywords }) => keywords.some(keyword => q.includes(keyword)));
      targetId = matchedCard?.targetId || 'line_progress';

      if (targetId) {
        setFocusedCardId(targetId);
        const initialInsight = getInitialInsight(targetId, cards);
        setConversation([{ sender: 'ai', text: initialInsight }]);
        // setFocusedCardState({ activeTab: 'AI总结' }); // 不再需要切换Tab
      }
      setInputText('');
    }, 300);
  };

  // Copilot 面板内的查询处理
  const handleCopilotQuery = (query) => {
    if (!query.trim()) {
      setConversation(prev => [...prev, { sender: 'ai', text: '请先输入一个问题，然后回车或点击发送，例如“对比阶段表现”'}]);
      return;
    }
    if (isAiThinking) return;

    const userMessage = { sender: 'user', text: query };
    setConversation(prev => [...prev, userMessage]);
    setCopilotInputText('');
    setIsAiThinking(true);

    setTimeout(() => {
      const q = query.toLowerCase();
      let aiResponse = {
        sender: 'ai',
        text: '当前公开版只保留交互结构和演示数据。你可以尝试继续追问：总体进度、趋势变化、结构分布、风险摘要、汇报口径。',
      };

      if (q.includes('切换到') || q.includes('看看')) {
        if (q.includes('年度')) {
          aiResponse.text = '已为您定位到【年度情况】部分，请向下滚动查看通用年度示例数据。';
        } else if (q.includes('月度')) {
          aiResponse.text = '已为您定位到【月度计划与情况】部分，请向下滚动查看通用月度示例数据。';
        } else if (q.includes('架次') || q.includes('明细')) {
          aiResponse.text = '已为您定位到【架次情况】部分，请向下滚动查看通用明细示例。';
        } else if (q.includes('总结') || q.includes('概览')) {
          aiResponse.text = '已为您定位到【AI总结】部分，这里展示的是围绕当前卡片生成的通用演示总结。';
        }
      } else if (!focusedCardId && (q.includes('总结') || q.includes('整体') || q.includes('首页'))) {
        aiResponse.text = '从当前首页整体看，公开版主要用于演示多卡片看板布局、聚焦分析和汇报切换，不表达任何真实业务结论。';
      } else if (!focusedCardId && (q.includes('风险') || q.includes('异常'))) {
        aiResponse.text = '当前公开版中，“总体进度总览”和“容量对比概览”更适合用来演示风险定位和异常说明的交互路径。';
      } else if (!focusedCardId && (q.includes('汇报') || q.includes('摘要'))) {
        aiResponse.text = '建议按“先讲结构，再讲状态，再讲交互能力”的方式介绍公开版，这样最适合开发或方案沟通。';
      } else if (focusedCardId) {
        aiResponse = {
          sender: 'ai',
          text: `当前卡片“${cards.find((card) => card.id === focusedCardId)?.title || '示例卡片'}”使用的是通用演示数据。你可以继续围绕完成率、趋势变化、结构分布或行动建议进行追问。`,
          chart: {
            type: 'bar',
            data: [
              { name: '阶段A', '计划值': 72, '实际值': 68 },
              { name: '阶段B', '计划值': 84, '实际值': 79 },
              { name: '阶段C', '计划值': 66, '实际值': 61 },
            ],
          },
        };
      }

      setConversation(prev => [...prev, aiResponse]);
      setIsAiThinking(false);
    }, 800);
  };

  const handleReset = () => {
    setFocusedCardId(null);
    setInputText('');
    setConversation([]);
  };

  const handleToggleHomeCopilot = () => {
    setIsHomeCopilotOpen(prev => {
      const next = !prev;
      if (next) {
        setFocusedCardId(null);
        setConversation([{ sender: 'ai', text: HOME_INITIAL_INSIGHT }]);
      } else {
        setConversation([]);
        setCopilotInputText('');
      }
      return next;
    });
  };

  const updateSlot = (index, field, value) => {
    const newSlots = [...userConfig.slots];
    newSlots[index][field] = value;
    setUserConfig({ ...userConfig, slots: newSlots });
  };

  const addSlot = () => setUserConfig({ ...userConfig, slots: [...userConfig.slots, { key: '', value: '' }] });

  const removeSlot = (index) => {
    const newSlots = userConfig.slots.filter((_, i) => i !== index);
    setUserConfig({ ...userConfig, slots: newSlots });
  };

  const updateCardLayout = (cardId, field, value) => {
    setCards(prev => prev.map(card => (
      card.id === cardId
        ? {
            ...card,
            layout: {
              ...card.layout,
              [field]: value,
            },
          }
        : card
    )));
  };

  const handleDeleteCard = (cardId) => {
    const targetCard = cards.find(card => card.id === cardId);
    if (!targetCard) return;
    const shouldDelete = window.confirm(`确认删除看板“${targetCard.title}”吗？此操作无法撤销。`);
    if (!shouldDelete) return;

    setCards(prev => prev.filter(card => card.id !== cardId));

    if (focusedCardId === cardId) {
      setFocusedCardId(null);
      setConversation([]);
    }
  };

  const reorderCards = (fromId, toId) => {
    if (!fromId || !toId || fromId === toId) return;

    setCards(prev => {
      const fromIndex = prev.findIndex(card => card.id === fromId);
      const toIndex = prev.findIndex(card => card.id === toId);
      if (fromIndex === -1 || toIndex === -1) return prev;

      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const handleLayoutDragStart = (cardId) => {
    setDraggingCardId(cardId);
  };

  const handleLayoutDrop = (targetCardId) => {
    reorderCards(draggingCardId, targetCardId);
    setDraggingCardId(null);
    setDragOverCardId(null);
  };

  const handleLayoutDragEnd = () => {
    setDraggingCardId(null);
    setDragOverCardId(null);
  };

  useEffect(() => {
    if (conversation.length > 0 || isAiThinking) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [conversation, isAiThinking]);

  useEffect(() => {
    if (currentView !== 'chat') return;
    chatMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatSessions, currentView, selectedChatId, isAiThinking]);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsReportMode(false);
      }
    };

    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;

      if (isReportMode && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
        return;
      }

      if (isGlobalConfigOpen) {
        setIsGlobalConfigOpen(false);
      } else if (isCreateThemeOpen) {
        setIsCreateThemeOpen(false);
      } else if (editingCard) {
        setEditingCard(null);
      } else if (isThemeQuickNavOpen) {
        setIsThemeQuickNavOpen(false);
      } else if (isNavOpen) {
        setIsNavOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editingCard, isCreateThemeOpen, isGlobalConfigOpen, isNavOpen, isReportMode, isThemeQuickNavOpen]);

  useEffect(() => {
    const container = dashboardScrollRef.current;
    if (!container || currentView !== 'dashboard') return;

    const handleScroll = () => {
      const headerOffset = isReportMode ? 24 : 120;
      let currentCardId = cards[0]?.id || null;
      let smallestDelta = Number.POSITIVE_INFINITY;

      cards.forEach((card) => {
        const node = cardRefs.current[card.id];
        if (!node) return;
        const delta = Math.abs(node.offsetTop - container.scrollTop - headerOffset);
        if (delta < smallestDelta) {
          smallestDelta = delta;
          currentCardId = card.id;
        }
      });

      if (currentCardId) {
        setActiveNavCardId(currentCardId);
      }
    };

    handleScroll();
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [cards, currentView, isReportMode, isHomeCopilotOpen]);

  const handleScrollToCard = (cardId) => {
    const container = dashboardScrollRef.current;
    const target = cardRefs.current[cardId];
    if (!container || !target) return;

    const topOffset = isReportMode ? 20 : 88;

    container.scrollTo({
      top: Math.max(0, target.offsetTop - topOffset),
      behavior: 'smooth',
    });
    setActiveNavCardId(cardId);
  };

  const handleToggleReportMode = async () => {
    const next = !isReportMode;
    setIsReportMode(next);
    setIsNavOpen(next ? true : isNavOpen);
    if (next) {
      setIsHomeCopilotOpen(false);
    }

    try {
      if (next) {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        }
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error('Fullscreen toggle failed', error);
    }
  };

  const handleEnterTheme = (themeId) => {
    const targetTheme = THEME_HUB_ITEMS.find((item) => item.id === themeId);
    if (!targetTheme || targetTheme.status !== 'available') return;
    navigateWithinShell({
      shell: shellMode,
      view: DASHBOARD_VIEW,
      themeId,
      chatId: selectedChatId,
    });
  };

  const handleToggleFavoriteTheme = (themeId) => {
    setFavoriteThemeIds((prev) => {
      if (prev.includes(themeId)) {
        const next = prev.filter((id) => id !== themeId);
        return next.length ? next : [themeId];
      }
      return [...prev, themeId];
    });
  };

  const handleQuickThemeSwitch = (themeId) => {
    const targetTheme = THEME_HUB_ITEMS.find((item) => item.id === themeId);
    if (!targetTheme || targetTheme.status !== 'available') return;
    setCustomThemeMeta(null);
    setFocusedCardId(null);
    setConversation([]);
    setInputText('');
    setCopilotInputText('');
    setIsHomeCopilotOpen(false);
    setIsNavOpen(false);
    setIsThemeQuickNavOpen(false);
    navigateWithinShell({
      shell: shellMode,
      view: DASHBOARD_VIEW,
      themeId,
      chatId: selectedChatId,
    });
    dashboardScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenChat = (chatId) => {
    setFocusedCardId(null);
    setIsReportMode(false);
    navigateWithinShell({
      shell: AI_SHELL,
      view: CHAT_VIEW,
      themeId: activeThemeId,
      chatId,
    });
  };

  const handleOpenSystemHub = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setFocusedCardId(null);
    setIsReportMode(false);
    openTopicShellInNewTab({ view: HUB_VIEW, themeId: activeThemeId });
  };

  const handleOpenThemeHistory = (themeId) => {
    if (themeId === 'custom_create' && customThemeMeta) {
      setActiveThemeId('custom_create');
      navigateWithinShell({
        shell: shellMode,
        view: DASHBOARD_VIEW,
        themeId: 'custom_create',
        chatId: selectedChatId,
      });
      return;
    }

    handleQuickThemeSwitch(themeId);
  };

  const handleCreateNewChat = () => {
    const newChatId = `chat_${Date.now()}`;
    const now = getNowTimestamp();
    setChatSessions((prev) => [
      {
        id: newChatId,
        title: '新对话',
        updatedAt: now,
        messages: [],
      },
      ...prev,
    ]);
    setChatInputText('');
    navigateWithinShell({
      shell: AI_SHELL,
      view: CHAT_VIEW,
      themeId: activeThemeId,
      chatId: newChatId,
    });
  };

  const handleSubmitChat = () => {
    const query = chatInputText.trim();
    if (!query || !selectedChatId || isAiThinking) return;
    const currentChatId = selectedChatId;

    const userMessage = { sender: 'user', text: query };
    const now = getNowTimestamp();

    setChatSessions((prev) => prev.map((session) => (
      session.id === selectedChatId
        ? {
            ...session,
            title: session.messages.length === 0 ? buildChatTitle(query) : session.title,
            updatedAt: now,
            messages: [...session.messages, userMessage],
          }
        : session
    )));
    setChatInputText('');
    setIsAiThinking(true);

    setTimeout(() => {
      const aiMessage = { sender: 'ai', text: getGeneralAiReply(query) };
      const replyTime = getNowTimestamp();
      setChatSessions((prev) => {
        const next = prev.map((session) => (
          session.id === currentChatId
            ? {
                ...session,
                updatedAt: replyTime,
                messages: [...session.messages, aiMessage],
              }
            : session
        ));

        return [...next].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      });
      setIsAiThinking(false);
    }, 700);
  };

  const handleOpenCreateTheme = () => {
    setNewThemeName('');
    setNewThemeDataSource('');
    setIsCreateThemeOpen(true);
  };

  const handleCreateTheme = () => {
    if (!newThemeName.trim()) {
      alert('请先输入主题名称。');
      return;
    }
    if (!newThemeDataSource.trim()) {
      alert('请先输入数据源名称。');
      return;
    }

    setCustomThemeMeta({
      id: 'custom_create',
      title: newThemeName.trim(),
      dataSource: newThemeDataSource.trim(),
      updatedAt: getNowTimestamp(),
    });
    setActiveThemeId('custom_create');
    navigateWithinShell({
      shell: shellMode,
      view: DASHBOARD_VIEW,
      themeId: 'custom_create',
      chatId: selectedChatId,
    });
    setIsCreateThemeOpen(false);
    setFocusedCardId(null);
    setConversation([]);
    setInputText('');
    setCopilotInputText('');
    setIsHomeCopilotOpen(false);
    setIsEditMode(true);
    setEditingCard({
      id: `custom_${Date.now()}`,
      title: newThemeName.trim(),
      cells: [],
      datasetId: 'production_schedule',
      analysisPrompt: `基于主题：${newThemeName.trim()}，数据源：${newThemeDataSource.trim()} 创建专题`,
    });
  };

  const handleBackToTopicHub = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    setFocusedCardId(null);
    setConversation([]);
    setInputText('');
    setCopilotInputText('');
    setIsHomeCopilotOpen(false);
    setEditingCard(null);
    setIsEditMode(false);
    setIsGlobalConfigOpen(false);
    setIsCreateThemeOpen(false);
    setIsNavOpen(false);
    setIsThemeQuickNavOpen(false);
    setIsReportMode(false);

    navigateWithinShell({
      shell: TOPIC_SHELL,
      view: HUB_VIEW,
      themeId: activeThemeId,
      chatId: selectedChatId,
    });
  };

  const activeTheme = activeThemeId === 'custom_create'
    ? customThemeMeta || { id: 'custom_create', title: newThemeName || '新建专题' }
    : THEME_HUB_ITEMS.find((item) => item.id === activeThemeId) || THEME_HUB_ITEMS[0];
  const favoriteThemes = favoriteThemeIds
    .map((id) => THEME_HUB_ITEMS.find((item) => item.id === id))
    .filter(Boolean);
  const activeChatSession = chatSessions.find((session) => session.id === selectedChatId) || chatSessions[0] || null;
  const themeHistoryItems = THEME_HUB_ITEMS
    .filter((item) => item.status === 'available')
    .map((item) => ({
      id: item.id,
      type: 'theme',
      title: item.title,
      updatedAt: item.savedAt || item.createdAt || '2026-01-01 00:00',
      description: item.description,
    }));
  const customThemeHistoryItem = customThemeMeta ? [{
    id: customThemeMeta.id,
    type: 'theme',
    title: customThemeMeta.title,
    updatedAt: customThemeMeta.updatedAt || '2026-01-01 00:00',
    description: customThemeMeta.dataSource,
  }] : [];
  const mixedHistoryItems = [...themeHistoryItems, ...customThemeHistoryItem, ...chatSessions.map((session) => ({
    id: session.id,
    type: 'chat',
    title: session.title,
    updatedAt: session.updatedAt,
    description: session.messages[session.messages.length - 1]?.text || '点击继续对话',
  }))].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const showWorkspaceSidebar = shellMode === AI_SHELL && !(currentView === DASHBOARD_VIEW && isReportMode);

  const renderCreateThemeModal = () => (
    <AnimatePresence>
      {isCreateThemeOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCreateThemeOpen(false)}
            className="fixed inset-0 z-30 bg-slate-950/55 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="fixed left-1/2 top-1/2 z-40 w-[min(92vw,34rem)] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-slate-700/80 bg-slate-900/94 p-8 shadow-[0_24px_80px_rgba(2,6,23,0.46)] backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl font-bold text-white">新建专题</h2>
              <button
                onClick={() => setIsCreateThemeOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-white/10 hover:text-white"
                aria-label="关闭创建专题"
              >
                <X size={18} />
              </button>
            </div>
            <div className="mt-8 space-y-3">
              <label className="block text-sm font-semibold text-slate-300">主题名称</label>
              <input
                value={newThemeName}
                onChange={(e) => setNewThemeName(e.target.value)}
                placeholder="请输入专题名称"
                className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-base text-white outline-none transition focus:border-cyan-500"
              />
            </div>
            <div className="mt-5 space-y-3">
              <label className="block text-sm font-semibold text-slate-300">数据源</label>
              <input
                value={newThemeDataSource}
                onChange={(e) => setNewThemeDataSource(e.target.value)}
                placeholder="请输入数据源名称"
                className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-base text-white outline-none transition focus:border-cyan-500"
              />
            </div>
            <div className="mt-8 flex justify-end gap-3">
              <button
                onClick={() => setIsCreateThemeOpen(false)}
                className="rounded-2xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
              >
                取消
              </button>
              <button
                onClick={handleCreateTheme}
                className="rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
              >
                创建专题
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  const renderChatWorkspace = () => (
    <div className="flex h-full flex-col bg-[#f7f8fa] text-slate-900">
      <div className="flex-1 overflow-y-auto custom-scrollbar px-6 py-10 md:px-10">
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col">
          {activeChatSession?.messages.length ? (
            <>
              <div className="space-y-6 pb-16">
                {activeChatSession.messages.map((msg, index) => (
                  <div key={`${activeChatSession.id}-${index}`} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'items-start'}`}>
                    {msg.sender === 'ai' && (
                      <div className="mt-1 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-indigo-600 shadow-sm">
                        <Sparkles size={15} />
                      </div>
                    )}
                    <div className={`max-w-[78%] rounded-[1.5rem] px-5 py-4 text-sm leading-7 shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-slate-900 text-white rounded-br-md'
                        : 'border border-slate-200 bg-white text-slate-700 rounded-bl-md shadow-[0_12px_28px_rgba(15,23,42,0.04)]'
                    }`}>
                      {msg.sender === 'ai' && index === activeChatSession.messages.length - 1 && !isAiThinking ? <Typewriter text={msg.text} /> : <p className="whitespace-pre-wrap">{msg.text}</p>}
                    </div>
                  </div>
                ))}
                {isAiThinking && (
                  <div className="flex gap-3 items-start">
                    <div className="mt-1 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-indigo-600 shadow-sm">
                      <Sparkles size={15} />
                    </div>
                    <div className="rounded-[1.25rem] border border-slate-200 bg-white px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse"></span>
                        <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse [animation-delay:0.2s]"></span>
                        <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse [animation-delay:0.4s]"></span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatMessagesEndRef} />
              </div>
            </>
          ) : (
            <div className="flex min-h-full flex-1 flex-col items-center justify-center px-6 pb-28 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-[2rem] border border-slate-200 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
                <img src={reactLogo} alt="平台Logo" className="h-12 w-12 object-contain" />
              </div>
              <h1 className="mt-8 text-5xl font-semibold tracking-tight text-slate-900">你好，我是Nova</h1>
             
            </div>
          )}
        </div>
      </div>

      <div className="bg-[#f7f8fa] px-6 pb-8 md:px-10">
        <div className="mx-auto w-full max-w-5xl">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_18px_56px_rgba(15,23,42,0.05)]">
            <textarea
              value={chatInputText}
              onChange={(e) => setChatInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmitChat();
                }
              }}
              placeholder="输入你的问题，或从左侧切到某个专题记录..."
              className="min-h-[6rem] w-full resize-none border-0 bg-transparent text-base leading-7 text-slate-800 outline-none placeholder:text-slate-400"
            />
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="text-sm text-slate-400">普通问答模式</div>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition hover:border-slate-300 hover:text-slate-700"
                aria-label="语音输入"
                title="语音输入（演示）"
              >
                <Mic size={18} />
              </button>
              <button
                type="button"
                onClick={handleSubmitChat}
                disabled={!chatInputText.trim() || isAiThinking}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                aria-label="发送消息"
              >
                <Send size={18} />
              </button>
            </div>
          </div>

          {!activeChatSession?.messages.length && (
            <div className="mt-6">
              <div className="mb-3 text-sm font-medium text-slate-600">收藏专题快捷入口</div>
              <div className="flex gap-4 overflow-x-auto custom-scrollbar pb-2">
                {favoriteThemes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => handleQuickThemeSwitch(theme.id)}
                    className="group min-w-[18rem] flex-shrink-0 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white text-left shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:border-slate-300"
                  >
                    <div className={`relative h-28 overflow-hidden border-b border-slate-100 bg-gradient-to-br ${CHAT_THEME_COVER_CLASS[theme.coverTheme] || CHAT_THEME_COVER_CLASS.cyan}`}>
                      <div className="absolute left-6 top-5 h-16 w-16 rounded-full bg-white/40 blur-2xl" />
                      <div className="absolute right-6 top-5 h-20 w-20 rounded-full bg-white/50 blur-2xl" />
                      <div className="absolute left-5 top-5 inline-flex rounded-full border border-white/70 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                        已收藏专题
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="line-clamp-2 text-sm font-bold leading-6 text-slate-800">{theme.title}</div>
                      <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                        <span>{theme.savedAt || theme.createdAt}</span>
                        <ChevronRight size={15} className="transition group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderHubWorkspace = () => (
    <ThemeHub
      items={THEME_HUB_ITEMS}
      onEnterTheme={handleEnterTheme}
      displayTheme={displayTheme}
      onToggleTheme={() => setDisplayTheme((prev) => prev === 'projection' ? 'dark' : 'projection')}
      favoriteThemeIds={favoriteThemeIds}
      onToggleFavorite={handleToggleFavoriteTheme}
      onCreateTheme={handleOpenCreateTheme}
    />
  );

  const renderDashboardWorkspace = () => (
    <div className={`relative h-full overflow-hidden ${isReportMode ? 'pt-0' : 'pt-16'}`}>
      <header className={`absolute top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-800/50 bg-[#0B1120]/80 px-8 backdrop-blur-md transition-all duration-200 ease-out ${isReportMode ? 'pointer-events-none -translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
        <div className="flex items-center gap-3">
          {shellMode === TOPIC_SHELL && (
            <button
              onClick={handleBackToTopicHub}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-800/60 text-slate-300 transition hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-white"
              aria-label="返回专题列表"
              title="返回专题列表"
            >
              <ArrowLeft size={16} />
            </button>
          )}
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-cyan-200/70 bg-white/90 shadow-[0_0_15px_rgba(6,182,212,0.18)]">
            <img src={reactLogo} alt="平台Logo" className="h-7 w-7 object-contain" />
          </div>
        </div>
        <div className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <h1 className="max-w-[48rem] px-6 text-center text-2xl font-bold tracking-wide text-white">{activeTheme?.title || '业务分析平台'}</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-xs font-mono text-cyan-500 animate-pulse md:block">● LIVE</span>
          <button
            onClick={handleToggleGlobalConfig}
            className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-3 py-2 text-slate-300 transition-colors hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-white"
            aria-label="AI配置"
            title="AI 配置"
          >
            <Cog size={16} />
            <span className="hidden text-sm font-medium lg:inline">全局配置</span>
          </button>
          <button
            onClick={handleToggleEditMode}
            className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-3 py-2 text-slate-300 transition-colors hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-white"
            aria-label={isEditMode ? '完成编辑' : '看板编辑'}
            title={isEditMode ? '完成编辑' : '看板编辑'}
          >
            {isEditMode ? <Save size={16} /> : <Settings size={16} />}
            <span className="hidden text-sm font-medium lg:inline">{isEditMode ? '完成编辑' : '看板编辑'}</span>
          </button>
          <button
            onClick={handleToggleReportMode}
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 transition-colors ${
              isReportMode
                ? 'border-cyan-400/60 bg-cyan-500/20 text-white'
                : 'border-slate-700 bg-slate-800/60 text-slate-300 hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-white'
            }`}
            aria-label="汇报模式"
            title="汇报模式"
          >
            {isReportMode ? <Minimize2 size={16} /> : <Presentation size={16} />}
            <span className="hidden text-sm font-medium lg:inline">{isReportMode ? '退出汇报模式' : '汇报模式'}</span>
          </button>
        </div>
      </header>

      <main ref={dashboardScrollRef} className="h-full overflow-y-auto custom-scrollbar">
        <div className={`grid auto-rows-auto gap-6 p-6 transition-[grid-template-columns] duration-200 ease-out ${isReportMode ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'}`}>
          {cards.map((card) => {
            const summaryMode = isReportMode ? 'presentation' : getCardSummaryMode(card);
            const isDragging = draggingCardId === card.id;
            const isDropTarget = dragOverCardId === card.id && draggingCardId !== card.id;

            return (
              <motion.div
                key={card.id}
                ref={(node) => {
                  if (node) {
                    cardRefs.current[card.id] = node;
                  } else {
                    delete cardRefs.current[card.id];
                  }
                }}
                layoutId={`card-container-${card.id}`}
                animate={{ opacity: focusedCardId && focusedCardId !== card.id ? 0.2 : 1 }}
                transition={{ duration: 0.18 }}
                draggable={isEditMode && !focusedCardId}
                onDragStart={() => {
                  if (!isEditMode || focusedCardId) return;
                  handleLayoutDragStart(card.id);
                }}
                onDragEnd={handleLayoutDragEnd}
                onDragOver={(e) => {
                  if (!isEditMode) return;
                  if (!draggingCardId || draggingCardId === card.id) return;
                  e.preventDefault();
                  setDragOverCardId(card.id);
                }}
                onDrop={() => {
                  if (!isEditMode) return;
                  handleLayoutDrop(card.id);
                }}
                className={`relative flex flex-col rounded-2xl border border-slate-700/80 bg-slate-800/20 p-6 transition-all duration-300 ${isReportMode ? 'dashboard-presentation-card dashboard-report-card min-h-[calc(100vh-6rem)] md:col-span-1 xl:col-span-1' : getHomepageCardClass(card)}
                  ${focusedCardId && focusedCardId !== card.id ? 'pointer-events-none' : ''}
                  ${!focusedCardId ? 'hover:border-cyan-600/60' : ''}
                  ${!focusedCardId && isEditMode ? 'cursor-grab active:cursor-grabbing' : ''}
                  ${isDragging ? 'scale-[0.985] opacity-60' : ''}
                  ${isDropTarget ? 'ring-2 ring-cyan-400/70 ring-offset-2 ring-offset-[#0B1120] border-cyan-400/70' : ''}
                  ${!isReportMode && card.layout?.width === 'full' ? 'dashboard-presentation-card' : ''}`}
              >
                {isDropTarget && <div className="absolute inset-x-5 top-2 z-10 h-1 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.6)]" />}
                <motion.div className="flex h-full w-full flex-col">
                  <div className="mb-4 flex flex-shrink-0 items-start justify-between border-b border-slate-700/50 pb-3">
                    <div className="min-w-0 flex-1">
                      <div className={`flex items-start gap-2 font-bold text-slate-300 transition-colors group-hover:text-cyan-400 ${summaryMode === 'mini' ? 'text-lg' : 'text-xl'}`}>
                        {!focusedCardId && isEditMode && <GripVertical size={14} className="mt-1 flex-shrink-0 text-slate-600" />}
                        <Box size={16} className="mt-1 flex-shrink-0 text-slate-500 group-hover:text-cyan-500" />
                        <span className="dashboard-title-truncate">{card.title}</span>
                      </div>
                      <p className={`mt-1 text-slate-500 ${summaryMode === 'mini' ? 'text-[11px]' : 'text-xs'}`}>首页按缩略模式展示，放大后查看完整细节</p>
                    </div>
                    {isEditMode && card.type === 'custom' ? (
                      <div className="ml-3 flex items-center gap-2">
                        <button
                          onClick={() => handleEditCard(card)}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-500/40 hover:bg-slate-800 hover:text-white"
                          aria-label="编辑看板"
                        >
                          <Pencil size={15} />
                          编辑卡片
                        </button>
                        <button
                          onClick={() => handleDeleteCard(card.id)}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
                          aria-label="删除看板"
                        >
                          <Trash2 size={15} />
                          删除卡片
                        </button>
                      </div>
                    ) : (
                      !isEditMode && (
                        <motion.button
                          onClick={() => {
                            setFocusedCardId(card.id);
                            const initialInsight = getInitialInsight(card.id, cards);
                            setConversation([{ sender: 'ai', text: initialInsight }]);
                          }}
                          className="rounded-full p-2 -mr-2 -mt-2 text-slate-500 transition-colors hover:bg-cyan-500/10 hover:text-cyan-400"
                          aria-label="展开分析"
                        >
                          <Maximize size={18} />
                        </motion.button>
                      )
                    )}
                  </div>

                  <div className="relative flex-1 overflow-hidden">
                    <DynamicCard
                      data={card}
                      isFocused={false}
                      summaryMode={summaryMode}
                      showOverflowMask={summaryMode === 'mini' || summaryMode === 'compact'}
                    />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}

          {isEditMode && (
            editingCard ? (
              <div className="group relative flex h-[85vh] flex-col rounded-2xl border-2 border-cyan-500 bg-slate-800/20 p-6 ring-4 ring-cyan-500/20 transition-all duration-300">
                <div className="mb-4 flex flex-shrink-0 items-start justify-between border-b border-slate-700/50 pb-3">
                  <div>
                    <div className="flex items-center gap-2 text-xl font-bold text-cyan-400 transition-colors">
                      <Box size={16} className="mt-1 text-cyan-500" /> {editingCard.title}
                    </div>
                  </div>
                </div>
                <div className="relative flex-1 overflow-hidden">
                  <DynamicCard data={{ type: 'custom', title: editingCard.title, config: editingCard.cells }} isFocused={false} />
                </div>
              </div>
            ) : (
              <button
                onClick={handleStartAddNewCard}
                className="flex h-[85vh] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-600 text-slate-500 transition-all duration-300 hover:border-slate-500 hover:bg-slate-800/40 hover:text-slate-400"
              >
                <Plus size={48} />
                <span className="mt-4 text-lg font-bold">添加新卡片</span>
              </button>
            )
          )}
        </div>
      </main>
    </div>
  );

  const renderWorkspace = () => {
    if (currentView === 'dashboard') return renderDashboardWorkspace();
    if (currentView === 'hub') return renderHubWorkspace();
    return renderChatWorkspace();
  };

  return (
    <div className={`theme-shell theme-${displayTheme} relative flex h-screen w-screen overflow-hidden bg-[#f7f8fa] font-sans text-slate-200 selection:bg-cyan-500/20`}>
      <div className="flex h-full w-full overflow-hidden">
        {showWorkspaceSidebar && !isSidebarCollapsed && (
          <aside className="flex h-full w-[17.5rem] flex-col border-r border-slate-200 bg-[#f3f4f6]">
            <div className="flex h-full flex-col px-3 pb-3 pt-4">
              <div className="mb-4 flex items-center justify-between px-1">
                <button
                  onClick={() => setIsSidebarCollapsed(true)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition hover:bg-white hover:text-slate-900"
                  aria-label="收起侧边栏"
                >
                  <PanelLeftClose size={18} />
                </button>
              </div>

              <div className="mb-2 space-y-1 px-1">
                <button
                  onClick={handleOpenSystemHub}
                  className={`w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                    currentView === 'hub'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                  }`}
                >
                  业务分析平台（演示卡片）
                </button>
                <button
                  onClick={handleCreateNewChat}
                  className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-white/70 hover:text-slate-900"
                >
                  新建对话
                </button>
              </div>

              <div className="mt-5 px-3 text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">最近记录</div>
              <div className="mt-3 flex-1 space-y-1 overflow-y-auto custom-scrollbar pr-1">
                {mixedHistoryItems.map((item) => {
                  const isActive = item.type === 'chat'
                    ? currentView === 'chat' && selectedChatId === item.id
                    : currentView === 'dashboard' && activeThemeId === item.id;

                  return (
                    <button
                      key={`${item.type}-${item.id}`}
                      onClick={() => item.type === 'chat' ? handleOpenChat(item.id) : handleOpenThemeHistory(item.id)}
                      className={`w-full rounded-xl px-3 py-2.5 text-left transition ${
                        isActive
                          ? 'bg-white shadow-sm'
                          : 'hover:bg-white/70'
                      }`}
                      title={item.title}
                    >
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium text-slate-800">{item.title}</span>
                        {item.type === 'theme' && (
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                            专题
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        )}

        <div className="relative flex-1 overflow-hidden">
          {showWorkspaceSidebar && isSidebarCollapsed && (
            <button
              onClick={() => setIsSidebarCollapsed(false)}
              className="absolute left-0 top-24 z-40 inline-flex h-14 w-9 items-center justify-center rounded-r-2xl border border-l-0 border-slate-200 bg-white text-slate-500 shadow-[0_10px_30px_rgba(15,23,42,0.08)] transition hover:w-10 hover:text-slate-900"
              aria-label="展开侧边栏"
              title="展开侧边栏"
            >
              <PanelLeftOpen size={18} />
            </button>
          )}
          {renderWorkspace()}
        </div>
      </div>

      {renderCreateThemeModal()}

      {!focusedCardId && !editingCard && currentView === 'dashboard' && isReportMode && (
        <>
          <AnimatePresence>
            {isNavOpen && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                onClick={() => setIsNavOpen(false)}
                className="fixed inset-0 z-20 bg-transparent cursor-default"
                aria-label="收起卡片导航"
              />
            )}
          </AnimatePresence>
          <button
            onClick={() => setIsNavOpen((prev) => !prev)}
            className={`dashboard-nav-handle fixed left-4 top-1/2 z-30 -translate-y-1/2 transition-all duration-200 ${isNavOpen ? 'dashboard-nav-handle-open' : ''}`}
            aria-label="卡片导航"
            title="卡片导航"
          >
            <span aria-hidden="true" className="dashboard-nav-handle-bar" />
          </button>

          <AnimatePresence>
            {isNavOpen && (
              <motion.aside
                initial={{ x: -24, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -24, opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                onClick={(e) => e.stopPropagation()}
                className="fixed left-16 top-1/2 z-30 -translate-y-1/2 w-[18rem] rounded-[1.5rem] border border-slate-700/80 bg-slate-900/92 p-4 shadow-[0_18px_56px_rgba(2,6,23,0.42)] backdrop-blur-xl"
              >
                <div className="mb-3 px-2">
                  <div className="text-xs font-semibold tracking-[0.16em] text-cyan-400 uppercase">卡片导航</div>
                  <div className="mt-2 text-sm text-slate-400">点击可快速定位到对应卡片</div>
                </div>
                <div className="space-y-2 max-h-[60vh] overflow-y-auto custom-scrollbar pr-1">
                  {cards.map((card, index) => {
                    const active = activeNavCardId === card.id;
                    return (
                      <button
                        key={card.id}
                        onClick={() => handleScrollToCard(card.id)}
                        className={`w-full rounded-2xl border px-3 py-3 text-left transition ${
                          active
                            ? 'border-cyan-500/50 bg-cyan-500/12 text-white shadow-[0_0_18px_rgba(34,211,238,0.12)]'
                            : 'border-slate-700/70 bg-slate-800/55 text-slate-300 hover:border-cyan-500/30 hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${active ? 'bg-cyan-500 text-white' : 'bg-slate-700 text-slate-300'}`}>{index + 1}</div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold leading-6">{card.title}</div>
                            <div className="mt-1 text-xs text-slate-500">{card.layout?.width === 'full' ? '整屏汇报卡' : card.layout?.width === 'double' ? '双列卡片' : '单列卡片'}</div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </>
      )}

      {!focusedCardId && !editingCard && currentView === 'dashboard' && isReportMode && (
        <>
          <AnimatePresence>
            {isThemeQuickNavOpen && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                onClick={() => setIsThemeQuickNavOpen(false)}
                className="fixed inset-0 z-20 bg-transparent cursor-default"
                aria-label="收起收藏专题"
              />
            )}
          </AnimatePresence>
          <button
            onClick={() => setIsThemeQuickNavOpen((prev) => !prev)}
            className={`dashboard-nav-handle dashboard-theme-handle fixed right-4 top-1/2 z-30 -translate-y-1/2 transition-all duration-200 ${isThemeQuickNavOpen ? 'dashboard-nav-handle-open' : ''}`}
            aria-label="收藏专题"
            title="收藏专题"
          >
            <span aria-hidden="true" className="dashboard-nav-handle-bar" />
          </button>

          <AnimatePresence>
            {isThemeQuickNavOpen && (
              <motion.aside
                initial={{ x: 24, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 24, opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                onClick={(e) => e.stopPropagation()}
                className="fixed right-16 top-1/2 z-30 -translate-y-1/2 w-[18rem] rounded-[1.5rem] border border-slate-700/80 bg-slate-900/92 p-4 shadow-[0_18px_56px_rgba(2,6,23,0.42)] backdrop-blur-xl"
              >
                <div className="mb-3 px-2">
                  <div className="text-xs font-semibold tracking-[0.16em] text-cyan-400 uppercase">收藏专题</div>
                  <div className="mt-2 text-sm text-slate-400">右侧可快速切换到已收藏主题</div>
                </div>
                <div className="space-y-2 max-h-[60vh] overflow-y-auto custom-scrollbar pr-1">
                  {favoriteThemes.map((theme, index) => {
                    const active = activeTheme.id === theme.id;
                    const available = theme.status === 'available';
                    return (
                      <button
                        key={theme.id}
                        onClick={() => available && handleQuickThemeSwitch(theme.id)}
                        disabled={!available}
                        className={`w-full rounded-2xl border px-3 py-3 text-left transition ${
                          active
                            ? 'border-cyan-500/50 bg-cyan-500/12 text-white shadow-[0_0_18px_rgba(34,211,238,0.12)]'
                            : available
                              ? 'border-slate-700/70 bg-slate-800/55 text-slate-300 hover:border-cyan-500/30 hover:bg-slate-800'
                              : 'border-slate-800/80 bg-slate-900/40 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            active
                              ? 'bg-cyan-500 text-white'
                              : available
                                ? 'bg-slate-700 text-slate-300'
                                : 'bg-slate-800 text-slate-500'
                          }`}>
                            {index + 1}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold leading-6">{theme.title}</div>
                            <div className="mt-1 text-xs text-slate-500">{active ? '当前专题' : available ? '可快速切换' : '不可用'}</div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </>
      )}

      {/* --- 聚焦模式 (Focus View) --- */}
      <AnimatePresence>
        {focusedCardId && (
          <>
            {/* 遮罩层 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleReset}
              className="fixed inset-0 bg-[#0B1120]/90 z-40 backdrop-blur-sm cursor-pointer"
            />

            {/* 聚焦卡片 */}
            <motion.div 
              layoutId={`card-container-${focusedCardId}`}
              className="fixed inset-0 bg-[#0f172a] border-0 shadow-[0_0_60px_rgba(6,182,212,0.12)] flex flex-col z-50 overflow-hidden"
            >
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.2, duration: 0.4 } }}
                className="w-full h-full flex flex-col"
              >
                {/* 固定头部 */}
                <div className="flex justify-between items-center px-8 py-6 flex-shrink-0 border-b border-slate-800">
                  <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                    <Activity className="text-cyan-400" />
                    {cards.find(c => c.id === focusedCardId)?.title}
                  </h2>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setLayoutMode(prev => prev === 'bottom' ? 'right' : 'bottom')}
                      className="p-2 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition"
                      title="切换布局"
                    >
                      <LayoutDashboard size={18} />
                    </button>
                    <button onClick={handleReset} className="p-2 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition z-50"><X /></button>
                  </div>
                </div>
                
                {/* --- 新的、可切换的布局容器 --- */}
                <div className={`flex-1 flex overflow-hidden ${layoutMode === 'right' ? 'flex-row' : 'flex-col'}`}>
                  
                  {/* Pane 1: 数据卡片内容 */}
                  <div className={`focused-detail-pane overflow-y-auto custom-scrollbar p-8 ${layoutMode === 'right' ? 'w-[68%] border-r' : 'h-[68%] border-b'} border-slate-800`}>
                    <DynamicCard 
                      data={cards.find(c => c.id === focusedCardId) || {}}
                      isFocused={true}
                    />
                  </div>

                  {/* Pane 2: AI Copilot 交互区 */}
                  <div className={`flex flex-col overflow-hidden ${layoutMode === 'right' ? 'w-[32%]' : 'h-[32%]'}`}>
                    <div className="px-8 pt-6 pb-3 flex-shrink-0">
                      <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
                        <Bot size={20} />
                        AI 交互分析
                      </h3>
                      <hr className="mt-3 border-slate-700/50" />
                    </div>
                    {/* 对话历史 (可滚动) */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar px-8">
                      <div className="space-y-6 pb-4">
                        {conversation.map((msg, index) => (
                          <div key={index} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'items-start'}`}>
                            {msg.sender === 'ai' && (
                              <div className="flex-shrink-0 w-8 h-8 bg-cyan-900/50 border border-cyan-500/30 rounded-full flex items-center justify-center">
                                <Bot size={16} className={`text-cyan-400 ${isAiThinking && index === conversation.length -1 ? 'animate-pulse' : ''}`} />
                              </div>
                            )}
                            {msg.sender === 'user' ? (
                              <div className="max-w-[84%] p-4 rounded-lg text-base bg-blue-600 text-white rounded-br-none">
                                {msg.text}
                              </div>
                            ) : (
                              <div className="max-w-[84%] p-4 rounded-lg text-lg bg-slate-800/70 text-slate-300 rounded-bl-none border border-slate-700/50 shadow-md leading-relaxed">
                                {index === conversation.length - 1 && !isAiThinking ? (
                                  <Typewriter text={msg.text} />
                                ) : (
                                  <p className="whitespace-pre-wrap">{msg.text}</p>
                                )}
                                <ConversationChart chart={msg.chart} />
                              </div>
                            )}
                          </div>
                        ))}
                        {isAiThinking && (
                          <div className="flex gap-3 animate-in fade-in duration-300 items-start">
                            <div className="flex-shrink-0 w-8 h-8 bg-cyan-900/50 border border-cyan-500/30 rounded-full flex items-center justify-center">
                              <Bot size={16} className="text-cyan-400" />
                            </div>
                            <div className="p-3 rounded-lg bg-slate-800 flex items-center">
                                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse [animation-delay:0s]"></span>
                                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse [animation-delay:0.2s] ml-1.5"></span>
                                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse [animation-delay:0.4s] ml-1.5"></span>
                            </div>
                          </div>
                        )}
                        <div ref={messagesEndRef} />
                      </div>
                    </div>
                    
                    {/* 固定底部输入框 */}
                    <div className="p-6 border-t border-slate-800 bg-[#0f172a]/80 backdrop-blur-sm flex-shrink-0">
                      <div className="relative">
                        <input
                          value={copilotInputText}
                          onChange={(e) => setCopilotInputText(e.target.value)}
                          onKeyDown={(e) => { if (e.key === 'Enter') { handleCopilotQuery(copilotInputText); } }}
                          placeholder="继续提问以深入分析..."
                          disabled={isAiThinking}
                          className="w-full bg-slate-800 border border-slate-600 rounded-lg pl-4 pr-12 py-4 text-base text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-cyan-500 transition disabled:opacity-50"
                        />
                        <button onClick={() => handleCopilotQuery(copilotInputText)} disabled={isAiThinking} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-white hover:bg-cyan-600 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed">
                          <Send size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- 编辑面板 (覆盖式) --- */}
      <AnimatePresence>
        {isEditMode && editingCard && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingCard(null)}
              className="fixed inset-0 z-30 bg-transparent"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="fixed top-0 right-0 w-[min(96vw,112rem)] h-screen bg-slate-900 border-l border-slate-700 shadow-2xl z-40"
            >
              <ConfigModal
                boardConfig={editingCard}
                onConfigChange={setEditingCard}
                onSave={handleSaveCard}
                onSaveDraft={handleSaveCardDraft}
                onClose={() => setEditingCard(null)}
                userConfig={userConfig}
                setUserConfig={setUserConfig}
                displayTheme={displayTheme}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

       {/* 全局配置抽屉 */}
       <AnimatePresence>
        {isGlobalConfigOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleToggleGlobalConfig}
              className="fixed inset-0 z-30 bg-transparent"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="fixed top-0 right-0 w-[45rem] h-screen overflow-y-auto custom-scrollbar bg-slate-900 border-l border-slate-700 shadow-2xl z-40"
            >
            <div className="p-6 min-h-full">
              <button onClick={handleToggleGlobalConfig} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full text-white/50 hover:text-white transition z-50"><X /></button>
              <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">全局配置</h2>
                  <p className="text-slate-400">这里单独承载大模型基础配置，右侧设置只保留 BI 画布编辑。</p>
                </div>

                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-200 border-b border-slate-700/50 pb-4 mb-5">展示主题</h3>
                  <div className="grid grid-cols-2 gap-4 max-w-2xl">
                    {[
                      {
                        key: 'projection',
                        title: '投影汇报版',
                        desc: '浅色科技感，更适合幕布、会议室投影和远距离观看。',
                      },
                      {
                        key: 'dark',
                        title: '控制室深色版',
                        desc: '保留当前深色驾驶舱氛围，更适合本机屏幕和近距离演示。',
                      },
                    ].map((theme) => {
                      const active = displayTheme === theme.key;
                      return (
                        <button
                          key={theme.key}
                          onClick={() => setDisplayTheme(theme.key)}
                          className={`text-left rounded-2xl border p-4 transition-all ${active ? 'border-cyan-400/70 bg-cyan-500/10 shadow-[0_0_0_1px_rgba(34,211,238,0.18)]' : 'border-slate-700 bg-slate-900/50 hover:border-cyan-500/40'}`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <div className="text-sm font-bold text-slate-100">{theme.title}</div>
                              <div className="mt-2 text-xs leading-relaxed text-slate-400">{theme.desc}</div>
                            </div>
                            <div className={`h-3 w-3 rounded-full ${active ? 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.7)]' : 'bg-slate-600'}`} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                  <div className="flex justify-between items-center border-b border-slate-700/50 pb-4 mb-5">
                    <div>
                      <h3 className="text-lg font-bold text-slate-200">全局提示词槽位 (Context Slots)</h3>
                      <p className="text-xs text-slate-400 mt-1">配置的键值对将作为隐式 Prompt 伴随每一次对话，精准过滤数据。</p>
                    </div>
                    <button onClick={addSlot} className="flex items-center gap-1.5 bg-cyan-900/50 text-cyan-300 px-4 py-2 rounded-lg text-sm font-bold hover:bg-cyan-800/50 transition border border-cyan-500/20">
                      <Plus size={16}/> 添加槽位
                    </button>
                  </div>

                  <div className="space-y-3">
                    {userConfig.slots.length === 0 && <div className="text-center py-8 text-slate-500 text-sm border-2 border-dashed border-slate-700 rounded-xl">暂无全局参数，请点击右上角添加。</div>}
                    {userConfig.slots.map((slot, idx) => (
                      <div key={idx} className="flex items-center gap-3 bg-slate-900/50 p-2 rounded-xl border border-slate-700 group">
                        <input value={slot.key} onChange={(e) => updateSlot(idx, 'key', e.target.value)} placeholder="键名 (如: 演示范围)" className="w-1/3 text-sm p-2.5 bg-slate-800 border border-slate-600 rounded-lg outline-none focus:border-cyan-500 text-slate-200" />
                        <span className="text-slate-500 font-bold">=</span>
                        <input value={slot.value} onChange={(e) => updateSlot(idx, 'value', e.target.value)} placeholder="键值 (如: 公开版)" className="flex-1 text-sm p-2.5 bg-slate-800 border border-slate-600 rounded-lg outline-none focus:border-cyan-500 text-slate-200" />
                        <button onClick={() => removeSlot(idx)} className="p-2.5 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition">
                          <Trash2 size={18}/>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-slate-200 border-b border-slate-700/50 pb-4 mb-5">AI 助手回复风格</h3>
                  <select value={userConfig.tone} onChange={e => setUserConfig({...userConfig, tone: e.target.value})} className="w-full max-w-md text-sm p-3 border border-slate-600 rounded-xl outline-none focus:border-cyan-500 bg-slate-800 font-medium text-slate-300">
                    <option value="strict">严谨数据型 (高度聚焦卡片展示，不讲废话)</option>
                    <option value="detailed">详尽解读型 (卡片配合趋势分析与详细文字报告)</option>
                  </select>
                </div>

                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
                  <div className="border-b border-slate-700/50 pb-4 mb-5">
                    <h3 className="text-lg font-bold text-slate-200">首页卡片布局</h3>
                    <p className="text-xs text-slate-400 mt-1">调整每张卡片在首页的宽高占比。卡片缩小时会自动切换为概览态，并通过底部渐隐提示仍有更多内容。</p>
                  </div>

                  <div className="space-y-4">
                    {cards.map(card => {
                      const summaryMode = getCardSummaryMode(card);
                      const isDragging = draggingCardId === card.id;
                      const isDropTarget = dragOverCardId === card.id && draggingCardId !== card.id;

                      return (
                        <div
                          key={card.id}
                          draggable
                          onDragStart={() => handleLayoutDragStart(card.id)}
                          onDragEnd={handleLayoutDragEnd}
                          onDragOver={(e) => {
                            e.preventDefault();
                            if (draggingCardId !== card.id) {
                              setDragOverCardId(card.id);
                            }
                          }}
                          onDrop={() => handleLayoutDrop(card.id)}
                          className={`relative rounded-2xl border bg-slate-900/40 p-4 transition-all ${isDragging ? 'border-cyan-500/60 opacity-60 scale-[0.98]' : 'border-slate-700'} ${draggingCardId && !isDragging ? 'hover:border-cyan-500/40' : ''} ${isDropTarget ? 'ring-2 ring-cyan-400/70 border-cyan-400/70' : ''}`}
                        >
                          {isDropTarget && (
                            <div className="absolute inset-x-4 top-2 h-1 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.6)]" />
                          )}
                          <div className="flex items-start justify-between gap-4 mb-4">
                            <div className="flex items-start gap-3 min-w-0">
                              <div className="mt-0.5 cursor-grab text-slate-500 active:cursor-grabbing">
                                <GripVertical size={16} />
                              </div>
                              <div className="min-w-0">
                                <h4 className="text-sm font-bold text-slate-200">{card.title}</h4>
                                <p className="text-xs text-slate-500 mt-1">
                                  当前首页展示模式：{summaryMode === 'full' ? '完整概览' : summaryMode === 'compact' ? '紧凑概览' : '缩略概览'}
                                </p>
                                <p className="text-[11px] text-cyan-400/80 mt-2">拖动左侧把手可调整首页卡片顺序</p>
                              </div>
                            </div>
                            <div className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium text-cyan-300">
                              {CARD_WIDTH_OPTIONS.find(option => option.value === card.layout?.width)?.label} / {CARD_HEIGHT_OPTIONS.find(option => option.value === card.layout?.height)?.label}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <label className="space-y-2">
                              <span className="text-xs font-bold text-slate-400">宽度占比</span>
                              <select
                                value={card.layout?.width || 'single'}
                                onChange={(e) => updateCardLayout(card.id, 'width', e.target.value)}
                                className="w-full text-sm p-3 border border-slate-600 rounded-xl outline-none focus:border-cyan-500 bg-slate-800 font-medium text-slate-300"
                              >
                                {CARD_WIDTH_OPTIONS.map(option => (
                                  <option key={option.value} value={option.value}>{option.label}</option>
                                ))}
                              </select>
                            </label>

                            <label className="space-y-2">
                              <span className="text-xs font-bold text-slate-400">高度占比</span>
                              <select
                                value={card.layout?.height || 'standard'}
                                onChange={(e) => updateCardLayout(card.id, 'height', e.target.value)}
                                className="w-full text-sm p-3 border border-slate-600 rounded-xl outline-none focus:border-cyan-500 bg-slate-800 font-medium text-slate-300"
                              >
                                {CARD_HEIGHT_OPTIONS.map(option => (
                                  <option key={option.value} value={option.value}>{option.label}</option>
                                ))}
                              </select>
                            </label>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}

export default App;
