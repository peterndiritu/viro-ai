'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Zap, PlusSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useViroStore } from '@/lib/store';
import { MOCK_POSTS, MOCK_STORIES } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import StoryList from './StoryList';
import CreateModal from './CreateModal';

export default function HomeTab() {
  const { posts, setPosts, setStories, toggleLike } = useViroStore();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  useEffect(() => {
    // Fill with mock data if empty
    if (posts.length === 0) {
      setPosts(MOCK_POSTS);
      setStories(MOCK_STORIES);
    }
  }, [posts.length, setPosts, setStories]);

  return (
    <div className="flex flex-col h-full bg-black">
      {/* Header */}
      <header className="h-14 flex items-center justify-between px-4 border-b border-white/5 sticky top-0 bg-black/80 backdrop-blur-xl z-50">
        <span className="text-2xl font-black tracking-tighter text-white">VIRO</span>
        <div className="flex items-center gap-4">
          <button onClick={() => setIsCreateOpen(true)} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
            <PlusSquare size={24} className="text-white" />
          </button>
          <Heart size={24} className="text-white" />
          <Send size={24} className="text-white" />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Stories */}
        <StoryList />

        {/* Feed */}
        <div className="flex flex-col">
          {posts.map((post) => (
            <div key={post.id} className="border-b border-white/5 animate-in fade-in duration-500">
              {/* Post Header */}
              <div className="flex items-center justify-between p-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 relative">
                    <Image src={post.avatar} alt={post.username} fill className="object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-bold text-white">@{post.username}</span>
                      {post.hasPremium && (
                        <div className="w-3 h-3 bg-[#0095F6] rounded-sm flex items-center justify-center">
                          <Zap size={8} className="text-white fill-white" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <button className="text-white/40">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              {/* Post Media */}
              <div 
                className="relative aspect-square w-full bg-white/5"
                onDoubleClick={() => toggleLike(post.id)}
              >
                <Image 
                  src={post.mediaUrl} 
                  alt="Post media" 
                  fill 
                  className="object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Post Actions */}
              <div className="flex items-center justify-between p-3 pb-1">
                <div className="flex items-center gap-4">
                  <button onClick={() => toggleLike(post.id)}>
                    <Heart 
                      size={26} 
                      className={cn("transition-colors", post.isLiked ? 'text-red-500 fill-red-500' : 'text-white')} 
                    />
                  </button>
                  <MessageCircle size={26} className="text-white" />
                  <Send size={26} className="text-white" />
                </div>
                <Bookmark size={26} className="text-white" />
              </div>

              {/* Post Info */}
              <div className="px-3 pb-4 flex flex-col gap-1">
                <span className="text-sm font-black text-white">{post.likes.toLocaleString()} likes</span>
                <div className="flex gap-2 text-sm">
                  <span className="font-bold text-white">@{post.username}</span>
                  <p className="text-white/80 line-clamp-2">{post.caption}</p>
                </div>
                <button className="text-sm text-white/40 mt-1">View all {post.commentsCount} comments</button>
                <span className="text-[10px] text-white/20 uppercase font-bold tracking-widest mt-1">{post.timeAgo} ago</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isCreateOpen && (
          <CreateModal onClose={() => setIsCreateOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
