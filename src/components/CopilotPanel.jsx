import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts';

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

    return (
      <div className="mt-3 h-48 w-full bg-slate-800/50 p-2 rounded-md border border-slate-700">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chart.data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
            <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
            <Tooltip
              cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9', fontSize: '12px' }}
              itemStyle={{ color: '#e2e8f0' }}
            />
            <Legend wrapperStyle={{ fontSize: '10px' }} />
            {keys.map((key, index) => (
              <Bar key={key} dataKey={key} fill={colors[index % colors.length]} radius={[2, 2, 0, 0]} barSize={12} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return null;
};

const CopilotPanel = ({ card, onQuery, conversation, isThinking }) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const handleSend = () => {
    if (inputText.trim()) {
      onQuery(inputText);
      setInputText('');
    }
  };

  useEffect(() => {
    if (conversation.length > 0 || isThinking) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [conversation, isThinking]);

  return (
    <div className="h-full bg-slate-900/80 backdrop-blur-xl border-l-4 border-cyan-500 rounded-r-2xl p-6 flex flex-col shadow-2xl">
      <div className="space-y-2 mb-6">
        <div className="text-cyan-400 text-xs font-bold tracking-widest uppercase">AI Copilot</div>
        <h3 className="text-xl font-bold text-white">交互式分析助手</h3>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar -mr-3 pr-3 space-y-4">
        {conversation.map((msg, index) => (
          <div key={index} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
            {msg.sender === 'ai' && (
              <div className="flex-shrink-0 w-8 h-8 bg-cyan-900/50 border border-cyan-500/30 rounded-full flex items-center justify-center">
                <Bot size={16} className="text-cyan-400" />
              </div>
            )}
            {msg.sender === 'user' ? (
              <div className="max-w-[80%] p-3 rounded-lg text-sm bg-blue-600 text-white rounded-br-none">
                {msg.text}
              </div>
            ) : (
              <div className="max-w-[80%] p-3 rounded-lg text-sm bg-slate-800 text-slate-300 rounded-bl-none">
                {index === conversation.length - 1 && !isThinking ? (
                  <Typewriter text={msg.text} />
                ) : (
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                )}
                {/* 渲染图表 */}
                <ConversationChart chart={msg.chart} />
              </div>
            )}
          </div>
        ))}
        {isThinking && (
          <div className="flex gap-3 animate-in fade-in duration-300">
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

      <div className="mt-6 pt-4 border-t border-white/10">
        <div className="relative">
          <input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="与我对话，操控数据..."
            className="w-full bg-slate-800 border border-slate-600 rounded-lg pl-4 pr-12 py-3 text-sm text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-cyan-500 transition"
          />
          <button onClick={handleSend} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-white hover:bg-cyan-600 rounded-md transition">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CopilotPanel;