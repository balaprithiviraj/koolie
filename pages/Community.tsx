
import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS, MOCK_POSTS } from '../constants';
import { 
  Heart, 
  MessageCircle, 
  Send, 
  MoreHorizontal, 
  MapPin,
  CheckCircle2,
  Plus
} from 'lucide-react';

interface CommunityProps {
  lang: Language;
  followedIds: Set<string>;
  onToggleFollow: (id: string) => void;
}

const Community: React.FC<CommunityProps> = ({ lang, followedIds, onToggleFollow }) => {
  const t = TRANSLATIONS[lang];
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    const newLiked = new Set(likedPosts);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
    }
    setLikedPosts(newLiked);
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50/50">
      {/* Top Bar for Community */}
      <div className="sticky top-[68px] z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <h2 className="text-xl font-black italic tracking-tighter text-black">WORK FEED</h2>
        <div className="flex items-center space-x-4">
          <button className="text-black hover:text-blue-600 transition-colors">
            <Plus size={24} strokeWidth={3} />
          </button>
          <button className="text-black hover:text-blue-600 transition-colors">
            <Heart size={24} strokeWidth={3} />
          </button>
        </div>
      </div>

      <div className="pb-12 space-y-6 pt-3 px-2">
        {posts.map((post) => {
          const isFollowing = followedIds.has(post.workerId);
          return (
            <div key={post.id} className="bg-white border border-slate-100 rounded-[2rem] overflow-hidden shadow-sm">
              {/* Post Header */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img 
                      src={post.workerAvatar} 
                      alt={post.workerName} 
                      className="w-10 h-10 rounded-xl border-2 border-blue-600 p-0.5" 
                    />
                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full">
                      <CheckCircle2 size={14} className="text-black fill-black text-white" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-sm text-black">{post.workerName}</span>
                      <span className="text-slate-300 text-xs">•</span>
                      <button 
                        onClick={() => onToggleFollow(post.workerId)}
                        className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isFollowing ? 'text-slate-400' : 'text-blue-600'}`}
                      >
                        {isFollowing ? t.following : t.follow}
                      </button>
                    </div>
                    <div className="flex items-center text-[10px] text-slate-500 font-bold uppercase tracking-tight">
                      <MapPin size={10} className="mr-0.5 text-blue-600" /> {post.location}
                    </div>
                  </div>
                </div>
                <button className="text-slate-400 p-1">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              {/* Post Image */}
              <div className="aspect-[4/5] w-full bg-slate-100 overflow-hidden relative">
                <img 
                  src={post.imageUrl} 
                  alt="Work showcase" 
                  className="w-full h-full object-cover" 
                  onDoubleClick={() => toggleLike(post.id)}
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 shadow-xl">
                  {post.skill}
                </div>
              </div>

              {/* Engagement Bar */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-5">
                    <button 
                      onClick={() => toggleLike(post.id)}
                      className={`transition-all active:scale-150 ${likedPosts.has(post.id) ? 'text-blue-600' : 'text-black'}`}
                    >
                      <Heart size={28} strokeWidth={2.5} fill={likedPosts.has(post.id) ? "currentColor" : "none"} />
                    </button>
                    <button className="text-black hover:text-blue-600 transition-colors">
                      <MessageCircle size={28} strokeWidth={2.5} />
                    </button>
                    <button className="text-black hover:text-blue-600 transition-colors">
                      <Send size={28} strokeWidth={2.5} />
                    </button>
                  </div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{post.timestamp}</div>
                </div>

                {/* Likes */}
                <div className="text-sm font-black text-black mb-1.5 italic">
                  {post.likes + (likedPosts.has(post.id) ? 1 : 0)} LIKES
                </div>

                {/* Caption */}
                <div className="text-sm text-slate-800 leading-relaxed font-medium">
                  <span className="font-black mr-2 text-black uppercase tracking-tighter">{post.workerName}</span>
                  {lang === 'EN' ? post.caption : post.captionTa}
                </div>
                
                {/* View Comments Simulation */}
                <button className="text-slate-400 text-[11px] font-black uppercase tracking-widest mt-3 hover:text-blue-600 transition-colors">
                  View all comments
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Community;
