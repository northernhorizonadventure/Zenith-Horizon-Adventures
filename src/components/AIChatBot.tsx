import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Compass, Shield, Map } from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export const AIChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [input, setInput] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: "Greetings, voyager! I am **Zenith**, your luxury AI Travel Concierge. I am delighted to help you customize a magical Karakoram journey. Ask me anything, or try a popular query below!"
    }
  ]);
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    
    const userMsg: ChatMessage = { sender: 'user', text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with AI server");
      }

      const data = await response.json();
      const aiMsg: ChatMessage = { sender: 'ai', text: data.text };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: "I apologize, but I am having trouble reaching the high-altitude communication servers right now. Please verify your connection or try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const SUGGESTIONS = [
    { label: "Hunza Honeymoon", prompt: "Recommend a luxury 5-day honeymoon in Hunza Valley with romantic stays and scenic dining spots." },
    { label: "K2 Packing List", prompt: "What gear do I need for the extreme K2 Base Camp & Concordia Trek? Provide a checklist." },
    { label: "Skardu Highlights", prompt: "What are the must-see highlights of Skardu for a family safari trip?" }
  ];

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-emerald-900 hover:bg-emerald-800 text-white rounded-full p-4 shadow-2xl flex items-center gap-2 hover:scale-105 active:scale-95 transition-all duration-300 border border-emerald-800 group cursor-pointer"
        id="ai-bot-trigger-button"
      >
        <MessageSquare className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
        <span className="font-display font-bold text-sm tracking-wider pr-1">Chat with Zenith</span>
      </button>

      {/* Slide-out Panel Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex justify-end" id="ai-bot-overlay">
          {/* Main Bot Window */}
          <div
            className="w-full max-w-lg bg-white border-l border-slate-200 h-full flex flex-col shadow-2xl animate-slide-in"
            id="ai-bot-window"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-200 bg-emerald-900 flex items-center justify-between" id="ai-bot-header">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center shadow-lg" id="ai-avatar-container">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white tracking-wide flex items-center gap-1">
                    Zenith <span className="text-[10px] bg-amber-400 text-slate-900 border border-amber-300 px-1.5 py-0.5 rounded font-mono font-bold">Luxury Concierge</span>
                  </h3>
                  <p className="text-[11px] text-emerald-300 flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                    Mountain Expert AI Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-emerald-200 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                id="ai-bot-close-button"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-[#f8fafc] to-[#f1f5f9]" id="ai-bot-messages-container">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  id={`ai-message-row-${idx}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-emerald-900 text-white rounded-br-none font-medium shadow-md'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
                    }`}
                    id={`ai-message-bubble-${idx}`}
                  >
                    {/* Render basic markdown bolding & formatting simply */}
                    <div className="whitespace-pre-wrap">
                      {msg.text.split('\n').map((line, lIdx) => {
                        let parsedLine = line;
                        // Match bold headers or bold bullet lists
                        if (parsedLine.startsWith('### ')) {
                          return <h4 key={lIdx} className="font-display font-bold text-emerald-850 mt-3 mb-1 text-base">{parsedLine.substring(4)}</h4>;
                        }
                        if (parsedLine.startsWith('## ')) {
                          return <h3 key={lIdx} className="font-display font-bold text-slate-900 mt-4 mb-2 text-lg">{parsedLine.substring(3)}</h3>;
                        }
                        
                        // Parse simple bold tags like **text**
                        const boldRegex = /\*\*(.*?)\*\*/g;
                        const parts = [];
                        let lastIdx = 0;
                        let match;
                        while ((match = boldRegex.exec(parsedLine)) !== null) {
                          if (match.index > lastIdx) {
                            parts.push(parsedLine.substring(lastIdx, match.index));
                          }
                          parts.push(<strong key={match.index} className="text-emerald-900 font-bold">{match[1]}</strong>);
                          lastIdx = boldRegex.lastIndex;
                        }
                        if (lastIdx < parsedLine.length) {
                          parts.push(parsedLine.substring(lastIdx));
                        }

                        return (
                          <p key={lIdx} className={`${parsedLine.startsWith('* ') ? 'pl-4 relative before:content-["•"] before:absolute before:left-0 before:text-emerald-850' : ''} mb-2`}>
                            {parsedLine.startsWith('* ') ? parts.slice(1) : parts.length > 0 ? parts : parsedLine}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start" id="ai-loading-bubble-container">
                  <div className="bg-white border border-slate-200 text-slate-800 rounded-2xl rounded-bl-none p-4 shadow-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-700 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-emerald-700 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    <span className="text-xs text-slate-500 ml-1 font-mono">Zenith is formulating itinerary...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions Panel */}
            {messages.length === 1 && (
              <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2" id="ai-bot-suggestions">
                <span className="text-[10px] font-bold text-emerald-850 uppercase tracking-wider flex items-center gap-1 mb-1">
                  <Compass className="w-3.5 h-3.5" /> Select an Instant Query:
                </span>
                <div className="flex flex-wrap gap-2" id="ai-suggestions-list">
                  {SUGGESTIONS.map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(sug.prompt)}
                      className="bg-white hover:bg-slate-100 text-xs text-slate-700 px-3 py-2 rounded-xl border border-slate-200 transition-all duration-300 text-left hover:border-emerald-800 cursor-pointer shadow-sm"
                    >
                      {sug.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-4 bg-white border-t border-slate-200 flex gap-2"
              id="ai-bot-input-form"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about trekking, route times, or custom quotes..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-emerald-700 placeholder-slate-400 outline-none"
                id="ai-bot-text-input"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-emerald-900 hover:bg-emerald-800 disabled:opacity-50 disabled:hover:bg-emerald-900 text-white rounded-xl px-4 flex items-center justify-center transition-colors cursor-pointer shadow-sm"
                id="ai-bot-send-button"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
