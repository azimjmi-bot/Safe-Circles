import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, MoreVertical, Send, ArrowLeft, 
  Check, CheckCheck, Phone, Video,
  User, Cloud, Heart, Sun, Sparkles, Coffee, Brain, Zap,
  Paperclip, Smile, Image as ImageIcon, Plus, Trash2, AlertTriangle,
  ShieldBan, ShieldCheck as ShieldIcon, Lock, Wand2, X, Edit2
} from 'lucide-react';

// Reusing avatar logic and colors
const AVATAR_ICONS: Record<string, any> = {
  teal: User,
  blue: Cloud,
  rose: Heart,
  amber: Sun,
  indigo: Sparkles,
  emerald: Coffee,
  violet: Brain,
  orange: Zap,
};

const AVATAR_COLORS: Record<string, string> = {
  teal: 'bg-teal-50 text-teal-600',
  blue: 'bg-sky-50 text-sky-600',
  rose: 'bg-rose-50 text-rose-600',
  amber: 'bg-amber-50 text-amber-600',
  indigo: 'bg-indigo-50 text-indigo-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  violet: 'bg-violet-50 text-violet-600',
  orange: 'bg-orange-50 text-orange-600',
};

const SAMPLE_REPLIES = [
  "I hear you. That sounds really tough.",
  "Thanks for sharing that with me.",
  "I'm here for you if you need to vent.",
  "That makes a lot of sense.",
  "Sending you positive vibes!",
  "Take your time, no rush.",
  "I've felt that way too sometimes.",
  "You're stronger than you know."
];

const REACTION_EMOJIS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

// Smart reply generation based on keywords
const getSmartReplies = (text: string): string[] => {
  const lower = text.toLowerCase();
  
  if (lower.match(/\b(hi|hello|hey)\b/)) return ["Hi there! 👋", "Hello!", "How are you?"];
  if (lower.match(/\b(thanks|thank)\b/)) return ["You're welcome!", "No problem", "Anytime 💙"];
  if (lower.match(/\b(sad|bad|hard|tired|struggle|anxiety|depressed)\b/)) return ["I'm here for you", "I'm listening", "Take your time"];
  if (lower.includes('?')) return ["I'm not sure", "Yes, definitely", "Let me think about that"];
  if (lower.match(/\b(good|great|happy|excited)\b/)) return ["That's wonderful!", "So happy for you!", "Yay! 🎉"];
  if (lower.match(/\b(bye|see you)\b/)) return ["Goodbye!", "Take care", "Talk soon"];
  
  // Default generic supportive replies
  return ["I understand", "Tell me more", "That makes sense", "I'm with you"];
};

// Simple summarization simulation
const getSummary = (text: string): string => {
    if (text.length < 100) return text;
    return "Summary: " + text.split(' ').slice(0, 15).join(' ') + "... (Main points extracted)";
};

interface Reaction {
  emoji: string;
  count: number;
  reactedByMe: boolean;
}

interface Message {
  id: string;
  senderId: string; // 'me' or other
  text: string;
  timestamp: string; // ISO string or just time
  status: 'sent' | 'delivered' | 'read';
  reactions?: Reaction[];
  summary?: string; // AI Summary
  createdAt?: number; // Timestamp for edit limit check
  isEdited?: boolean;
}

interface Chat {
  id: string;
  partnerName: string;
  partnerAvatar: string; 
  partnerStatus: 'online' | 'offline';
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
  isTyping?: boolean;
  status: 'active' | 'pending' | 'blocked';
}

