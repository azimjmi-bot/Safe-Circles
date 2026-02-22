import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Brain, Briefcase, GraduationCap, CloudRain, Heart, 
  Baby, Globe, Coffee, Dna, Activity, Shield, Zap, Droplet, Sun,
  Clock, MessageCircle, Bookmark, Heart as HeartIcon, ChevronUp, ChevronDown, CornerDownRight,
  User, Sparkles, X, Trash2, Eye, EyeOff, ShieldBan, Send, Bold, Italic, AlignLeft, ImageIcon
} from 'lucide-react';
import { Story, StoryReply, Notification } from './Profile';
import SEOHead from '../components/SEOHead';

// Mock Data options for Avatar
const AVATAR_OPTIONS = [
  { id: 'teal', color: 'bg-teal-50 text-teal-600', icon: User },
  { id: 'blue', color: 'bg-sky-50 text-sky-600', icon: CloudRain },
  { id: 'rose', color: 'bg-rose-50 text-rose-600', icon: Heart },
  { id: 'amber', color: 'bg-amber-50 text-amber-600', icon: Sun },
  { id: 'indigo', color: 'bg-indigo-50 text-indigo-600', icon: Activity },
  { id: 'emerald', color: 'bg-emerald-50 text-emerald-600', icon: Coffee },
  { id: 'violet', color: 'bg-violet-50 text-violet-600', icon: Brain },
  { id: 'orange', color: 'bg-orange-50 text-orange-600', icon: Zap },
];

const ALL_COMMUNITIES = [
  { id: 'anxiety', title: 'Anxiety & Overthinking', desc: 'Strategies and support for calming the mind.', icon: Brain, color: 'text-rose-500 bg-rose-50' },
  { id: 'bipolar', title: 'Bipolar & Mood Regulation', desc: 'Navigating highs and lows with understanding peers.', icon: Zap, color: 'text-violet-600 bg-violet-50' },
  { id: 'relationships', title: 'Relationship & Marriage', desc: 'Navigating love, conflict, and connection.', icon: Heart, color: 'text-pink-500 bg-pink-50' },
  { id: 'parenting', title: 'Parenting & Family', desc: 'The joys and struggles of raising children.', icon: Baby, color: 'text-teal-600 bg-teal-50' },
  { id: 'male-infertility', title: 'Male Infertility', desc: 'Support for men navigating fertility challenges.', icon: Dna, color: 'text-blue-700 bg-blue-50' },
  { id: 'female-infertility', title: 'Female Infertility', desc: 'A safe space to share the journey to motherhood.', icon: Baby, color: 'text-rose-500 bg-rose-50' }, 
  { id: 'pcos', title: 'PCOS & Hormonal Health', desc: 'Managing symptoms and finding balance together.', icon: Activity, color: 'text-emerald-600 bg-emerald-50' },
  { id: 'menopause', title: 'Menopausal Health', desc: 'Navigating perimenopause and menopause with support.', icon: Sun, color: 'text-orange-500 bg-orange-50' },
  { id: 'thyroid', title: 'Thyroid & Hormones', desc: 'Balancing health with thyroid and hormonal disorders.', icon: Activity, color: 'text-indigo-600 bg-indigo-50' },
  { id: 'diabetes', title: 'Diabetes Support Circle', desc: 'Tips, support, and community for living with diabetes.', icon: Droplet, color: 'text-sky-600 bg-sky-50' },
  { id: 'autoimmune', title: 'Autoimmune Conditions', desc: 'Support for living with autoimmune disorders.', icon: Shield, color: 'text-orange-600 bg-orange-50' },
  { id: 'cancer', title: 'Cancer Fighters', desc: 'Strength and support for patients and caregivers.', icon: Sun, color: 'text-amber-500 bg-amber-50' },
  { id: 'hiv-support', title: 'HIV Support & Awareness', desc: 'Living positively, breaking stigma, and finding community.', icon: Activity, color: 'text-red-600 bg-red-50' },
  { id: 'abroad', title: 'Living Abroad & Culture', desc: 'Homesickness, culture shock, and expat life.', icon: Globe, color: 'text-indigo-600 bg-indigo-50' },
  { id: 'loneliness', title: 'Loneliness & Isolation', desc: 'Connecting when you feel alone in the crowd.', icon: Coffee, color: 'text-emerald-600 bg-emerald-50' }
];

