'use client';

import Image from 'next/image';
import { Settings, Grid, Bookmark, Play, Menu, ChevronDown } from 'lucide-react';
import { useViroStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export default function ProfileTab() {
  const { user, posts } = useViroStore();
  const [activeTab, setActiveTab] = useState<'posts' | 'reels' | 'saved'>('posts');

  // Filter posts for the current user (in this mock, we'll just show some posts)
  const userPosts = posts.slice(0, 6);

  return (
    <div className="flex flex-col h-full bg-black text-white">
      {/* Header */}
      <header className="h-14 flex items-center justify-between px-4 sticky top-0 bg-black z-10">
        <div className="flex items-center gap-1 font-black text-xl tracking-tighter">
          <span>{user.username}</span>
          <ChevronDown size={16} className="text-white/60" />
        </div>
        <div className="flex items-center gap-4">
          <Settings size={22} className="text-white" />
          <Menu size={22} className="text-white" />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-20">
        {/* Profile Info */}
        <div className="px-4 py-4 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="relative w-20 h-20 rounded-full p-[2px] bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]">
              <div className="w-full h-full rounded-full p-[2px] bg-black">
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <Image 
                    src={user.avatar} 
                    alt={user.username} 
                    fill 
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-8 px-4">
              <StatItem label="Posts" value={userPosts.length} />
              <StatItem label="Followers" value="1.2k" />
              <StatItem label="Following" value="482" />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="font-bold text-sm">Crypto King</span>
            <p className="text-sm text-white/80 leading-relaxed max-w-[80%]">
              Building the future of Web3 Social. 
              📍 Decentralized Space
              🚀 To the moon!
            </p>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 h-9 bg-white/10 hover:bg-white/15 rounded-lg text-sm font-bold transition-colors">
              Edit Profile
            </button>
            <button className="flex-1 h-9 bg-white/10 hover:bg-white/15 rounded-lg text-sm font-bold transition-colors">
              Share Profile
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-t border-white/5 mt-4">
          <TabButton 
            active={activeTab === 'posts'} 
            onClick={() => setActiveTab('posts')}
            icon={Grid}
          />
          <TabButton 
            active={activeTab === 'reels'} 
            onClick={() => setActiveTab('reels')}
            icon={Play}
          />
          <TabButton 
            active={activeTab === 'saved'} 
            onClick={() => setActiveTab('saved')}
            icon={Bookmark}
          />
        </div>

        {/* Post Grid */}
        <div className="grid grid-cols-3 gap-0.5 mt-0.5">
          {userPosts.map((post) => (
            <div key={post.id} className="relative aspect-square bg-white/5 group overflow-hidden">
              <Image 
                src={post.mediaUrl} 
                alt="Post" 
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              {post.type === 'video' && (
                <div className="absolute top-2 right-2 text-white drop-shadow-md">
                  <Play size={14} fill="currentColor" />
                </div>
              )}
            </div>
          ))}
          
          {/* Fillers for demo */}
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="relative aspect-square bg-white/5">
              <Image 
                src={`https://picsum.photos/seed/profile_${i}/400/400`} 
                alt="Post filler" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-black text-base">{value}</span>
      <span className="text-xs text-white/40">{label}</span>
    </div>
  );
}

function TabButton({ active, onClick, icon: Icon }: { active: boolean; onClick: () => void; icon: any }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex-1 flex justify-center py-3 border-t-2 transition-all",
        active ? "border-white text-white" : "border-transparent text-white/40"
      )}
    >
      <Icon size={20} strokeWidth={active ? 2.5 : 2} />
    </button>
  );
}
