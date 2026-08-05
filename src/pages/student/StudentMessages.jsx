import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, Search, CheckCircle2 } from 'lucide-react';
import SkeletonLoader from '../../components/student/common/SkeletonLoader';
import { studentService } from '../../services/student.service';

export default function StudentMessages() {
  const [conversations, setConversations] = useState([]);
  const [activeConvId, setActiveConvId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    async function loadMessages() {
      setLoading(true);
      const res = await studentService.getMessages();
      setConversations(res.data || []);
      if (res.data && res.data.length > 0) {
        setActiveConvId(res.data[0].id);
      }
      setLoading(false);
    }
    loadMessages();
  }, []);

  const activeConv = conversations.find((c) => c.id === activeConvId);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConvId) return;

    const newMsg = {
      id: Date.now().toString(),
      sender: 'Muhammad Ali',
      text: inputText,
      time: 'Just now',
      isSelf: true,
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvId
          ? {
              ...c,
              lastMessage: inputText,
              lastMessageTime: 'Just now',
              messages: [...c.messages, newMsg],
            }
          : c
      )
    );
    setInputText('');
  };

  if (loading) {
    return <SkeletonLoader count={2} />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
          Messages & Trainer Discussions
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Communicate directly with course instructors and SMIT administrative support desks.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-3 h-[600px]">
        {/* Conversation List Sidebar */}
        <div className="border-r border-slate-200 dark:border-slate-800 flex flex-col h-full">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setActiveConvId(conv.id)}
                className={`w-full p-4 text-left flex items-start gap-3 transition-colors ${
                  activeConvId === conv.id
                    ? 'bg-smit-50 dark:bg-smit-950/30'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <img
                  src={conv.avatar}
                  alt={conv.sender}
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">{conv.sender}</h4>
                    <span className="text-[10px] text-slate-400 shrink-0">{conv.lastMessageTime}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{conv.lastMessage}</p>
                </div>
                {conv.unreadCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-smit-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                    {conv.unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Main Window */}
        {activeConv ? (
          <div className="md:col-span-2 flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/50">
            {/* Chat Header */}
            <div className="p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <img
                src={activeConv.avatar}
                alt={activeConv.sender}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{activeConv.sender}</h3>
                <span className="text-[10px] font-bold text-smit-600 dark:text-smit-400">{activeConv.role}</span>
              </div>
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {activeConv.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.isSelf ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-md p-3 rounded-2xl text-xs ${
                      msg.isSelf
                        ? 'bg-smit-500 text-white rounded-br-none'
                        : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-bl-none'
                    }`}
                  >
                    <p>{msg.text}</p>
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1 px-1">{msg.time}</span>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <input
                type="text"
                placeholder="Type your message..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 p-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-smit-500 hover:bg-smit-600 text-white transition-colors"
                aria-label="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="md:col-span-2 flex items-center justify-center p-8 text-slate-400 text-xs">
            Select a conversation to open discussion.
          </div>
        )}
      </div>
    </div>
  );
}
