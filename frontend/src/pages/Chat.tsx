import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Send, User, Loader2, Copy, Bookmark, ThumbsUp, ThumbsDown, Mic, RefreshCw, FileText, ExternalLink, Settings, HelpCircle, Scale } from 'lucide-react';
import ActionPlanCard from '../components/ActionPlanCard';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  action_plan?: string[];
  citations?: { source: string; content: string }[];
}

const Chat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [input, setInput] = useState(searchParams.get('prompt') || '');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const sessionId = searchParams.get('session');

  // Clear prompt from URL after setting it to input to avoid it persisting on refresh
  useEffect(() => {
    if (searchParams.has('prompt')) {
      searchParams.delete('prompt');
      setSearchParams(searchParams, { replace: true });
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (sessionId) {
      // Load session history
      axios.get(`http://localhost:8000/api/history/${sessionId}`)
        .then(res => {
          if (res.data.messages) {
            setMessages(res.data.messages.map((m: any) => ({
              role: m.role,
              content: m.content
            })));
          }
        })
        .catch(err => {
          console.error("Failed to load session:", err);
          setMessages([]);
        });
    } else {
      setMessages([]);
    }
  }, [sessionId]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;

    const userMessage = text.trim();
    if(text === input) setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/api/chat', {
        message: userMessage,
        session_id: sessionId || null,
        history: messages.map(m => ({ role: m.role, content: m.content }))
      });

      const { reply, action_plan, citations, session_id: newSessionId } = response.data;
      
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: reply,
        action_plan: action_plan,
        citations: citations
      }]);

      if (!sessionId && newSessionId) {
        // Update URL so subsequent messages go to the same session
        navigate(`/chat?session=${newSessionId}`, { replace: true });
        // Also fire an event or just let the user see it on next refresh.
        // The sidebar fetches on mount, so it might need a refresh to show the new chat, 
        // but that's fine for now or they can navigate.
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I'm sorry, I couldn't connect to the Justice AI server. Please make sure the backend is running." 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Get the latest citations from the most recent assistant message
  const currentCitations = [...messages].reverse().find(m => m.role === 'assistant' && m.citations)?.citations || [];

  return (
    <div className="flex h-full w-full bg-dark-900">
      
      {/* Main Chat Area */}
      <div className="flex-grow flex flex-col relative h-full">
        {/* Top bar */}
        <div className="h-16 border-b border-dark-600 flex items-center justify-between px-6 bg-dark-900">
          <h2 className="text-white font-medium text-lg">New Chat</h2>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 text-gray-400 hover:text-white border border-dark-600 px-3 py-1.5 rounded-lg transition-colors">
              <HelpCircle className="w-4 h-4" />
              <span className="text-sm">Suggested Questions</span>
            </button>
            <button className="text-gray-400 hover:text-white">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-grow overflow-y-auto no-scrollbar p-6 space-y-8">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-gray-400">
              <Scale className="w-16 h-16 mb-4 text-dark-600" />
              <h2 className="text-2xl font-semibold mb-2 text-white">How can I assist you today?</h2>
              <p>Try asking: "What is Section 420 IPC?"</p>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div key={idx} className={`flex space-x-4 max-w-4xl mx-auto w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                
                {msg.role === 'assistant' && (
                  <div className="w-10 h-10 rounded-full border border-gold-500/30 flex items-center justify-center flex-shrink-0 bg-dark-800">
                    <Scale className="w-5 h-5 text-gold-500" />
                  </div>
                )}
                
                <div className={`max-w-[85%] rounded-2xl p-5 ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-sm' : 'bg-dark-800 text-gray-200 border border-dark-600 rounded-tl-sm'}`}>
                  
                  <div className="prose prose-sm prose-invert max-w-none whitespace-pre-wrap leading-relaxed">
                    {msg.content}
                  </div>
                  
                  {msg.action_plan && msg.action_plan.length > 0 && (
                    <ActionPlanCard steps={msg.action_plan} />
                  )}

                  {msg.role === 'assistant' && (
                    <div className="mt-4 flex items-center justify-between border-t border-dark-600 pt-3">
                       <div className="flex items-center space-x-4">
                          {msg.citations && msg.citations.length > 0 && (
                            <div className="flex items-center space-x-2 text-xs text-gray-400">
                              <span>Source:</span>
                              <div className="flex space-x-2">
                                {msg.citations.slice(0, 2).map((c, i) => (
                                  <span key={i} className="flex items-center border border-dark-500 px-2 py-1 rounded">
                                    {c.source.replace('.txt', '')} <ExternalLink className="w-3 h-3 ml-1" />
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                       </div>
                       <div className="flex items-center space-x-3 text-gray-400">
                          <button className="hover:text-white transition-colors"><Copy className="w-4 h-4" /></button>
                          <button 
                            onClick={async () => {
                              try {
                                await axios.post('http://localhost:8000/api/bookmarks', { content: msg.content });
                                alert("Bookmark saved!");
                              } catch (e) {
                                console.error("Failed to save bookmark", e);
                              }
                            }}
                            className="hover:text-gold-400 transition-colors"
                            title="Save Bookmark"
                          >
                            <Bookmark className="w-4 h-4" />
                          </button>
                          <button className="hover:text-white transition-colors"><ThumbsUp className="w-4 h-4" /></button>
                          <button className="hover:text-white transition-colors"><ThumbsDown className="w-4 h-4" /></button>
                       </div>
                    </div>
                  )}
                </div>

                {msg.role === 'user' && (
                  <div className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-gray-300" />
                  </div>
                )}
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex space-x-4 max-w-4xl mx-auto w-full justify-start">
              <div className="w-10 h-10 rounded-full border border-gold-500/30 flex items-center justify-center flex-shrink-0 bg-dark-800">
                <Scale className="w-5 h-5 text-gold-500" />
              </div>
              <div className="bg-dark-800 border border-dark-600 rounded-2xl rounded-tl-sm p-4 flex items-center">
                <Loader2 className="w-5 h-5 animate-spin text-gold-500" />
                <span className="ml-3 text-gray-400 text-sm">Analyzing legal context...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions */}
        {messages.length > 0 && !isLoading && (
           <div className="max-w-4xl mx-auto w-full px-6 flex justify-center space-x-2 pb-2">
              <button onClick={() => handleSend("What is Cheating?")} className="text-xs text-gold-400 border border-gold-500/30 bg-gold-500/10 hover:bg-gold-500/20 px-3 py-1.5 rounded-full transition-colors">What is Cheating?</button>
              <button onClick={() => handleSend("Give examples of Section 420")} className="text-xs text-gold-400 border border-gold-500/30 bg-gold-500/10 hover:bg-gold-500/20 px-3 py-1.5 rounded-full transition-colors">Give examples of Section 420</button>
              <button className="text-xs text-gray-400 hover:text-white border border-dark-600 bg-dark-800 p-1.5 rounded-full transition-colors"><RefreshCw className="w-3.5 h-3.5" /></button>
           </div>
        )}

        {/* Input Area */}
        <div className="p-6 bg-dark-900 w-full max-w-4xl mx-auto">
          <div className="relative flex items-center bg-dark-800 border border-dark-600 rounded-xl overflow-hidden focus-within:border-gold-500/50 transition-colors shadow-sm">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your legal question here..."
              className="w-full bg-transparent text-white py-4 pl-4 pr-24 focus:outline-none resize-none overflow-hidden"
              rows={1}
              style={{ minHeight: '56px', maxHeight: '120px' }}
            />
            <div className="absolute right-2 flex items-center space-x-2">
               <button className="p-2 text-gray-400 hover:text-white transition-colors">
                  <Mic className="w-5 h-5" />
               </button>
               <button 
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                className="p-2 bg-gold-500 text-dark-900 rounded-lg hover:bg-gold-400 disabled:opacity-50 transition-colors"
               >
                 <Send className="w-5 h-5" />
               </button>
            </div>
          </div>
          <p className="text-center text-xs text-gray-500 mt-3">
            Justice AI can make mistakes. Please verify important information.
          </p>
        </div>
      </div>

    </div>
  );
};

export default Chat;