// Mock Data
const MOCK_CHATS: Chat[] = [
  {
    id: '1',
    partnerName: 'BlueSkyWalker',
    partnerAvatar: 'blue',
    partnerStatus: 'online',
    lastMessage: 'Thanks for listening, it really helped.',
    lastMessageTime: '10:42 AM',
    unreadCount: 2,
    isTyping: false,
    status: 'active',
    messages: [
      { id: 'm1', senderId: 'other', text: 'Hey, I saw your post in the Anxiety circle.', timestamp: '10:30 AM', status: 'read' },
      { id: 'm2', senderId: 'me', text: 'Hi! Yes, it was a rough morning.', timestamp: '10:35 AM', status: 'read' },
      { id: 'm3', senderId: 'other', text: 'I totally get that. I went through something similar last week.', timestamp: '10:36 AM', status: 'read' },
      { id: 'm4', senderId: 'me', text: 'It helps to know I\'m not alone.', timestamp: '10:40 AM', status: 'read' },
      { id: 'm5', senderId: 'other', text: 'You definitely aren\'t. We are all here for each other. Sometimes it feels like the weight of the world is on your shoulders, but sharing it makes it lighter. Remember to breathe and take it one step at a time.', timestamp: '10:41 AM', status: 'read' },
      { id: 'm6', senderId: 'other', text: 'Thanks for listening, it really helped.', timestamp: '10:42 AM', status: 'read', reactions: [{ emoji: '❤️', count: 1, reactedByMe: false }] },
    ]
  },
  {
    id: '2',
    partnerName: 'GentleRain',
    partnerAvatar: 'violet',
    partnerStatus: 'offline',
    lastMessage: 'Have you tried the 5-4-3-2-1 technique?',
    lastMessageTime: 'Yesterday',
    unreadCount: 0,
    isTyping: false,
    status: 'active',
    messages: [
      { id: 'm1', senderId: 'me', text: 'I keep spiraling when I try to sleep. It starts with one worry about work, then snowballs into everything I\'ve ever done wrong. My heart races and I just stare at the ceiling for hours.', timestamp: 'Yesterday', status: 'read' },
      { id: 'm2', senderId: 'other', text: 'That happens to me too. Grounding exercises sometimes work.', timestamp: 'Yesterday', status: 'read' },
      { id: 'm3', senderId: 'other', text: 'Have you tried the 5-4-3-2-1 technique?', timestamp: 'Yesterday', status: 'read', reactions: [{ emoji: '👍', count: 1, reactedByMe: true }] },
    ]
  },
  {
    id: '3',
    partnerName: 'SunnySideUp',
    partnerAvatar: 'amber',
    partnerStatus: 'online',
    lastMessage: 'Hope you have a better day tomorrow!',
    lastMessageTime: 'Tue',
    unreadCount: 0,
    isTyping: false,
    status: 'active',
    messages: [
       { id: 'm1', senderId: 'other', text: 'Just checking in!', timestamp: 'Tue', status: 'read' },
       { id: 'm2', senderId: 'me', text: 'Hey, thanks! hanging in there.', timestamp: 'Tue', status: 'read' },
       { id: 'm3', senderId: 'other', text: 'Hope you have a better day tomorrow!', timestamp: 'Tue', status: 'read' },
    ]
  },
  {
    id: '4',
    partnerName: 'WanderingSoul',
    partnerAvatar: 'emerald',
    partnerStatus: 'online',
    lastMessage: 'Hi, I related to your story about burnout...',
    lastMessageTime: 'Just now',
    unreadCount: 1,
    isTyping: false,
    status: 'pending', // Message Request
    messages: [
       { id: 'm1', senderId: 'other', text: 'Hi, I related to your story about burnout. Do you have a moment to chat?', timestamp: 'Just now', status: 'delivered' },
    ]
  },
];

