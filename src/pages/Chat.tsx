import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Terminal } from 'lucide-react';
import { useAppStore } from '../lib/store';
import { chatWithAI } from '../lib/ai';

interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
}

export function ChatPage() {
  const vulnerabilities = useAppStore(state => state.vulnerabilities);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'model', content: "I am ThreatLens AI. I have analyzed your environment. How can I assist you with your vulnerability remediation today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || vulnerabilities.length === 0) return;
    
    const userMsg = input;
    setInput('');
    const newMessages: Message[] = [...messages, { id: crypto.randomUUID(), role: 'user', content: userMsg }];
    setMessages(newMessages);
    setIsTyping(true);

    try {
      // Format history for Gemini
      const history = newMessages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));
      
      const response = await chatWithAI(history, vulnerabilities);
      setMessages(prev => [...prev, { id: crypto.randomUUID(), role: 'model', content: response }]);
    } catch (e: any) {
      setMessages(prev => [...prev, { id: crypto.randomUUID(), role: 'model', content: `[SYSTEM ERROR]: ${e.message}` }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] p-6 md:p-8 max-w-5xl mx-auto font-sans">
      <div className="flex items-center gap-3 mb-6">
        <Terminal className="w-6 h-6 text-white" />
        <h2 className="text-2xl font-light tracking-tight uppercase">Security Operations Chat</h2>
      </div>

      <div className="flex-1 glass-card border border-white/10 flex flex-col overflow-hidden relative">
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {vulnerabilities.length === 0 && (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-10">
              <div className="text-center">
                <Terminal className="w-12 h-12 text-white/20 mx-auto mb-4" />
                <p className="text-white/40 uppercase tracking-widest text-xs font-bold">System Offline. Initialize Data in Dashboard.</p>
              </div>
            </div>
          )}
          
          {messages.map(msg => (
            <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-white text-black' : 'bg-white/10 text-white'}`}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={`max-w-[80%] rounded-lg p-4 ${msg.role === 'user' ? 'bg-white/5 border border-white/10' : 'bg-transparent'}`}>
                <p className="text-sm text-white/80 leading-relaxed font-light whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          
          {isTyping && (
             <div className="flex gap-4">
               <div className="w-8 h-8 rounded shrink-0 flex items-center justify-center bg-white/10 text-white">
                 <Bot className="w-5 h-5" />
               </div>
               <div className="p-4 flex items-center gap-2">
                 <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                 <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                 <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 bg-black relative z-20">
          <div className="relative flex items-center">
            <input 
              type="text" 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask ThreatLens AI about your vulnerabilities..."
              className="w-full bg-transparent border border-white/20 focus:border-white focus:outline-none focus:ring-0 text-white placeholder:text-white/30 transition-all pl-4 pr-12 py-4 text-sm font-light"
              disabled={vulnerabilities.length === 0}
            />
            <button 
              onClick={handleSend}
              disabled={vulnerabilities.length === 0 || !input.trim()}
              className="absolute right-2 p-2 text-white hover:bg-white/10 transition-colors disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
