'use client';

import Image from 'next/image';
import { Settings, Grid, Bookmark, Play, Menu, ChevronDown, Wallet, Server, ShieldCheck, Zap } from 'lucide-react';
import { useViroStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { motion } from 'motion/react';

export default function ProfileTab() {
  const { user, posts } = useViroStore();
  const [activeTab, setActiveTab] = useState<'posts' | 'reels' | 'saved'>('posts');

  // Filter posts for the current user
  const userPosts = posts.slice(0, 6);

  return (
    <div className="flex flex-col h-full bg-black text-white">
      {/* Header */}
      <header className="h-14 flex items-center justify-between px-4 sticky top-0 bg-black/80 backdrop-blur-xl z-20 border-b border-white/5">
        <div className="flex items-center gap-1 font-black text-xl tracking-tighter hover:opacity-70 transition-opacity cursor-pointer">
          <span>{user.username}</span>
          <ChevronDown size={14} className="text-white/40" />
        </div>
        <div className="flex items-center gap-5">
          <button className="relative">
            <Zap size={22} className="text-[#f9ce34]" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f9ce34] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#f9ce34]"></span>
            </span>
          </button>
          <Settings size={22} className="text-white hover:rotate-90 transition-transform duration-500 cursor-pointer" />
          <Menu size={22} className="text-white cursor-pointer" />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-20">
        {/* Profile Info Summary */}
        <div className="px-4 pt-6 pb-4 flex flex-col gap-6">
          <div className="flex items-center gap-8">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative w-24 h-24 shrink-0 rounded-full p-[2.5px] bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]"
            >
              <div className="w-full h-full rounded-full p-[2.5px] bg-black">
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
              <div className="absolute bottom-1 right-1 w-6 h-6 bg-[#0095F6] border-2 border-black rounded-full flex items-center justify-center">
                <ShieldCheck size={12} className="text-white" fill="currentColor" />
              </div>
            </motion.div>
            
            <div className="flex-1 flex justify-around">
              <StatItem label="Posts" value={userPosts.length + 12} />
              <StatItem label="Followers" value="12.4k" />
              <StatItem label="Following" value="482" />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-black text-lg tracking-tight">Crypto King</span>
            <p className="text-sm text-white/70 leading-relaxed max-w-[90%]">
              Building the future of Decentralized Social Media. 
              📍 Helia Node Operator #102
              🚀 Web3 Pioneer | OG Miner
            </p>
            <div className="flex items-center gap-1 mt-1">
               <div className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-black uppercase text-white/40 tracking-widest">
                 Developer
               </div>
               <div className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-black uppercase text-white/40 tracking-widest">
                 Node Host
               </div>
            </div>
          </div>

          {/* Web3 / Wallet Sections */}
          <div className="grid grid-cols-2 gap-3">
             <motion.div 
               whileTap={{ scale: 0.98 }}
               className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-2 group hover:bg-white/10 transition-colors"
             >
                <div className="flex items-center justify-between">
                  <Wallet size={18} className="text-blue-400" />
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-wider">Wallet</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-black tracking-tight">4.82 ETH</span>
                  <span className="text-[11px] text-white/40">≈ $12,450.00</span>
                </div>
             </motion.div>

             <motion.div 
               whileTap={{ scale: 0.98 }}
               className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-2 group hover:bg-white/10 transition-colors"
             >
                <div className="flex items-center justify-between">
                  <Server size={18} className="text-green-400" />
                  <span className="text-[10px] font-bold text-white/30 uppercase tracking-wider">Node</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-black tracking-tight">Online</span>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[11px] text-white/40">24 Peers Connected</span>
                  </div>
                </div>
             </motion.div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 h-10 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-black transition-all active:scale-[0.98] border border-white/5">
              Edit Profile
            </button>
            <button className="flex-1 h-10 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-black transition-all active:scale-[0.98] border border-white/5">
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
            <div key={post.id} className="relative aspect-square bg-white/5 group overflow-hidden cursor-pointer">
              <Image 
                src={post.mediaUrl} 
                alt="Post" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              {post.type === 'video' && (
                <div className="absolute top-2 right-2 text-white drop-shadow-md">
                  <Play size={14} fill="currentColor" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                 <div className="flex items-center gap-1 text-white font-bold text-xs">
                    <Heart size={14} fill="currentColor" />
                    {Math.floor(Math.random() * 1000)}
                 </div>
                 <div className="flex items-center gap-1 text-white font-bold text-xs">
                    <Play size={14} fill="currentColor" />
                    {Math.floor(Math.random() * 5000)}
                 </div>
              </div>
            </div>
          ))}
          
          {/* Fillers for demo */}
          {[1,2,3,4,5,6,7,8,9].map((i) => (
            <div key={i} className="relative aspect-square bg-white/5 group cursor-pointer overflow-hidden">
              <Image 
                src={`https://picsum.photos/seed/profile_${i}/400/400`} 
                alt="Post filler" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110"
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
    <div className="flex flex-col items-center group cursor-pointer">
      <span className="font-black text-lg group-hover:text-blue-400 transition-colors">{value}</span>
      <span className="text-[11px] text-white/30 font-bold uppercase tracking-widest">{label}</span>
    </div>
  );
}

function TabButton({ active, onClick, icon: Icon }: { active: boolean; onClick: () => void; icon: any }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex-1 flex justify-center py-4 border-t-2 transition-all",
        active ? "border-white text-white" : "border-transparent text-white/30"
      )}
    >
      <Icon size={20} className={active ? "scale-110" : "scale-100"} strokeWidth={active ? 3 : 2} />
    </button>
  );
}