const Messages: React.FC = () => {
  const [chats, setChats] = useState<Chat[]>(MOCK_CHATS);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');
  const [activeReactionMessageId, setActiveReactionMessageId] = useState<string | null>(null);
  const [messageToDelete, setMessageToDelete] = useState<{chatId: string, messageId: string} | null>(null);
  const [isHeaderMenuOpen, setIsHeaderMenuOpen] = useState(false);
  const [summarizingMessageId, setSummarizingMessageId] = useState<string | null>(null);
  
  // Editing state
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editInputText, setEditInputText] = useState('');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedChat = chats.find(c => c.id === selectedChatId);

  useEffect(() => {
    if (messagesEndRef.current && !editingMessageId) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedChat?.messages, selectedChat?.isTyping, mobileView, editingMessageId]);

  const handleChatSelect = (chatId: string) => {
    setSelectedChatId(chatId);
    setMobileView('chat');
    setActiveReactionMessageId(null);
    setIsHeaderMenuOpen(false);
    setEditingMessageId(null);
    
    // Mark as read logic
    setChats(prev => prev.map(c => 
      c.id === chatId ? { ...c, unreadCount: 0 } : c
    ));
  };

  const handleBackToList = () => {
    setMobileView('list');
    setSelectedChatId(null);
    setActiveReactionMessageId(null);
    setIsHeaderMenuOpen(false);
    setEditingMessageId(null);
  };

  const handleReactionClick = (chatId: string, messageId: string, emoji: string) => {
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: chat.messages.map(msg => {
            if (msg.id === messageId) {
              const currentReactions = msg.reactions || [];
              const existingIndex = currentReactions.findIndex(r => r.emoji === emoji);
              
              let updatedReactions;
              
              if (existingIndex >= 0) {
                const existing = currentReactions[existingIndex];
                if (existing.reactedByMe) {
                  // Remove reaction
                  if (existing.count > 1) {
                    updatedReactions = currentReactions.map((r, i) => 
                      i === existingIndex ? { ...r, count: r.count - 1, reactedByMe: false } : r
                    );
                  } else {
                    updatedReactions = currentReactions.filter((_, i) => i !== existingIndex);
                  }
                } else {
                  // Add to count (toggle on)
                  updatedReactions = currentReactions.map((r, i) => 
                    i === existingIndex ? { ...r, count: r.count + 1, reactedByMe: true } : r
                  );
                }
              } else {
                // New reaction type
                updatedReactions = [...currentReactions, { emoji, count: 1, reactedByMe: true }];
              }
              
              return { ...msg, reactions: updatedReactions };
            }
            return msg;
          })
        };
      }
      return chat;
    }));
    setActiveReactionMessageId(null);
  };

  const handleDeleteMessage = () => {
    if (!messageToDelete) return;
    
    setChats(prev => prev.map(chat => {
      if (chat.id === messageToDelete.chatId) {
        return {
          ...chat,
          messages: chat.messages.filter(msg => msg.id !== messageToDelete.messageId)
        };
      }
      return chat;
    }));
    
    setMessageToDelete(null);
  };

  const handleAcceptRequest = () => {
    if (!selectedChatId) return;
    setChats(prev => prev.map(c => 
      c.id === selectedChatId ? { ...c, status: 'active' } : c
    ));
  };

  const handleBlockUser = () => {
    if (!selectedChatId) return;
    setChats(prev => prev.map(c => 
      c.id === selectedChatId ? { ...c, status: 'blocked' } : c
    ));
    setIsHeaderMenuOpen(false);
  };

  const handleUnblockUser = () => {
    if (!selectedChatId) return;
    setChats(prev => prev.map(c => 
      c.id === selectedChatId ? { ...c, status: 'active' } : c
    ));
  };

  const handleSummarizeMessage = (chatId: string, messageId: string, text: string) => {
      setSummarizingMessageId(messageId);
      
      // Simulate AI delay
      setTimeout(() => {
          setChats(prev => prev.map(chat => {
              if (chat.id === chatId) {
                  return {
                      ...chat,
                      messages: chat.messages.map(msg => {
                          if (msg.id === messageId) {
                              return { ...msg, summary: getSummary(text) };
                          }
                          return msg;
                      })
                  };
              }
              return chat;
          }));
          setSummarizingMessageId(null);
      }, 1500);
  };

  const handleClearSummary = (chatId: string, messageId: string) => {
      setChats(prev => prev.map(chat => {
          if (chat.id === chatId) {
              return {
                  ...chat,
                  messages: chat.messages.map(msg => {
                      if (msg.id === messageId) {
                          return { ...msg, summary: undefined };
                      }
                      return msg;
                  })
              };
          }
          return chat;
      }));
  };

  const handleStartEdit = (msg: Message) => {
    setEditingMessageId(msg.id);
    setEditInputText(msg.text);
    setActiveReactionMessageId(null); // Close other popups
  };

  const handleCancelEdit = () => {
    setEditingMessageId(null);
    setEditInputText('');
  };

  const handleSaveEdit = (chatId: string, messageId: string) => {
    if (!editInputText.trim()) return;
    
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: chat.messages.map(msg => {
            if (msg.id === messageId) {
              return { 
                ...msg, 
                text: editInputText, 
                isEdited: true 
              };
            }
            return msg;
          })
        };
      }
      return chat;
    }));
    setEditingMessageId(null);
    setEditInputText('');
  };

  // Reusable send message function
  const sendMessage = (text: string) => {
    if (!selectedChatId) return;

    const newMessageId = Date.now().toString();
    const newMessage: Message = {
      id: newMessageId,
      senderId: 'me',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
      createdAt: Date.now() // Important for editing time limit
    };

    const currentChatId = selectedChatId;

    // 1. Add message immediately with 'sent' status
    setChats(prev => prev.map(chat => {
      if (chat.id === currentChatId) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          lastMessage: text,
          lastMessageTime: 'Just now'
        };
      }
      return chat;
    }));

    setInputText('');
    setActiveReactionMessageId(null);

    // 2. Simulate the partner reading the message after 2 seconds
    setTimeout(() => {
      setChats(prev => prev.map(chat => {
        if (chat.id === currentChatId) {
          return {
            ...chat,
            messages: chat.messages.map(msg => 
              msg.id === newMessageId ? { ...msg, status: 'read' as const } : msg
            )
          };
        }
        return chat;
      }));
    }, 2000);

    // 3. Start typing indicator simulation
    setTimeout(() => {
        setChats(prev => prev.map(chat => 
            chat.id === currentChatId ? { ...chat, isTyping: true } : chat
        ));
    }, 3000);

    // 4. Stop typing and receive reply
    setTimeout(() => {
        const replyText = SAMPLE_REPLIES[Math.floor(Math.random() * SAMPLE_REPLIES.length)];
        const replyMessage: Message = {
            id: Date.now().toString(),
            senderId: 'other',
            text: replyText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: 'read'
        };

        setChats(prev => prev.map(chat => {
            if (chat.id === currentChatId && chat.status !== 'blocked') { 
                return {
                    ...chat,
                    isTyping: false,
                    messages: [...chat.messages, replyMessage],
                    lastMessage: replyText,
                    lastMessageTime: 'Just now'
                };
            }
            return { ...chat, isTyping: false };
        }));
    }, 5500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText);
  };

  // Avatar Component helper
  const renderAvatar = (id: string, size: 'sm' | 'md' | 'lg' = 'md') => {
    const Icon = AVATAR_ICONS[id] || User;
    const colorClass = AVATAR_COLORS[id] || AVATAR_COLORS.teal;
    
    const sizeClasses = {
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
      lg: 'w-12 h-12'
    };

    return (
      <div className={`${sizeClasses[size]} rounded-full flex items-center justify-center ${colorClass} ring-2 ring-white shadow-sm flex-shrink-0`}>
        <Icon size={size === 'sm' ? 14 : size === 'md' ? 18 : 22} />
      </div>
    );
  };

  const lastMessage = selectedChat?.messages[selectedChat.messages.length - 1];
  const showQuickReplies = selectedChat?.status === 'active' && lastMessage?.senderId !== 'me';
  const quickReplies = showQuickReplies && lastMessage ? getSmartReplies(lastMessage.text) : [];

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-64px)] py-4 sm:py-8">
      <div className="max-w-6xl mx-auto px-0 sm:px-6 lg:px-8 h-[calc(100vh-80px-32px)]">
        
        <div className="bg-white rounded-none sm:rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden border-0 sm:border border-slate-100 flex h-full">
          
          {/* Sidebar / List View */}
          <div className={`w-full md:w-80 lg:w-96 flex flex-col border-r border-slate-100 bg-white z-10 ${
            mobileView === 'chat' ? 'hidden md:flex' : 'flex'
          }`}>
            <div className="p-4 border-b border-slate-50">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-slate-800">Messages</h2>
                <div className="bg-teal-50 text-teal-700 px-2.5 py-1 rounded-full text-xs font-bold">
                  {chats.reduce((acc, chat) => acc + chat.unreadCount, 0)} New
                </div>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search conversations..." 
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                />
              </div>
            </div>

            <div className="flex-grow overflow-y-auto custom-scrollbar">
              {chats.map(chat => (
                <button
                  key={chat.id}
                  onClick={() => handleChatSelect(chat.id)}
                  className={`w-full p-4 flex items-center gap-4 transition-all border-b border-slate-50 hover:bg-slate-50 ${
                    selectedChatId === chat.id ? 'bg-teal-50/50' : ''
                  }`}
                >
                  <div className="relative">
                    {renderAvatar(chat.partnerAvatar, 'lg')}
                    {chat.partnerStatus === 'online' && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                    )}
                  </div>
                  <div className="flex-grow text-left min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className={`font-semibold truncate ${chat.unreadCount > 0 ? 'text-slate-900' : 'text-slate-700'}`}>
                        {chat.partnerName}
                      </span>
                      <span className={`text-xs flex-shrink-0 ${chat.unreadCount > 0 ? 'text-teal-600 font-bold' : 'text-slate-400'}`}>
                        {chat.lastMessageTime}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className={`text-sm truncate pr-2 ${chat.unreadCount > 0 ? 'text-slate-800 font-medium' : 'text-slate-500'}`}>
                        {chat.status === 'blocked' ? 
                            <span className="text-slate-400 italic flex items-center gap-1"><ShieldBan size={12}/> Blocked</span> 
                          : chat.status === 'pending' ?
                            <span className="text-teal-600 font-semibold">Message Request</span>
                          : chat.isTyping ? 
                            <span className="text-teal-600 italic">typing...</span> 
                          : chat.lastMessage}
                      </p>
                      {chat.unreadCount > 0 && (
                        <span className="w-5 h-5 bg-teal-500 text-white text-xs font-bold flex items-center justify-center rounded-full flex-shrink-0">
                          {chat.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat View */}
          <div className={`flex-grow flex flex-col bg-slate-50/30 ${
            mobileView === 'list' ? 'hidden md:flex' : 'flex'
          }`}>
            {selectedChat ? (
              <>
                {/* Header */}
                <div className="h-16 px-4 md:px-6 border-b border-slate-100 bg-white flex items-center justify-between flex-shrink-0 shadow-sm z-10 relative">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={handleBackToList}
                      className="md:hidden p-2 -ml-2 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-full"
                    >
                      <ArrowLeft size={20} />
                    </button>
                    {renderAvatar(selectedChat.partnerAvatar, 'sm')}
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm md:text-base leading-tight">
                        {selectedChat.partnerName}
                      </h3>
                      {selectedChat.status === 'blocked' ? (
                          <span className="text-xs text-rose-500 font-medium flex items-center gap-1">
                              <ShieldBan size={10} /> Blocked
                          </span>
                      ) : (
                        <p className="text-xs text-slate-500 flex items-center">
                          {selectedChat.partnerStatus === 'online' ? (
                            <>
                              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></span>
                              Online
                            </>
                          ) : 'Offline'}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 md:gap-3 text-slate-400">
                    <button className="p-2 hover:bg-slate-50 rounded-full hover:text-slate-600 transition-colors hidden sm:block">
                      <Phone size={20} />
                    </button>
                    <button className="p-2 hover:bg-slate-50 rounded-full hover:text-slate-600 transition-colors hidden sm:block">
                      <Video size={20} />
                    </button>
                    
                    <div className="relative">
                        <button 
                            onClick={() => setIsHeaderMenuOpen(!isHeaderMenuOpen)}
                            className="p-2 hover:bg-slate-50 rounded-full hover:text-slate-600 transition-colors"
                        >
                            <MoreVertical size={20} />
                        </button>
                        
                        {isHeaderMenuOpen && (
                            <>
                                <div className="fixed inset-0 z-20" onClick={() => setIsHeaderMenuOpen(false)}></div>
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-30 animate-fadeIn">
                                    <button className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50 flex items-center gap-2 text-slate-700">
                                        <User size={16} /> View Profile
                                    </button>
                                    <button className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50 flex items-center gap-2 text-slate-700">
                                        <Search size={16} /> Search Chat
                                    </button>
                                    <div className="h-px bg-slate-100 my-0"></div>
                                    {selectedChat.status === 'blocked' ? (
                                        <button 
                                            onClick={handleUnblockUser}
                                            className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50 flex items-center gap-2 text-slate-700 font-medium"
                                        >
                                            <ShieldIcon size={16} /> Unblock User
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={handleBlockUser}
                                            className="w-full text-left px-4 py-3 text-sm hover:bg-rose-50 flex items-center gap-2 text-rose-600 font-medium"
                                        >
                                            <ShieldBan size={16} /> Block User
                                        </button>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                  </div>
                  
                  {/* Typing Indicator */}
                  {selectedChat.isTyping && selectedChat.status === 'active' && (
                    <div className="absolute -bottom-8 left-0 pl-16 md:pl-20 w-full text-xs text-slate-500 font-medium flex items-center gap-1 animate-fadeIn pointer-events-none">
                      <span>{selectedChat.partnerName} is typing</span>
                      <span className="flex gap-0.5 pt-1">
                         <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                         <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                         <span className="w-1 h-1 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Messages Body */}
                <div className="flex-grow p-4 md:p-6 overflow-y-auto custom-scrollbar flex flex-col gap-4">
                  <div className="text-center py-4">
                     <span className="text-xs font-medium text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                       Encryption enabled. Your chat is anonymous.
                     </span>
                  </div>
                  
                  {selectedChat.messages.map((msg, index) => {
                    const isMe = msg.senderId === 'me';
                    const showAvatar = !isMe && (index === 0 || selectedChat.messages[index-1].senderId === 'me');
                    const isLongMessage = msg.text.length > 200;
                    
                    // Allow editing within 5 minutes
                    const isEditable = isMe && msg.createdAt && (Date.now() - msg.createdAt < 5 * 60 * 1000);
                    const isEditingThis = editingMessageId === msg.id;

                    return (
                      <div 
                        key={msg.id} 
                        className={`group flex gap-3 max-w-[85%] md:max-w-[70%] ${isMe ? 'self-end flex-row-reverse' : 'self-start'} ${selectedChat.status === 'pending' && !isMe ? 'blur-[3px] select-none opacity-50' : ''}`}
                      >
                         {!isMe && (
                           <div className={`flex-shrink-0 w-8 ${showAvatar ? 'visible' : 'invisible'}`}>
                             {showAvatar && renderAvatar(selectedChat.partnerAvatar, 'sm')}
                           </div>
                         )}
                         
                         <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} relative min-w-0 flex-grow`}>
                            {isEditingThis ? (
                                <div className={`flex flex-col gap-2 w-full p-2 bg-white rounded-xl border-2 border-teal-500 shadow-sm ${isMe ? 'items-end' : 'items-start'}`}>
                                    <input 
                                        autoFocus
                                        value={editInputText}
                                        onChange={(e) => setEditInputText(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') handleSaveEdit(selectedChat.id, msg.id);
                                            if (e.key === 'Escape') handleCancelEdit();
                                        }}
                                        className="w-full text-sm outline-none text-slate-700 bg-transparent"
                                    />
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => handleCancelEdit()}
                                            className="text-xs font-bold text-slate-400 hover:text-slate-600 px-2 py-1 rounded hover:bg-slate-100"
                                        >
                                            Cancel
                                        </button>
                                        <button 
                                            onClick={() => handleSaveEdit(selectedChat.id, msg.id)}
                                            className="text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 px-3 py-1 rounded transition-colors"
                                        >
                                            Save
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className={`flex items-end gap-2 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                                    <div 
                                    className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm relative ${
                                        isMe 
                                        ? 'bg-teal-600 text-white rounded-tr-sm' 
                                        : 'bg-white text-slate-700 border border-slate-100 rounded-tl-sm'
                                    }`}
                                    >
                                    {msg.text}
                                    {msg.isEdited && (
                                        <span className={`text-[10px] italic ml-1 ${isMe ? 'text-teal-200' : 'text-slate-400'}`}>(edited)</span>
                                    )}
                                    </div>
                                    
                                    {selectedChat.status === 'active' && (
                                        <div className={`flex items-center ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                                            {/* Reaction Trigger Button */}
                                            <div className="relative">
                                                <button 
                                                    onClick={() => setActiveReactionMessageId(activeReactionMessageId === msg.id ? null : msg.id)}
                                                    className={`opacity-0 group-hover:opacity-100 transition-all p-1.5 rounded-full hover:bg-slate-200 text-slate-400 hover:text-teal-600 ${activeReactionMessageId === msg.id ? 'opacity-100 bg-slate-200 text-teal-600' : ''}`}
                                                >
                                                    <Smile size={16} />
                                                </button>

                                                {/* Reaction Picker */}
                                                {activeReactionMessageId === msg.id && (
                                                    <>
                                                        <div className="fixed inset-0 z-10" onClick={() => setActiveReactionMessageId(null)}></div>
                                                        <div className={`absolute bottom-full mb-2 bg-white shadow-xl border border-slate-100 rounded-full p-1.5 flex gap-1 z-20 animate-popIn ${isMe ? 'right-0' : 'left-0'}`}>
                                                            {REACTION_EMOJIS.map(emoji => (
                                                                <button 
                                                                    key={emoji}
                                                                    onClick={() => handleReactionClick(selectedChat.id, msg.id, emoji)}
                                                                    className={`hover:bg-slate-100 p-1.5 rounded-full text-lg leading-none transition-transform hover:scale-125 ${
                                                                        msg.reactions?.some(r => r.emoji === emoji && r.reactedByMe) ? 'bg-teal-50' : ''
                                                                    }`}
                                                                >
                                                                    {emoji}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                            
                                            {/* AI Summary Button for Long Messages */}
                                            {!isMe && isLongMessage && !msg.summary && (
                                                <button 
                                                    onClick={() => handleSummarizeMessage(selectedChat.id, msg.id, msg.text)}
                                                    className={`opacity-0 group-hover:opacity-100 transition-all p-1.5 rounded-full hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 ${summarizingMessageId === msg.id ? 'opacity-100 animate-pulse text-indigo-500' : ''}`}
                                                    title="Summarize with AI"
                                                    disabled={summarizingMessageId === msg.id}
                                                >
                                                    <Sparkles size={16} />
                                                </button>
                                            )}

                                            {/* Edit Button */}
                                            {isEditable && (
                                                <button 
                                                    onClick={() => handleStartEdit(msg)}
                                                    className={`opacity-0 group-hover:opacity-100 transition-all p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600`}
                                                    title="Edit message"
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                            )}

                                            {/* Delete Message Button */}
                                            {isMe && (
                                                <button 
                                                    onClick={() => setMessageToDelete({chatId: selectedChat.id, messageId: msg.id})}
                                                    className={`opacity-0 group-hover:opacity-100 transition-all p-1.5 rounded-full hover:bg-rose-100 text-slate-400 hover:text-rose-600`}
                                                    title="Delete message"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                            
                            {/* AI Summary Display */}
                            {msg.summary && (
                                <div className={`mt-2 p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-xs text-indigo-800 relative max-w-sm animate-fadeIn ${isMe ? 'self-end' : 'self-start'}`}>
                                    <div className="flex items-center gap-1 mb-1 font-bold text-indigo-600">
                                        <Sparkles size={12} /> AI Summary
                                    </div>
                                    <p>{msg.summary}</p>
                                    <button 
                                        onClick={() => handleClearSummary(selectedChat.id, msg.id)}
                                        className="absolute top-1 right-1 p-1 text-indigo-400 hover:text-indigo-700 hover:bg-indigo-100 rounded-full transition-colors"
                                    >
                                        <X size={12} />
                                    </button>
                                </div>
                            )}
                            
                            {/* Reactions Display */}
                            {msg.reactions && msg.reactions.length > 0 && selectedChat.status === 'active' && !isEditingThis && (
                                <div className={`flex flex-wrap gap-1 mt-1 ${isMe ? 'justify-end' : 'justify-start'}`}>
                                    {msg.reactions.map((reaction, rIdx) => (
                                        <button 
                                            key={rIdx}
                                            onClick={() => handleReactionClick(selectedChat.id, msg.id, reaction.emoji)}
                                            className={`text-[10px] px-1.5 py-0.5 rounded-full border flex items-center gap-0.5 transition-all ${
                                                reaction.reactedByMe 
                                                    ? 'bg-teal-50 border-teal-200 text-teal-700 font-medium' 
                                                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                                            }`}
                                        >
                                            <span>{reaction.emoji}</span>
                                            {reaction.count > 1 && <span>{reaction.count}</span>}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="flex items-center gap-1 mt-1 px-1">
                              <span className="text-[10px] text-slate-400 font-medium">
                                {msg.timestamp}
                              </span>
                              {isMe && (
                                <span className="text-teal-600">
                                   {msg.status === 'read' ? <CheckCheck size={12} /> : <Check size={12} />}
                                </span>
                              )}
                            </div>
                         </div>
                      </div>
                    );
                  })}
                  
                  {selectedChat.status === 'pending' && (
                     <div className="flex flex-col items-center justify-center p-8 mt-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
                            <Lock size={20} className="text-slate-400" />
                        </div>
                        <h4 className="font-bold text-slate-800 mb-1">{selectedChat.partnerName} wants to chat</h4>
                        <p className="text-sm text-slate-500 max-w-xs mb-0">
                           Accept the request to see the full message and reply.
                        </p>
                     </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area or Status Area */}
                <div className="bg-white border-t border-slate-100 p-4">
                    {selectedChat.status === 'blocked' ? (
                         <div className="flex flex-col items-center justify-center py-4 text-center">
                            <ShieldBan className="text-rose-400 mb-2" size={24} />
                            <p className="text-slate-600 font-medium">You have blocked this user.</p>
                            <button 
                                onClick={handleUnblockUser}
                                className="mt-2 text-sm text-rose-600 font-semibold hover:underline"
                            >
                                Unblock to send messages
                            </button>
                         </div>
                    ) : selectedChat.status === 'pending' ? (
                        <div className="flex gap-4">
                            <button 
                                onClick={handleBlockUser}
                                className="flex-1 py-3 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors"
                            >
                                Block
                            </button>
                            <button 
                                onClick={handleAcceptRequest}
                                className="flex-1 py-3 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 shadow-md transition-all"
                            >
                                Accept Request
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            {/* Quick Replies */}
                            {quickReplies.length > 0 && (
                                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                                    <div className="flex items-center text-teal-600 mr-1 animate-pulse">
                                        <Wand2 size={14} />
                                    </div>
                                    {quickReplies.map((reply, i) => (
                                        <button 
                                            key={i} 
                                            onClick={() => sendMessage(reply)}
                                            className="whitespace-nowrap px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-700 text-xs font-medium rounded-full border border-teal-100 transition-colors"
                                        >
                                            {reply}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <form onSubmit={handleFormSubmit} className="flex items-end gap-2 max-w-4xl mx-auto w-full">
                                <button type="button" className="p-3 text-slate-400 hover:text-teal-600 hover:bg-slate-50 rounded-xl transition-colors hidden sm:block">
                                <Paperclip size={20} />
                                </button>
                                <div className="flex-grow relative bg-slate-50 rounded-2xl border border-slate-200 focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:border-teal-500 transition-all">
                                <textarea
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        sendMessage(inputText);
                                    }
                                    }}
                                    placeholder="Type a message..."
                                    rows={1}
                                    className="w-full px-4 py-3 bg-transparent border-none focus:ring-0 resize-none max-h-32 text-slate-700 text-sm scrollbar-hide"
                                    style={{ minHeight: '44px' }}
                                />
                                <div className="absolute right-2 bottom-2 flex">
                                    <button type="button" className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
                                    <ImageIcon size={18} />
                                    </button>
                                    <button type="button" className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
                                    <Smile size={18} />
                                    </button>
                                </div>
                                </div>
                                <button 
                                type="submit"
                                disabled={!inputText.trim()}
                                className={`p-3 rounded-xl flex items-center justify-center transition-all ${
                                    inputText.trim() 
                                    ? 'bg-teal-600 text-white shadow-md hover:bg-teal-700 hover:-translate-y-0.5' 
                                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                }`}
                                >
                                <Send size={20} className={inputText.trim() ? "ml-0.5" : ""} />
                                </button>
                            </form>
                        </div>
                    )}
                </div>
              </>
            ) : (
              <div className="hidden md:flex flex-col items-center justify-center h-full text-center p-8 bg-slate-50/50">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-100">
                  <Heart className="text-teal-200" size={48} fill="currentColor" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Select a conversation</h3>
                <p className="text-slate-500 max-w-xs">
                  Choose a chat from the list to start messaging safely and anonymously.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {messageToDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center animate-popIn">
                <div className="w-16 h-16 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Delete Message?</h3>
                <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                    Are you sure you want to delete this message? This action cannot be undone.
                </p>
                <div className="flex flex-col gap-3">
                    <button 
                        onClick={handleDeleteMessage}
                        className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-rose-600/20"
                    >
                        Delete
                    </button>
                    <button 
                        onClick={() => setMessageToDelete(null)}
                        className="w-full py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Messages;