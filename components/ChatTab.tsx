'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Search, Edit, ChevronLeft, MoreHorizontal, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MOCK_CONVERSATIONS } from '@/lib/mock-data';
import { motion } from 'motion/react';

export default function ChatTab() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = MOCK_CONVERSATIONS.filter(
    (conv) =>
      conv.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-black text-white">
      {/* Header */}
      <header className="px-4 py-4 flex items-center justify-between border-b border-white/5 sticky top-0 bg-black/80 backdrop-blur-xl z-20">
        <div className="flex items-center gap-4">
          <ChevronLeft size={28} className="text-white hover:text-white/70 cursor-pointer" />
          <h1 className="text-xl font-black tracking-tight">Messages</h1>
        </div>
        <div className="flex items-center gap-4">
          <MoreHorizontal size={24} className="text-white/60 hover:text-white cursor-pointer" />
          <Edit size={24} className="text-white/60 hover:text-white cursor-pointer" />
        </div>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-3">
        <div className="relative group">
          <Search 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-[#0095F6] transition-colors" 
            size={18} 
          />
          <input
            type="text"
            placeholder="Search messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-[#0095F6] focus:border-transparent transition-all placeholder:text-white/20"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        {filteredConversations.length > 0 ? (
          <div className="flex flex-col">
            {filteredConversations.map((conv) => (
              <motion.div
                key={conv.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-4 px-4 py-4 hover:bg-white/5 cursor-pointer transition-colors border-b border-white/5 active:scale-[0.98]"
              >
                {/* Avatar */}
                <div className="relative shrink-0">
                  <div className="w-14 h-14 rounded-full overflow-hidden border border-white/10">
                    <Image
                      src={conv.user.avatar}
                      alt={conv.user.name}
                      width={56}
                      height={56}
                      className="object-cover"
                    />
                  </div>
                  {conv.unread && (
                    <div className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#0095F6] rounded-full border-2 border-black" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <h3 className="font-bold text-[15px] truncate pr-2">
                      {conv.user.name}
                    </h3>
                    <span className="text-[11px] text-white/30 font-medium whitespace-nowrap">
                      {conv.time}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className={cn(
                      "text-[13px] truncate pr-4",
                      conv.unread ? "text-white font-bold" : "text-white/40 font-medium"
                    )}>
                      {conv.lastMessage}
                    </p>
                  </div>
                </div>

                {/* Action Icon */}
                <Camera size={20} className="text-white/20 hover:text-white/60 transition-colors shrink-0" />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center px-8">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <Search size={32} className="text-white/20" />
            </div>
            <p className="text-white/40 font-medium">
              No messages found syncing for &quot;{searchQuery}&quot;
            </p>
          </div>
        )}
      </div>

      {/* Footer hint */}
      <div className="px-4 py-6 border-t border-white/5 text-center">
        <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] font-black">
          Encrypted P2P Channels Active
        </p>
      </div>
    </div>
  );
}