// Simple summarization simulation
const getSummary = (text: string): string => {
    return "AI Summary: " + text.split(' ').slice(0, 20).join(' ') + "... (Key insights extracted for quick reading)";
};

const CommunityFeed: React.FC = () => {
  const { id } = useParams();
  const [community, setCommunity] = useState<any>(null);
  const [posts, setPosts] = useState<Story[]>([]);
  const [expandedStoryIds, setExpandedStoryIds] = useState<string[]>([]);
  const [currentUser, setCurrentUser] = useState<string>('');
  
  // Reply Modal State
  const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);
  const [replyStoryId, setReplyStoryId] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [replyFont, setReplyFont] = useState('font-sans');
  const [replyImage, setReplyImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // AI Summary State
  const [summaries, setSummaries] = useState<Record<string, string>>({});
  const [isSummarizing, setIsSummarizing] = useState<Record<string, boolean>>({});

  // Moderation State
  const [blockedUsers, setBlockedUsers] = useState<string[]>([]);
  const [hiddenReplyIds, setHiddenReplyIds] = useState<string[]>([]);

  useEffect(() => {
    const savedNickname = localStorage.getItem('sc_nickname');
    if (savedNickname) setCurrentUser(savedNickname);

    const savedBlocked = JSON.parse(localStorage.getItem('sc_blocked_users') || '[]');
    setBlockedUsers(savedBlocked);

    // Find community details
    const comm = ALL_COMMUNITIES.find(c => c.id === id);
    setCommunity(comm);

    // Load posts from local storage
    const allPosts: Story[] = JSON.parse(localStorage.getItem('sc_all_posts') || '[]');
    const communityPosts = allPosts.filter(p => p.communityId === id);
    
    if (communityPosts.length === 0 && comm) {
       // Add generic mock posts for demo purposes if no user posts
       const mockPosts: Story[] = [
           {
               id: `mock-${id}-1`,
               title: `Welcome to the ${comm.title} circle`,
               preview: "This is a safe space to share your journey. Feel free to introduce yourself or just read along. We are here to support each other through thick and thin.",
               community: comm.title,
               communityId: comm.id,
               date: "1 day ago",
               likes: 12,
               replies: 0,
               liked: false,
               saved: false,
               repliesList: [],
               author: "CommunityMod",
               avatarId: "teal"
           },
           {
               id: `mock-${id}-2`,
               title: "Question for the group regarding coping strategies",
               preview: "How does everyone cope with the difficult days? I've been struggling lately to find a routine that works for me. Looking for some new strategies that might help me get back on track.",
               community: comm.title,
               communityId: comm.id,
               date: "3 days ago",
               likes: 8,
               replies: 2,
               liked: true,
               saved: false,
               repliesList: [
                   { id: 'r1', author: 'KindSoul', avatarId: 'rose', content: 'Meditation has been a game changer for me.', time: '2 days ago', likes: 4 },
                   { id: 'r2', author: 'Listener', avatarId: 'blue', content: 'Writing it down helps get it out of my head.', time: '1 day ago', likes: 3 }
               ],
               author: "AnonymousMember",
               avatarId: "indigo"
           }
       ];
       setPosts(mockPosts);
    } else {
       setPosts(communityPosts);
    }

  }, [id]);

  const toggleRepliesVisibility = (storyId: string) => {
    setExpandedStoryIds(prev => 
      prev.includes(storyId) ? prev.filter(id => id !== storyId) : [...prev, storyId]
    );
  };

  const addNotification = (notif: Notification) => {
    const currentNotifs = JSON.parse(localStorage.getItem('sc_notifications') || '[]');
    const newNotifs = [notif, ...currentNotifs];
    localStorage.setItem('sc_notifications', JSON.stringify(newNotifs));
  };

  const toggleLike = (storyId: string) => {
      setPosts(prev => prev.map(post => {
          if (post.id === storyId) {
              const isLiking = !post.liked;
              
              // Notify Author if liking someone else's post
              if (isLiking && post.author && post.author !== currentUser) {
                  const notif: Notification = {
                      id: Date.now().toString(),
                      type: 'like',
                      actorName: currentUser || 'Anonymous',
                      avatarId: 'teal', // Default for now, should pull from profile
                      storyTitle: post.title,
                      storyId: post.id,
                      timestamp: 'Just now',
                      read: false,
                      recipient: post.author
                  };
                  addNotification(notif);
              }

              return { ...post, liked: isLiking, likes: isLiking ? post.likes + 1 : post.likes - 1 };
          }
          return post;
      }));
  };

  const toggleSave = (storyId: string) => {
      setPosts(prev => prev.map(post => 
          post.id === storyId ? { ...post, saved: !post.saved } : post
      ));
  };

  // AI Summary Handlers
  const handleSummarize = (storyId: string, text: string) => {
    setIsSummarizing(prev => ({ ...prev, [storyId]: true }));
    
    // Simulate API delay
    setTimeout(() => {
        setSummaries(prev => ({ ...prev, [storyId]: getSummary(text) }));
        setIsSummarizing(prev => ({ ...prev, [storyId]: false }));
    }, 1500);
  };

  const handleClearSummary = (storyId: string) => {
    setSummaries(prev => {
        const newSummaries = { ...prev };
        delete newSummaries[storyId];
        return newSummaries;
    });
  };

  // Helper to persist posts to localStorage
  const updateLocalStoragePosts = (updatedPosts: Story[]) => {
    const allPosts: Story[] = JSON.parse(localStorage.getItem('sc_all_posts') || '[]');
    // We only have the current community posts in state. We need to merge them back.
    const otherPosts = allPosts.filter(p => p.communityId !== id);
    const mergedPosts = [...updatedPosts, ...otherPosts];
    localStorage.setItem('sc_all_posts', JSON.stringify(mergedPosts));
  };

  // Moderation Handlers
  const handleDeleteReply = (storyId: string, replyId: string) => {
    const updatedPosts = posts.map(story => {
        if (story.id === storyId) {
            return {
                ...story,
                replies: Math.max(0, story.replies - 1),
                repliesList: story.repliesList.filter(r => r.id !== replyId)
            };
        }
        return story;
    });
    setPosts(updatedPosts);
    updateLocalStoragePosts(updatedPosts);
  };

  const handleToggleHideReply = (replyId: string) => {
    setHiddenReplyIds(prev => 
      prev.includes(replyId) ? prev.filter(id => id !== replyId) : [...prev, replyId]
    );
  };

  const handleBlockUser = (authorName: string) => {
    const newBlocked = [...blockedUsers, authorName];
    setBlockedUsers(newBlocked);
    localStorage.setItem('sc_blocked_users', JSON.stringify(newBlocked));
  };

  // Reply Logic
  const openReplyModal = (storyId: string, username?: string) => {
    setReplyStoryId(storyId);
    setReplyingTo(username || null);
    setReplyContent('');
    setReplyFont('font-sans');
    setReplyImage(null);
    setIsReplyModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setReplyImage(imageUrl);
    }
  };

  const submitReply = () => {
    if (!replyContent.trim() && !replyImage) return;

    const newReply: StoryReply = {
        id: Date.now().toString(),
        author: currentUser || 'Anonymous',
        avatarId: 'teal', // Default for now
        content: replyingTo ? `@${replyingTo} ${replyContent}` : replyContent,
        time: 'Just now',
        likes: 0
    };

    const updatedPosts = posts.map(story => {
        if (story.id === replyStoryId) {
            // Notify Author if replying to someone else's post
            if (story.author && story.author !== currentUser) {
                const notif: Notification = {
                    id: Date.now().toString(),
                    type: 'reply',
                    actorName: currentUser || 'Anonymous',
                    avatarId: 'teal',
                    storyTitle: story.title,
                    storyId: story.id,
                    timestamp: 'Just now',
                    read: false,
                    recipient: story.author
                };
                addNotification(notif);
            }

            return { 
                ...story, 
                replies: story.replies + 1,
                repliesList: [...story.repliesList, newReply]
            };
        }
        return story;
    });

    setPosts(updatedPosts);
    updateLocalStoragePosts(updatedPosts);
    
    // Ensure replies are visible
    if (replyStoryId && !expandedStoryIds.includes(replyStoryId)) {
        setExpandedStoryIds(prev => [...prev, replyStoryId]);
    }

    setIsReplyModalOpen(false);
  };

  // GENERATE FORUM SCHEMA (Critical for SEO of UGC)
  // This maps the posts to Google's DiscussionForumPosting Schema
  const discussionSchema = posts.map(post => ({
    "@context": "https://schema.org",
    "@type": "DiscussionForumPosting",
    "headline": post.title,
    "text": post.preview,
    "author": {
      "@type": "Person",
      "name": post.author || "Anonymous"
    },
    "interactionStatistic": {
      "@type": "InteractionCounter",
      "interactionType": "https://schema.org/LikeAction",
      "userInteractionCount": post.likes
    },
    "commentCount": post.replies,
    "datePublished": new Date().toISOString(), // In real app, use post.createdAt
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://safecircles.com/community/${id}#${post.id}`
    }
  }));

  if (!community) {
    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-slate-900">Community not found</h2>
                <Link to="/communities" className="text-teal-600 hover:underline mt-4 inline-block">Return to Communities</Link>
            </div>
        </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <SEOHead 
        title={`${community.title} Support Group & Discussion`}
        description={`Join the anonymous ${community.title} support group on SafeCircles. Share your story, find advice, and connect with others understanding ${community.title.toLowerCase()}.`}
        type="discussion"
        schema={discussionSchema}
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
            <Link to="/communities" className="inline-flex items-center text-slate-500 hover:text-slate-800 mb-6 transition-colors">
                <ArrowLeft size={18} className="mr-2" /> Back to Communities
            </Link>
            
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex items-center gap-6">
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 ${community.color}`}>
                    <community.icon size={40} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">{community.title}</h1>
                    <p className="text-slate-600 text-lg">{community.desc}</p>
                </div>
            </div>
        </div>

        {/* Feed */}
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800 ml-2">Recent Stories</h2>
            
            {posts.length > 0 ? (
                posts.map(story => {
                    const isLongContent = story.preview.length > 100;
                    const hasSummary = !!summaries[story.id];
                    const loadingSummary = !!isSummarizing[story.id];
                    const isStoryAuthor = currentUser && story.author === currentUser;

                    return (
                    <div key={story.id} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                {story.avatarId && (
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-slate-100`}>
                                        <User size={16} className="text-slate-500" />
                                    </div>
                                )}
                                <span className="font-bold text-slate-700 text-sm">{story.author || 'Anonymous'}</span>
                            </div>
                            <span className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-wide">
                                <Clock size={12} className="mr-1" /> {story.date}
                            </span>
                        </div>
                        
                        <h3 className="text-xl font-bold text-slate-900 mb-3">{story.title}</h3>
                        <div className="relative group">
                            <p className="text-slate-600 leading-relaxed mb-6 whitespace-pre-wrap">{story.preview}</p>
                            
                            {/* AI Summarize Button */}
                            {isLongContent && !hasSummary && (
                                <button 
                                    onClick={() => handleSummarize(story.id, story.preview)}
                                    disabled={loadingSummary}
                                    className={`absolute top-0 right-0 -mt-2 -mr-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 p-2 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-all ${loadingSummary ? 'opacity-100 animate-pulse' : ''}`}
                                    title="Summarize with AI"
                                >
                                    <Sparkles size={16} />
                                </button>
                            )}
                        </div>

                        {/* Summary Display */}
                        {hasSummary && (
                            <div className="mb-6 p-4 bg-indigo-50 border border-indigo-100 rounded-xl text-sm text-indigo-800 relative animate-fadeIn">
                                <div className="flex items-center gap-2 mb-2 font-bold text-indigo-600">
                                    <Sparkles size={14} /> AI Summary
                                </div>
                                <p className="leading-relaxed">{summaries[story.id]}</p>
                                <button 
                                    onClick={() => handleClearSummary(story.id)}
                                    className="absolute top-2 right-2 p-1 text-indigo-400 hover:text-indigo-700 hover:bg-indigo-100 rounded-full transition-colors"
                                >
                                    <X size={14} />
                                </button>
                            </div>
                        )}
                        
                        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                            <div className="flex items-center gap-4">
                                <button 
                                    onClick={() => toggleLike(story.id)}
                                    className={`flex items-center gap-2 transition-all group ${
                                        story.liked ? 'text-rose-600' : 'text-slate-500 hover:text-rose-600'
                                    }`}
                                >
                                    <HeartIcon size={20} className={`transition-transform group-active:scale-125 ${story.liked ? 'fill-current' : ''}`} />
                                    <span className="text-sm font-bold">Like</span>
                                    {story.likes > 0 && (
                                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                                        story.liked ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600 group-hover:bg-rose-50 group-hover:text-rose-600'
                                    }`}>
                                        {story.likes}
                                    </span>
                                    )}
                                </button>

                                <button 
                                    onClick={() => openReplyModal(story.id)}
                                    className="flex items-center gap-2 text-slate-500 hover:text-teal-600 transition-colors group"
                                >
                                    <MessageCircle size={20} />
                                    <span className="text-sm font-bold">Reply</span>
                                    {story.replies > 0 && (
                                    <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-full text-slate-600 font-bold group-hover:bg-teal-50 group-hover:text-teal-600">
                                        {story.replies}
                                    </span>
                                    )}
                                </button>

                                <button 
                                    onClick={() => toggleSave(story.id)}
                                    className={`flex items-center gap-2 transition-all group ${
                                        story.saved ? 'text-teal-600' : 'text-slate-500 hover:text-teal-600'
                                    }`}
                                >
                                    <Bookmark size={20} className={`transition-transform ${story.saved ? 'fill-current' : ''}`} />
                                    <span className="text-sm font-bold">Save</span>
                                </button>
                            </div>

                            {story.repliesList.length > 0 && (
                                <button 
                                    onClick={() => toggleRepliesVisibility(story.id)}
                                    className="text-xs font-semibold text-slate-500 hover:text-teal-600 flex items-center gap-1 transition-colors"
                                >
                                    {expandedStoryIds.includes(story.id) ? 'Hide' : 'View'} Replies
                                    {expandedStoryIds.includes(story.id) ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                </button>
                            )}
                        </div>

                        {/* Nested Replies Section */}
                        {expandedStoryIds.includes(story.id) && story.repliesList.length > 0 && (
                            <div className="mt-6 space-y-4 pl-4 border-l-2 border-slate-100 animate-fadeIn">
                                {story.repliesList.map((reply) => {
                                    const isBlocked = blockedUsers.includes(reply.author);
                                    const isHidden = hiddenReplyIds.includes(reply.id);

                                    if (isBlocked) {
                                        return (
                                            <div key={reply.id} className="bg-slate-50 p-4 rounded-xl border border-slate-100 opacity-50 flex items-center justify-between">
                                                <span className="text-xs text-slate-400 italic flex items-center gap-2">
                                                    <ShieldBan size={12} /> Blocked User
                                                </span>
                                                {isStoryAuthor && (
                                                    <button 
                                                        onClick={() => handleDeleteReply(story.id, reply.id)}
                                                        className="text-slate-400 hover:text-rose-500"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={12} />
                                                    </button>
                                                )}
                                            </div>
                                        );
                                    }

                                    return (
                                        <div key={reply.id} className={`bg-slate-50 p-4 rounded-xl group relative ${isHidden ? 'opacity-70' : ''}`}>
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="flex items-center gap-2">
                                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center bg-slate-200`}>
                                                        <User size={12} className="text-slate-500" />
                                                    </div>
                                                    <span className="text-sm font-bold text-slate-800">{reply.author}</span>
                                                    <span className="text-xs text-slate-400">• {reply.time}</span>
                                                </div>

                                                {isStoryAuthor && (
                                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <button 
                                                            onClick={() => handleToggleHideReply(reply.id)}
                                                            className="p-1.5 text-slate-400 hover:text-teal-600 hover:bg-slate-200 rounded-lg transition-colors"
                                                            title={isHidden ? "Unhide" : "Hide"}
                                                        >
                                                            {isHidden ? <Eye size={14} /> : <EyeOff size={14} />}
                                                        </button>
                                                        <button 
                                                            onClick={() => handleBlockUser(reply.author)}
                                                            className="p-1.5 text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                                                            title="Block User"
                                                        >
                                                            <ShieldBan size={14} />
                                                        </button>
                                                        <button 
                                                            onClick={() => handleDeleteReply(story.id, reply.id)}
                                                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                                                            title="Delete"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                            
                                            {isHidden ? (
                                                <p className="text-slate-400 text-sm italic pl-8 flex items-center gap-2">
                                                    <EyeOff size={12} /> Comment hidden by you
                                                </p>
                                            ) : (
                                                <p className="text-slate-600 text-sm mb-3 pl-8">{reply.content}</p>
                                            )}

                                            {!isHidden && (
                                                <div className="flex items-center gap-4 pl-8">
                                                    <button className="text-xs font-semibold text-slate-500 hover:text-rose-600 flex items-center gap-1">
                                                        <HeartIcon size={12} /> {reply.likes > 0 ? reply.likes : 'Like'}
                                                    </button>
                                                    <button 
                                                        onClick={() => openReplyModal(story.id, reply.author)}
                                                        className="text-xs font-semibold text-slate-500 hover:text-teal-600 flex items-center gap-1"
                                                    >
                                                        <CornerDownRight size={12} /> Reply
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                );
                })
            ) : (
                <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200">
                    <p className="text-slate-500 mb-4">No stories yet in this circle.</p>
                    <Link to="/profile" className="text-teal-600 font-bold hover:underline">
                        Go to Profile to write the first story!
                    </Link>
                </div>
            )}
        </div>
      </div>

      {/* Reply Modal */}
      {isReplyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
           <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col animate-fadeIn">
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white z-10">
                 <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <MessageCircle size={20} className="text-teal-600"/> 
                    {replyingTo ? `Replying to @${replyingTo}` : 'Write a Reply'}
                 </h2>
                 <button onClick={() => setIsReplyModalOpen(false)} className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                    <X size={20} />
                 </button>
              </div>

              <div className="p-4 flex flex-col gap-4">
                 {/* Toolbar */}
                 <div className="flex items-center gap-1 bg-slate-50 p-2 rounded-xl border border-slate-100 overflow-x-auto">
                    <div className="flex items-center gap-1 border-r border-slate-200 pr-2 mr-2">
                        <select 
                            value={replyFont}
                            onChange={(e) => setReplyFont(e.target.value)}
                            className="bg-transparent text-sm font-medium text-slate-600 focus:outline-none cursor-pointer"
                        >
                            <option value="font-sans">Sans</option>
                            <option value="font-serif">Serif</option>
                            <option value="font-mono">Mono</option>
                        </select>
                    </div>
                    <button className="p-1.5 rounded hover:bg-white hover:shadow-sm text-slate-500 transition-all"><Bold size={16} /></button>
                    <button className="p-1.5 rounded hover:bg-white hover:shadow-sm text-slate-500 transition-all"><Italic size={16} /></button>
                    <div className="w-px h-4 bg-slate-200 mx-1"></div>
                    <button className="p-1.5 rounded hover:bg-white hover:shadow-sm text-slate-500 transition-all"><AlignLeft size={16} /></button>
                    <div className="w-px h-4 bg-slate-200 mx-1"></div>
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        className={`p-1.5 rounded hover:bg-white hover:shadow-sm transition-all ${replyImage ? 'text-teal-600 bg-teal-50' : 'text-slate-500'}`}
                        title="Upload Image"
                    >
                        <ImageIcon size={16} />
                    </button>
                    <input 
                        type="file" 
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        accept="image/*"
                        className="hidden"
                    />
                 </div>

                 {/* Text Area */}
                 <textarea 
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    placeholder={replyingTo ? `Reply to ${replyingTo}...` : "Write your supportive reply here..."}
                    className={`w-full p-3 min-h-[150px] outline-none text-slate-700 resize-none ${replyFont}`}
                 />

                 {/* Image Preview */}
                 {replyImage && (
                    <div className="relative rounded-xl overflow-hidden border border-slate-200 inline-block w-fit max-w-full">
                        <img src={replyImage} alt="Reply attachment" className="max-h-48 object-contain" />
                        <button 
                            onClick={() => {
                                setReplyImage(null);
                                if (fileInputRef.current) fileInputRef.current.value = '';
                            }}
                            className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white p-1 rounded-full backdrop-blur-sm transition-colors"
                        >
                            <X size={14} />
                        </button>
                    </div>
                 )}
              </div>

              <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
                 <span className="text-xs text-slate-400">
                    Replies are anonymous and public.
                 </span>
                 <button 
                    onClick={submitReply}
                    disabled={!replyContent.trim() && !replyImage}
                    className={`px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-all ${
                        !replyContent.trim() && !replyImage
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-teal-600 text-white hover:bg-teal-700 shadow-md'
                    }`}
                 >
                    <span>Reply</span>
                    <Send size={14} />
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default CommunityFeed;