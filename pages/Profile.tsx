import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { 
  User, Settings, Calendar, Briefcase, Brain, LogOut, 
  Edit3, Check, X, Star, Heart, Shield, Award, Sparkles, Smile,
  Coffee, Sun, Cloud, Zap, ArrowRight as ArrowRightIcon, Plus, PenLine, MessageCircle, Send, Lock,
  Clock, Trash2, Bell, AlertTriangle, Image as ImageIcon, Type, Bold, Italic, AlignLeft, List,
  ChevronDown, ChevronUp, CornerDownRight, Bookmark, Newspaper, Eye, EyeOff, ShieldBan,
  GraduationCap, CloudRain, Dna, Activity, Droplet, Globe, Baby
} from 'lucide-react';

// Mock Data options
const AVATAR_OPTIONS = [
  { id: 'teal', color: 'bg-teal-50 text-teal-600', icon: User },
  { id: 'blue', color: 'bg-sky-50 text-sky-600', icon: Cloud },
  { id: 'rose', color: 'bg-rose-50 text-rose-600', icon: Heart },
  { id: 'amber', color: 'bg-amber-50 text-amber-600', icon: Sun },
  { id: 'indigo', color: 'bg-indigo-50 text-indigo-600', icon: Sparkles },
  { id: 'emerald', color: 'bg-emerald-50 text-emerald-600', icon: Coffee },
  { id: 'violet', color: 'bg-violet-50 text-violet-600', icon: Brain },
  { id: 'orange', color: 'bg-orange-50 text-orange-600', icon: Zap },
];

const AVAILABLE_BADGES = [
  { id: 'listener', label: 'Good Listener', icon: User, color: 'text-blue-700 bg-blue-50 border-blue-200' },
  { id: 'helper', label: 'Helpful Heart', icon: Heart, color: 'text-rose-700 bg-rose-50 border-rose-200' },
  { id: 'veteran', label: 'Veteran', icon: Shield, color: 'text-slate-700 bg-slate-100 border-slate-200' },
  { id: 'empathetic', label: 'Empathetic', icon: Sparkles, color: 'text-purple-700 bg-purple-50 border-purple-200' },
  { id: 'cheerleader', label: 'Cheerleader', icon: Star, color: 'text-amber-700 bg-amber-50 border-amber-200' },
  { id: 'wise', label: 'Wise Owl', icon: Brain, color: 'text-teal-700 bg-teal-50 border-teal-200' },
];

// All possible communities to map user selections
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

const JOINED_COMMUNITIES_DATA = [
  { 
    id: 'anxiety', 
    title: 'Anxiety & Overthinking', 
    desc: 'Strategies and support for calming the mind.', 
    icon: Brain, 
    color: 'text-rose-500 bg-rose-50'
  },
  { 
    id: 'loneliness', 
    title: 'Loneliness & Isolation', 
    desc: 'Connecting when you feel alone in the crowd.', 
    icon: Coffee, 
    color: 'text-emerald-600 bg-emerald-50' 
  }
];

export interface StoryReply {
  id: string;
  author: string;
  avatarId: string;
  content: string;
  time: string;
  likes: number;
}

export interface Story {
  id: string;
  title: string;
  preview: string;
  community: string;
  communityId?: string;
  date: string;
  likes: number;
  replies: number;
  liked: boolean;
  saved: boolean;
  repliesList: StoryReply[];
  author?: string;
  avatarId?: string;
  image?: string | null;
  font?: string;
}

export interface Notification {
  id: string;
  type: 'like' | 'reply';
  actorName: string; // Who did the action
  avatarId: string;
  storyTitle: string;
  storyId: string;
  timestamp: string;
  read: boolean;
  recipient: string; // The current user
}

const INITIAL_STORIES: Story[] = [
  {
    id: 's1',
    title: "Finally feeling a bit lighter today",
    preview: "It's been a long week, but taking small steps has really helped. I managed to go for a walk today and it cleared my head more than I expected.",
    community: "Anxiety & Overthinking",
    communityId: "anxiety",
    date: "2 days ago",
    likes: 24,
    replies: 2,
    liked: false,
    saved: false,
    repliesList: [
       { id: 'r1', author: 'HopefulHeart', avatarId: 'rose', content: 'Walking is such a great way to clear the mind. Glad you are feeling better!', time: '1 day ago', likes: 12 },
       { id: 'r2', author: 'SereneMind', avatarId: 'blue', content: 'Small steps are the biggest victories. Keep going!', time: '1 day ago', likes: 8 }
    ],
    author: "QuietObserver", // Default user
    avatarId: 'teal'
  },
  {
    id: 's2',
    title: "Finding connection in a new city",
    preview: "Moved here six months ago and still finding it hard to meet people who get me. Does it get easier?",
    community: "Loneliness & Isolation",
    communityId: "loneliness",
    date: "1 week ago",
    likes: 15,
    replies: 1,
    liked: true,
    saved: true,
    repliesList: [
      { id: 'r3', author: 'CityLight', avatarId: 'emerald', content: 'It absolutely does. Try local meetups for hobbies you enjoy. It takes time, be patient with yourself.', time: '5 days ago', likes: 20 }
    ],
    author: "QuietObserver",
    avatarId: 'teal'
  }
];

const FEED_STORIES: Story[] = [
  {
    id: 'f1',
    title: "Navigating relationship changes",
    preview: "We've grown apart over the last year, and I'm not sure how to bridge the gap anymore. Any advice on reconnecting?",
    community: "Relationship & Marriage",
    communityId: "relationships",
    date: "2 hours ago",
    likes: 45,
    replies: 8,
    liked: false,
    saved: false,
    repliesList: [
        { id: 'fr1', author: 'LoveGrow', avatarId: 'indigo', content: 'Have you tried scheduling regular date nights? It sounds cliché but prioritizing time together worked for us.', time: '1 hour ago', likes: 5 }
    ],
    author: "LoveSeeker",
    avatarId: 'rose'
  },
  {
    id: 'f2',
    title: "Does anyone else feel guilty for taking rest days?",
    preview: "I feel like if I'm not productive, I'm failing. How do you deal with this mindset?",
    community: "Anxiety & Overthinking",
    communityId: "anxiety",
    date: "5 hours ago",
    likes: 89,
    replies: 24,
    liked: true,
    saved: true,
    repliesList: [],
    author: "BusyBee",
    avatarId: 'amber'
  }
];

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'feed' | 'stories' | 'saved' | 'circles' | 'notifications'>('feed');
  
  const [isEditing, setIsEditing] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Moderation State
  const [blockedUsers, setBlockedUsers] = useState<string[]>([]);
  const [hiddenReplyIds, setHiddenReplyIds] = useState<string[]>([]);

  // Post Writing State
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [postSuccess, setPostSuccess] = useState(false);
  const [postForm, setPostForm] = useState({
    title: '',
    content: '',
    communityId: JOINED_COMMUNITIES_DATA[0]?.id || ''
  });
  const [postImage, setPostImage] = useState<string | null>(null);
  const [postFont, setPostFont] = useState('font-sans');
  const [isDragging, setIsDragging] = useState(false);
  const postFileInputRef = useRef<HTMLInputElement>(null);
  const postContentRef = useRef<HTMLTextAreaElement>(null);

  // Reply Modal State
  const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);
  const [replyStoryId, setReplyStoryId] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [replyFont, setReplyFont] = useState('font-sans');
  const [replyImage, setReplyImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Stories State
  const [myStories, setMyStories] = useState<Story[]>(INITIAL_STORIES);
  const [feedStories, setFeedStories] = useState<Story[]>(FEED_STORIES);
  const [expandedStoryIds, setExpandedStoryIds] = useState<string[]>([]);
  
  const [joinedCommunities, setJoinedCommunities] = useState(JOINED_COMMUNITIES_DATA);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const [profile, setProfile] = useState({
    nickname: "QuietObserver",
    bio: "Just here to listen and occasionally share. Taking it one day at a time.",
    avatarId: 'teal',
    badges: ['listener', 'empathetic'],
    stats: {
      daysActive: 42,
      posts: 15,
      likesGiven: 87
    }
  });

  // Helper to add a notification
  const addNotification = (notif: Notification) => {
    const currentNotifs = JSON.parse(localStorage.getItem('sc_notifications') || '[]');
    const newNotifs = [notif, ...currentNotifs];
    localStorage.setItem('sc_notifications', JSON.stringify(newNotifs));
    
    // Only update state if it's for current user
    if (notif.recipient === profile.nickname) {
        setNotifications(prev => [notif, ...prev]);
    }
  };

  // Hydrate from Local Storage on mount
  useEffect(() => {
    const savedNickname = localStorage.getItem('sc_nickname');
    const savedTopicsStr = localStorage.getItem('sc_topics');
    
    if (savedNickname) {
      setProfile(prev => ({ ...prev, nickname: savedNickname }));
    }

    if (savedTopicsStr) {
      const savedTopics = JSON.parse(savedTopicsStr) as string[];
      if (savedTopics.length > 0) {
        // Map string topics to community objects
        const matchingCommunities = ALL_COMMUNITIES.filter(c => savedTopics.includes(c.title));
        if (matchingCommunities.length > 0) {
          setJoinedCommunities(matchingCommunities);
          // Set default community for posting
          setPostForm(prev => ({ ...prev, communityId: matchingCommunities[0].id }));
        }
      }
    }

    // Load Notifications
    const allNotifications: Notification[] = JSON.parse(localStorage.getItem('sc_notifications') || '[]');
    const myNotifications = allNotifications.filter(n => n.recipient === (savedNickname || "QuietObserver"));
    setNotifications(myNotifications);

    // Simulate an incoming notification for demonstration purposes
    const hasSimulated = sessionStorage.getItem('sc_simulated_notif');
    if (!hasSimulated) {
        const timer = setTimeout(() => {
            const simulatedNotif: Notification = {
                id: Date.now().toString(),
                type: 'like',
                actorName: 'KindStranger',
                avatarId: 'rose',
                storyTitle: 'Finally feeling a bit lighter today',
                storyId: 's1',
                timestamp: 'Just now',
                read: false,
                recipient: savedNickname || "QuietObserver"
            };
            addNotification(simulatedNotif);
            sessionStorage.setItem('sc_simulated_notif', 'true');
        }, 3000); // 3 seconds delay
        return () => clearTimeout(timer);
    }

  }, []);

  // Edit Modal State
  const [editForm, setEditForm] = useState(profile);

  const handleSave = () => {
    setProfile(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm(profile);
    setIsEditing(false);
  };

  const handleDeleteAccount = () => {
    console.log("Account deleted");
    setShowDeleteConfirm(false);
    setIsSettingsOpen(false);
    navigate('/');
  };

  const toggleBadge = (badgeId: string) => {
    const currentBadges = editForm.badges;
    if (currentBadges.includes(badgeId)) {
      setEditForm({ ...editForm, badges: currentBadges.filter(b => b !== badgeId) });
    } else {
      if (currentBadges.length < 3) {
        setEditForm({ ...editForm, badges: [...currentBadges, badgeId] });
      }
    }
  };

  const handlePostImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setPostImage(imageUrl);
    }
  };

  const insertFormat = (prefix: string, suffix: string = '') => {
    if (!postContentRef.current) return;
    
    const textarea = postContentRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = postForm.content;
    
    const before = text.substring(0, start);
    const selection = text.substring(start, end);
    const after = text.substring(end);
    
    const newText = before + prefix + selection + suffix + after;
    
    setPostForm({ ...postForm, content: newText });
    
    // Defer focus to allow state update to render
    setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + prefix.length, end + prefix.length);
    }, 0);
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPostSuccess(true);
    
    setTimeout(() => {
      const selectedCommunity = joinedCommunities.find(c => c.id === postForm.communityId) || joinedCommunities[0];
      
      // Create new story
      const newStory: Story = {
        id: Date.now().toString(),
        title: postForm.title,
        preview: postForm.content,
        community: selectedCommunity.title,
        communityId: selectedCommunity.id,
        author: profile.nickname,
        avatarId: profile.avatarId,
        date: "Just now",
        likes: 0,
        replies: 0,
        liked: false,
        saved: false,
        repliesList: [],
        image: postImage,
        font: postFont
      };

      setMyStories([newStory, ...myStories]);
      
      // Save to local storage for CommunityFeed to pick up
      const existingPosts = JSON.parse(localStorage.getItem('sc_all_posts') || '[]');
      localStorage.setItem('sc_all_posts', JSON.stringify([newStory, ...existingPosts]));
      
      setPostSuccess(false);
      setIsPostModalOpen(false);
      setPostForm({ title: '', content: '', communityId: joinedCommunities[0]?.id || '' });
      setPostImage(null);
      setPostFont('font-sans');
      
      // Update stats
      setProfile(prev => ({
        ...prev,
        stats: { ...prev.stats, posts: prev.stats.posts + 1 }
      }));

      // Switch to stories tab to show new post
      setActiveTab('stories');
    }, 1500);
  };

  // Drag and Drop Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const imageUrl = URL.createObjectURL(file);
        setPostImage(imageUrl);
      }
    }
  };

  // Generic toggle handlers
  const toggleLikeStory = (id: string, isFeed: boolean = false) => {
    const setter = isFeed ? setFeedStories : setMyStories;
    
    setter(prev => prev.map(story => {
      if (story.id === id) {
        const isLiking = !story.liked;
        
        // Generate notification if liking someone else's post
        if (isLiking && story.author && story.author !== profile.nickname) {
            const notif: Notification = {
                id: Date.now().toString(),
                type: 'like',
                actorName: profile.nickname,
                avatarId: profile.avatarId,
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
          liked: isLiking,
          likes: isLiking ? story.likes + 1 : story.likes - 1
        };
      }
      return story;
    }));
  };

  const toggleSaveStory = (id: string, isFeed: boolean = false) => {
    const setter = isFeed ? setFeedStories : setMyStories;
    setter(prev => prev.map(story => {
      if (story.id === id) {
        return {
          ...story,
          saved: !story.saved
        };
      }
      return story;
    }));
  };

  const toggleRepliesVisibility = (id: string) => {
    setExpandedStoryIds(prev => 
      prev.includes(id) ? prev.filter(storyId => storyId !== id) : [...prev, id]
    );
  };

  // Moderation Handlers
  const handleDeleteReply = (storyId: string, replyId: string) => {
    const updateList = (list: Story[]) => list.map(story => {
        if (story.id === storyId) {
            return {
                ...story,
                replies: Math.max(0, story.replies - 1),
                repliesList: story.repliesList.filter(r => r.id !== replyId)
            };
        }
        return story;
    });

    setMyStories(prev => updateList(prev));
    setFeedStories(prev => updateList(prev));
  };

  const handleToggleHideReply = (replyId: string) => {
    setHiddenReplyIds(prev => 
      prev.includes(replyId) ? prev.filter(id => id !== replyId) : [...prev, replyId]
    );
  };

  const handleBlockUser = (authorName: string) => {
    setBlockedUsers(prev => [...prev, authorName]);
  };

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

    // Helper to update story in a list
    const updateList = (list: Story[]) => list.map(story => {
        if (story.id === replyStoryId) {
            const newReply: StoryReply = {
                id: Date.now().toString(),
                author: profile.nickname,
                avatarId: profile.avatarId,
                content: replyingTo ? `@${replyingTo} ${replyContent}` : replyContent,
                time: 'Just now',
                likes: 0
            };

            // Notify Author
            if (story.author && story.author !== profile.nickname) {
                const notif: Notification = {
                    id: Date.now().toString(),
                    type: 'reply',
                    actorName: profile.nickname,
                    avatarId: profile.avatarId,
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

    // Try updating both lists to find where the story belongs
    setMyStories(prev => updateList(prev));
    setFeedStories(prev => updateList(prev));
    
    // Ensure the story replies are expanded
    if (replyStoryId && !expandedStoryIds.includes(replyStoryId)) {
        setExpandedStoryIds(prev => [...prev, replyStoryId]);
    }

    setIsReplyModalOpen(false);
  };

  const markNotificationRead = (notifId: string) => {
    const updated = notifications.map(n => n.id === notifId ? { ...n, read: true } : n);
    setNotifications(updated);
    
    // Update local storage - merge with others
    const all = JSON.parse(localStorage.getItem('sc_notifications') || '[]');
    const others = all.filter((n: Notification) => n.recipient !== profile.nickname);
    localStorage.setItem('sc_notifications', JSON.stringify([...updated, ...others]));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const activeAvatar = AVATAR_OPTIONS.find(a => a.id === profile.avatarId) || AVATAR_OPTIONS[0];

  const EmptyState = ({ 
    icon: Icon, 
    title, 
    description, 
    actionLabel, 
    onAction 
  }: { 
    icon: React.ElementType, 
    title: string, 
    description: string, 
    actionLabel: string, 
    onAction: () => void 
  }) => (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white rounded-2xl border-2 border-dashed border-slate-200">
      <div className="w-20 h-20 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mb-6">
        <Icon size={40} />
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-500 max-w-md mb-8 leading-relaxed">{description}</p>
      <button 
        onClick={onAction}
        className="px-6 py-3 bg-teal-600 text-white rounded-full font-semibold shadow-md hover:bg-teal-700 hover:shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center"
      >
        {actionLabel}
        <ArrowRightIcon size={16} className="ml-2" />
      </button>
    </div>
  );

  const savedStories = [...myStories, ...feedStories].filter(s => s.saved);

  const renderStoryCard = (
      story: Story, 
      onLike: (id: string) => void, 
      onSave: (id: string) => void
    ) => {
    
    const isStoryAuthor = story.author === profile.nickname;

    return (
    <div key={story.id} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-teal-50 text-teal-700">
                {story.community}
            </span>
            <span className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-wide">
                <Clock size={12} className="mr-1" /> {story.date}
            </span>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-3">{story.title}</h3>
        <p className={`text-slate-600 leading-relaxed mb-6 whitespace-pre-wrap ${story.font || 'font-sans'}`}>{story.preview}</p>
        
        {story.image && (
            <div className="mb-6 rounded-xl overflow-hidden border border-slate-200">
                <img src={story.image} alt="Story content" className="w-full max-h-96 object-contain bg-slate-50" />
            </div>
        )}
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
            <div className="flex items-center gap-4">
                <button 
                onClick={() => onLike(story.id)}
                className={`flex items-center gap-2 transition-all group ${
                    story.liked ? 'text-rose-600' : 'text-slate-500 hover:text-rose-600'
                }`}
                >
                    <Heart size={20} className={`transition-transform group-active:scale-125 ${story.liked ? 'fill-current' : ''}`} />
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
                    onClick={() => onSave(story.id)}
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
                    const ReplyAvatar = AVATAR_OPTIONS.find(a => a.id === reply.avatarId) || AVATAR_OPTIONS[0];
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
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${ReplyAvatar.color}`}>
                                        <ReplyAvatar.icon size={12} />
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
                                <p className="text-slate-600 text-sm mb-3 pl-8 whitespace-pre-wrap">{reply.content}</p>
                            )}

                            {!isHidden && (
                                <div className="flex items-center gap-4 pl-8">
                                    <button className="text-xs font-semibold text-slate-500 hover:text-rose-600 flex items-center gap-1">
                                        <Heart size={12} /> {reply.likes > 0 ? reply.likes : 'Like'}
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
    )};

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <SEOHead 
        title="My Profile - SafeCircles"
        description="Your personal anonymous space to manage stories, saved content, and joined communities."
        noindex={true}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden mb-10 border border-slate-100">
           {/* Banner */}
           <div className="h-48 bg-gradient-to-r from-teal-600 via-emerald-600 to-teal-800 relative overflow-hidden">
              <div className="absolute inset-0 bg-white/5"></div>
              {/* Abstract decorative shapes */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full -ml-10 -mb-10 blur-2xl"></div>
           </div>

           <div className="px-8 pb-10">
              <div className="relative flex flex-col md:flex-row items-end -mt-12 md:-mt-16 mb-8 gap-6">
                 {/* Avatar */}
                 <div className="relative z-10">
                    <div className={`w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center shadow-lg ring-4 ring-white ${activeAvatar.color}`}>
                       <activeAvatar.icon size={64} strokeWidth={1.5} />
                    </div>
                 </div>
                 
                 {/* Info */}
                 <div className="flex-grow pt-2 md:pt-0 text-center md:text-left w-full md:w-auto">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                       <div>
                          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">{profile.nickname}</h1>
                          <div className="flex items-center justify-center md:justify-start gap-2 mt-1 text-slate-500 font-medium">
                            <Calendar size={14} />
                            <span className="text-sm">Joined October 2023</span>
                          </div>
                       </div>
                       
                       {/* Actions */}
                       <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start mt-2 md:mt-0">
                          <button 
                             onClick={() => {
                                setPostForm(prev => ({...prev, communityId: joinedCommunities[0]?.id || ''}));
                                setIsPostModalOpen(true);
                             }}
                             className="flex items-center gap-2 px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-full text-sm font-bold transition-all shadow-lg shadow-teal-600/20 active:scale-95 hover:-translate-y-0.5"
                          >
                             <PenLine size={16} />
                             <span>Write Story</span>
                          </button>

                          <button 
                             onClick={() => {
                                setEditForm(profile);
                                setIsEditing(true);
                             }}
                             className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-teal-600 rounded-full text-sm font-semibold transition-all active:scale-95"
                          >
                             <Edit3 size={16} />
                             <span>Edit Profile</span>
                          </button>
                          
                          <button 
                             onClick={() => setActiveTab('notifications')}
                             className={`p-2.5 rounded-full border border-slate-200 transition-colors relative ${
                                activeTab === 'notifications' 
                                  ? 'bg-teal-50 text-teal-600 border-teal-200' 
                                  : 'text-slate-600 hover:bg-slate-50 hover:text-teal-600'
                             }`}
                             title="Notifications"
                          >
                             <Bell size={20} />
                             {unreadCount > 0 && (
                                <span className="absolute top-1 right-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-white"></span>
                             )}
                          </button>

                          <button 
                             onClick={() => setIsSettingsOpen(true)}
                             className="p-2.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                             title="Settings"
                          >
                             <Settings size={20} />
                          </button>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Bio & Badges Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-6">
                 <div className="md:col-span-2 space-y-8">
                    <div>
                       <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">About Me</h3>
                       <p className="text-slate-700 leading-relaxed text-lg font-light">{profile.bio}</p>
                    </div>
                    
                    <div>
                       <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Badges</h3>
                       <div className="flex flex-wrap gap-3">
                          {profile.badges.map(badgeId => {
                             const badge = AVAILABLE_BADGES.find(b => b.id === badgeId);
                             if (!badge) return null;
                             return (
                                <span key={badge.id} className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide border shadow-sm ${badge.color}`}>
                                   <badge.icon size={14} />
                                   {badge.label}
                                </span>
                             );
                          })}
                          <button 
                             onClick={() => {
                                setEditForm(profile);
                                setIsEditing(true);
                             }}
                             className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide border border-dashed border-slate-300 text-slate-400 hover:text-teal-600 hover:border-teal-400 hover:bg-teal-50 transition-colors"
                          >
                             <Plus size={14} /> Add
                          </button>
                       </div>
                    </div>
                 </div>

                 {/* Stats Card */}
                 <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/60 shadow-inner">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Impact</h3>
                    <div className="space-y-5">
                       <div className="flex justify-between items-center group cursor-default">
                          <span className="text-slate-600 font-medium group-hover:text-teal-600 transition-colors">Days Active</span>
                          <span className="text-xl font-bold text-slate-900">{profile.stats.daysActive}</span>
                       </div>
                       <div className="w-full bg-slate-200 h-px"></div>
                       <div className="flex justify-between items-center group cursor-default">
                          <span className="text-slate-600 font-medium group-hover:text-teal-600 transition-colors">Posts Shared</span>
                          <span className="text-xl font-bold text-slate-900">{profile.stats.posts}</span>
                       </div>
                       <div className="w-full bg-slate-200 h-px"></div>
                       <div className="flex justify-between items-center group cursor-default">
                          <span className="text-slate-600 font-medium group-hover:text-teal-600 transition-colors">Lives Touched</span>
                          <span className="text-xl font-bold text-slate-900">{profile.stats.likesGiven}</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Content Tabs */}
        <div className="mb-12">
          <div className="flex border-b border-slate-200 mb-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab('feed')}
              className={`pb-4 px-4 text-sm font-bold uppercase tracking-wide transition-all whitespace-nowrap ${
                activeTab === 'feed'
                  ? 'text-teal-600 border-b-2 border-teal-600'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              News Feed
            </button>
            <button
              onClick={() => setActiveTab('stories')}
              className={`pb-4 px-4 text-sm font-bold uppercase tracking-wide transition-all whitespace-nowrap ${
                activeTab === 'stories'
                  ? 'text-teal-600 border-b-2 border-teal-600'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              My Stories
              {myStories.length > 0 && (
                <span className="ml-2 bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs">
                  {myStories.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`pb-4 px-4 text-sm font-bold uppercase tracking-wide transition-all whitespace-nowrap ${
                activeTab === 'saved'
                  ? 'text-teal-600 border-b-2 border-teal-600'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Saved
              {savedStories.length > 0 && (
                <span className="ml-2 bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs">
                  {savedStories.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('circles')}
              className={`pb-4 px-4 text-sm font-bold uppercase tracking-wide transition-all whitespace-nowrap ${
                activeTab === 'circles'
                  ? 'text-teal-600 border-b-2 border-teal-600'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              My Circles
              {joinedCommunities.length > 0 && (
                <span className="ml-2 bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-xs">
                  {joinedCommunities.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`pb-4 px-4 text-sm font-bold uppercase tracking-wide transition-all whitespace-nowrap ${
                activeTab === 'notifications'
                  ? 'text-teal-600 border-b-2 border-teal-600'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Notifications
              {unreadCount > 0 && (
                <span className="ml-2 bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full text-xs animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* Feed Tab Content */}
          {activeTab === 'feed' && (
            <div className="animate-fadeIn space-y-6">
              {feedStories.length > 0 ? (
                feedStories.map(story => renderStoryCard(
                    story, 
                    (id) => toggleLikeStory(id, true), 
                    (id) => toggleSaveStory(id, true)
                ))
              ) : (
                <EmptyState 
                  icon={Newspaper}
                  title="Your feed is empty"
                  description="Join communities to see stories from people like you."
                  actionLabel="Explore Communities"
                  onAction={() => navigate('/communities')}
                />
              )}
            </div>
          )}

          {/* Stories Tab Content */}
          {activeTab === 'stories' && (
            <div className="animate-fadeIn space-y-6">
              {myStories.length > 0 ? (
                myStories.map(story => renderStoryCard(
                    story,
                    (id) => toggleLikeStory(id, false),
                    (id) => toggleSaveStory(id, false)
                ))
              ) : (
                <EmptyState 
                  icon={PenLine}
                  title="Share your first story"
                  description="Your voice matters. Share your experiences, thoughts, or feelings with a supportive community."
                  actionLabel="Write a Story"
                  onAction={() => {
                     setPostForm(prev => ({...prev, communityId: joinedCommunities[0]?.id || ''}));
                     setIsPostModalOpen(true);
                  }}
                />
              )}
            </div>
          )}

          {/* Saved Stories Tab Content */}
          {activeTab === 'saved' && (
            <div className="animate-fadeIn space-y-6">
              {savedStories.length > 0 ? (
                savedStories.map(story => {
                    // Determine if the story comes from feed or my stories to use correct toggler
                    const isFeedStory = feedStories.some(s => s.id === story.id);
                    return renderStoryCard(
                        story,
                        (id) => toggleLikeStory(id, isFeedStory),
                        (id) => toggleSaveStory(id, isFeedStory)
                    );
                })
              ) : (
                <EmptyState 
                  icon={Bookmark}
                  title="No saved stories yet"
                  description="Save stories that resonate with you to easily find them later."
                  actionLabel="Browse Communities"
                  onAction={() => navigate('/communities')}
                />
              )}
            </div>
          )}

          {/* Circles Tab Content */}
          {activeTab === 'circles' && (
            <div className="animate-fadeIn">
              {joinedCommunities.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {joinedCommunities.map((comm) => (
                    <div key={comm.id} className="group bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-start gap-5 hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-1 transition-all duration-300">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${comm.color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-sm`}>
                        <comm.icon size={28} />
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">{comm.title}</h3>
                        </div>
                        <p className="text-slate-600 text-sm mb-4 leading-relaxed">{comm.desc}</p>
                        <div className="flex gap-2">
                           <Link to={`/community/${comm.id}`} className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-teal-600 hover:text-teal-800">
                              Visit Circle <ArrowRightIcon size={12} className="ml-1" />
                           </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Add New Card */}
                  <Link to="/communities" className="bg-white rounded-2xl p-6 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:border-teal-400 hover:bg-teal-50/50 hover:text-teal-600 transition-all group min-h-[160px]">
                    <div className="w-12 h-12 rounded-full bg-slate-100 group-hover:bg-white group-hover:shadow-md flex items-center justify-center mb-3 transition-all">
                      <Plus size={24} />
                    </div>
                    <span className="font-semibold">Join another circle</span>
                  </Link>
                </div>
              ) : (
                <EmptyState 
                  icon={ArrowRightIcon}
                  title="You haven't joined any circles yet"
                  description="Communities are where the healing happens. Find a safe space that resonates with your story."
                  actionLabel="Explore Communities"
                  onAction={() => navigate('/communities')}
                />
              )}
            </div>
          )}

          {/* Notifications Tab Content */}
          {activeTab === 'notifications' && (
            <div className="animate-fadeIn">
              {notifications.length > 0 ? (
                <div className="space-y-4">
                  {notifications.map(notif => {
                      const NotifAvatar = AVATAR_OPTIONS.find(a => a.id === notif.avatarId) || AVATAR_OPTIONS[0];
                      return (
                          <div 
                            key={notif.id} 
                            onClick={() => markNotificationRead(notif.id)}
                            className={`p-4 rounded-xl border flex items-start gap-4 transition-all cursor-pointer ${
                              notif.read ? 'bg-white border-slate-100' : 'bg-teal-50/30 border-teal-100 shadow-sm'
                          }`}
                          >
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${NotifAvatar.color}`}>
                                  <NotifAvatar.icon size={20} />
                              </div>
                              <div className="flex-grow">
                                  <div className="flex justify-between items-start">
                                      <p className="text-sm text-slate-800 leading-relaxed">
                                          <span className="font-bold">{notif.actorName}</span> 
                                          {notif.type === 'like' ? ' liked your story ' : ' replied to '} 
                                          <span className="font-medium italic text-slate-600">"{notif.storyTitle}"</span>
                                      </p>
                                      {!notif.read && <div className="w-2 h-2 rounded-full bg-teal-500 mt-1.5 flex-shrink-0"></div>}
                                  </div>
                                  <span className="text-xs text-slate-400 mt-1 block">{notif.timestamp}</span>
                              </div>
                          </div>
                      );
                  })}
                </div>
              ) : (
                <EmptyState 
                  icon={Lock}
                  title="You're all caught up"
                  description="No new notifications. Join a conversation or share your thoughts to start receiving updates."
                  actionLabel="Browse Discussions"
                  onAction={() => navigate('/communities')}
                />
              )}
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

      {/* Post Writing Modal */}
      {isPostModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
           <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col animate-fadeIn">
              {postSuccess ? (
                 <div className="p-12 text-center">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                       <Check size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Posted Successfully!</h2>
                    <p className="text-slate-600">Your story has been shared with the community.</p>
                 </div>
              ) : (
                 <>
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white z-10">
                       <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                          <PenLine size={20} className="text-teal-600"/> Write Story
                       </h2>
                       <button onClick={() => setIsPostModalOpen(false)} className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                          <X size={20} />
                       </button>
                    </div>
                    
                    <form onSubmit={handlePostSubmit} className="flex-grow flex flex-col">
                       <div className="p-6 space-y-5 flex-grow overflow-y-auto">
                          {/* Community Selector */}
                          <div>
                             <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Post to</label>
                             <select 
                                value={postForm.communityId}
                                onChange={(e) => setPostForm({...postForm, communityId: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all font-medium text-slate-800 cursor-pointer"
                             >
                                <option value="" disabled>Select a community</option>
                                {joinedCommunities.map(c => (
                                   <option key={c.id} value={c.id}>{c.title}</option>
                                ))}
                             </select>
                          </div>

                          {/* Title */}
                          <div>
                             <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Title</label>
                             <input 
                                type="text"
                                placeholder="Give your story a title..."
                                value={postForm.title}
                                onChange={(e) => setPostForm({...postForm, title: e.target.value})}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all font-semibold text-slate-900 placeholder:font-normal"
                             />
                          </div>

                          {/* Content with Rich Text Toolbar */}
                          <div 
                            className={`relative rounded-xl transition-all ${isDragging ? 'ring-2 ring-teal-500 bg-teal-50' : ''}`}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                          >
                             <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Your Story</label>
                             
                             {/* Drag Overlay */}
                             {isDragging && (
                                <div className="absolute inset-0 z-20 bg-teal-50/90 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center text-teal-600 border-2 border-dashed border-teal-400">
                                   <ImageIcon size={48} className="mb-2 animate-bounce" />
                                   <span className="font-bold text-lg">Drop image here</span>
                                </div>
                             )}

                             <div className="flex items-center gap-1 bg-slate-50 p-2 rounded-t-xl border border-b-0 border-slate-200 overflow-x-auto">
                                <div className="flex items-center gap-1 border-r border-slate-200 pr-2 mr-2">
                                    <select 
                                        value={postFont}
                                        onChange={(e) => setPostFont(e.target.value)}
                                        className="bg-transparent text-sm font-medium text-slate-600 focus:outline-none cursor-pointer"
                                    >
                                        <option value="font-sans">Sans</option>
                                        <option value="font-serif">Serif</option>
                                        <option value="font-mono">Mono</option>
                                    </select>
                                </div>
                                <button type="button" onClick={() => insertFormat('**', '**')} className="p-1.5 rounded hover:bg-white hover:shadow-sm text-slate-500 transition-all"><Bold size={16} /></button>
                                <button type="button" onClick={() => insertFormat('*', '*')} className="p-1.5 rounded hover:bg-white hover:shadow-sm text-slate-500 transition-all"><Italic size={16} /></button>
                                <div className="w-px h-4 bg-slate-200 mx-1"></div>
                                <button type="button" onClick={() => insertFormat('\n- ')} className="p-1.5 rounded hover:bg-white hover:shadow-sm text-slate-500 transition-all"><List size={16} /></button>
                                <div className="w-px h-4 bg-slate-200 mx-1"></div>
                                <button 
                                    type="button"
                                    onClick={() => postFileInputRef.current?.click()}
                                    className={`p-1.5 rounded hover:bg-white hover:shadow-sm transition-all ${postImage ? 'text-teal-600 bg-teal-50' : 'text-slate-500'}`}
                                    title="Upload Image"
                                >
                                    <ImageIcon size={16} />
                                </button>
                                <input 
                                    type="file" 
                                    ref={postFileInputRef}
                                    onChange={handlePostImageUpload}
                                    accept="image/*"
                                    className="hidden"
                                />
                             </div>
                             <textarea 
                                ref={postContentRef}
                                placeholder="Share your thoughts..."
                                value={postForm.content}
                                onChange={(e) => setPostForm({...postForm, content: e.target.value})}
                                required
                                rows={6}
                                className={`w-full px-4 py-3 rounded-b-xl border border-slate-200 bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all resize-none text-slate-700 leading-relaxed ${postFont}`}
                             />
                          </div>

                          {/* Post Image Preview */}
                          {postImage && (
                            <div className="relative rounded-xl overflow-hidden border border-slate-200 inline-block w-fit max-w-full group">
                                <img src={postImage} alt="Story attachment" className="max-h-48 object-contain" />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors pointer-events-none" />
                                <button 
                                    type="button"
                                    onClick={() => {
                                        setPostImage(null);
                                        if (postFileInputRef.current) postFileInputRef.current.value = '';
                                    }}
                                    className="absolute top-2 right-2 bg-black/50 hover:bg-rose-500 text-white p-1.5 rounded-full backdrop-blur-sm transition-all transform hover:scale-110 shadow-sm"
                                    title="Remove Image"
                                >
                                    <X size={14} strokeWidth={2.5} />
                                </button>
                            </div>
                          )}
                          
                          <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100">
                             <Lock size={14} />
                             <span>Posted anonymously as <span className="font-bold text-slate-700">{profile.nickname}</span></span>
                          </div>
                       </div>

                       <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-4 justify-end">
                          <button 
                             type="button"
                             onClick={() => setIsPostModalOpen(false)}
                             className="px-6 py-3 rounded-xl text-slate-600 font-semibold hover:bg-slate-200 transition-colors"
                          >
                             Cancel
                          </button>
                          <button 
                             type="submit"
                             className="px-8 py-3 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 shadow-lg shadow-teal-600/20 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2"
                          >
                             <span>Post Story</span>
                             <Send size={16} />
                          </button>
                       </div>
                    </form>
                 </>
              )}
           </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-fadeIn">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white z-10">
              <h2 className="text-xl font-bold text-slate-900">Customize Profile</h2>
              <button onClick={handleCancel} className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-8 space-y-8 overflow-y-auto custom-scrollbar">
              {/* Nickname & Bio */}
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Nickname</label>
                  <input 
                    type="text" 
                    value={editForm.nickname}
                    onChange={(e) => setEditForm({...editForm, nickname: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all font-medium text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Bio</label>
                  <textarea 
                    value={editForm.bio}
                    onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all resize-none text-slate-700"
                  />
                </div>
              </div>

              {/* Avatar Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Choose Avatar</label>
                <div className="grid grid-cols-4 sm:grid-cols-4 gap-4">
                  {AVATAR_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setEditForm({...editForm, avatarId: option.id})}
                      className={`relative flex items-center justify-center aspect-square rounded-2xl transition-all duration-200 ${
                        editForm.avatarId === option.id 
                          ? `ring-2 ring-offset-2 ring-teal-500 scale-100 ${option.color} shadow-md`
                          : `hover:scale-105 opacity-70 hover:opacity-100 ${option.color}`
                      }`}
                    >
                      <option.icon size={28} strokeWidth={1.5} />
                      {editForm.avatarId === option.id && (
                        <div className="absolute -top-2 -right-2 bg-teal-600 text-white rounded-full p-0.5 border-2 border-white shadow-sm">
                          <Check size={12} strokeWidth={3} />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Badge Selection */}
              <div>
                <div className="flex justify-between items-end mb-4">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Display Badges</label>
                  <span className={`text-xs font-medium ${editForm.badges.length >= 3 ? 'text-amber-600' : 'text-slate-400'}`}>
                    {editForm.badges.length}/3 selected
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {AVAILABLE_BADGES.map((badge) => {
                    const isSelected = editForm.badges.includes(badge.id);
                    const isMax = !isSelected && editForm.badges.length >= 3;
                    
                    return (
                      <button
                        key={badge.id}
                        onClick={() => toggleBadge(badge.id)}
                        disabled={isMax}
                        className={`group flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'border-teal-500 bg-teal-50/50 text-teal-900 shadow-sm'
                            : isMax 
                              ? 'border-slate-100 bg-slate-50 opacity-40 cursor-not-allowed'
                              : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className={`p-2 rounded-lg ${isSelected ? 'bg-white shadow-sm' : 'bg-slate-100 group-hover:bg-white'} transition-colors`}>
                          <badge.icon size={16} className={isSelected ? 'text-teal-600' : 'text-slate-500'} />
                        </div>
                        <span className="text-sm font-semibold">{badge.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-4 justify-end">
              <button 
                onClick={handleCancel}
                className="px-6 py-3 rounded-xl text-slate-600 font-semibold hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="px-8 py-3 rounded-xl bg-teal-600 text-white font-bold hover:bg-teal-700 shadow-lg shadow-teal-600/20 hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden flex flex-col animate-fadeIn">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Settings size={20} className="text-slate-400"/> Settings
              </h2>
              <button 
                onClick={() => setIsSettingsOpen(false)} 
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-2">
               {/* Account Settings items */}
               <div className="space-y-1">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">Preferences</h3>
                  <button className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors group">
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 text-slate-500 rounded-lg group-hover:bg-white group-hover:shadow-sm transition-all">
                           <div className="w-4 h-4 bg-slate-400 rounded-full" />
                        </div>
                        <span className="font-medium text-slate-700">Notifications</span>
                     </div>
                     <ArrowRightIcon size={16} className="text-slate-300" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors group">
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 text-slate-500 rounded-lg group-hover:bg-white group-hover:shadow-sm transition-all">
                           <Lock size={18} />
                        </div>
                        <span className="font-medium text-slate-700">Privacy & Security</span>
                     </div>
                     <ArrowRightIcon size={16} className="text-slate-300" />
                  </button>
               </div>

               <div className="border-t border-slate-100 my-4"></div>

               <div className="space-y-1">
                  <h3 className="text-xs font-bold text-rose-400 uppercase tracking-wider px-2 mb-2">Danger Zone</h3>
                  <button 
                    onClick={() => setShowDeleteConfirm(true)}
                    className="w-full flex items-center justify-between p-3 hover:bg-rose-50 rounded-xl transition-colors group text-rose-600"
                  >
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-rose-100 text-rose-500 rounded-lg group-hover:bg-white group-hover:shadow-sm transition-all">
                           <Trash2 size={18} />
                        </div>
                        <span className="font-medium">Delete Account</span>
                     </div>
                     <ArrowRightIcon size={16} className="text-rose-300" />
                  </button>
               </div>
            </div>

            <div className="p-4 bg-slate-50 text-center text-xs text-slate-400 border-t border-slate-100">
               SafeCircles v1.0.0
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
         <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center animate-popIn">
               <div className="w-16 h-16 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle size={32} />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">Delete Account?</h3>
               <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                  This action cannot be undone. All your data, badges, and community memberships will be permanently removed.
               </p>
               <div className="flex flex-col gap-3">
                  <button 
                     onClick={handleDeleteAccount}
                     className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-colors shadow-lg shadow-rose-600/20"
                  >
                     Yes, Delete My Account
                  </button>
                  <button 
                     onClick={() => setShowDeleteConfirm(false)}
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

export default Profile;