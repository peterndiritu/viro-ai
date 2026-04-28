'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useViroStore, Story } from '@/lib/store';
import { cn } from '@/lib/utils';

export default function StoryList() {
  const { stories, user } = useViroStore();
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  return (
    <div className="flex items-center gap-4 px-4 py-4 overflow-x-auto no-scrollbar border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-40">
      {/* My Story */}
      <Link href="/create" className="flex flex-col items-center gap-1 shrink-0 group">
        <div className="relative w-[68px] h-[68px] p-[3px] rounded-full">
          <div className="w-full h-full rounded-full overflow-hidden border-2 border-white/10 relative transition-transform group-active:scale-95">
            <Image 
              src={user.avatar} 
              alt={user.username} 
              fill 
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <div className="w-5 h-5 bg-[#0095F6] rounded-full flex items-center justify-center border-2 border-black">
                <Plus size={12} className="text-white" strokeWidth={3} />
              </div>
            </div>
          </div>
        </div>
        <span className="text-[10px] font-medium text-white/60">Your Story</span>
      </Link>

      {/* Others Stories */}
      {stories.map((story) => (
        <button
          key={story.id}
          onClick={() => setSelectedStory(story)}
          className="flex flex-col items-center gap-1 shrink-0 group"
        >
          <div className={cn(
            "w-[68px] h-[68px] p-[3px] rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]",
            story.viewed && "from-white/10 to-white/10"
          )}>
            <div className="w-full h-full rounded-full p-[2px] bg-black">
              <div className="w-full h-full rounded-full overflow-hidden relative border border-white/5">
                <Image 
                  src={story.userAvatar} 
                  alt={story.username} 
                  fill 
                  className="object-cover transition-transform group-active:scale-90"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
          <span className="text-[10px] font-medium text-white/80 max-w-[64px] truncate">
            {story.username}
          </span>
        </button>
      ))}

      {/* Story Viewer Modal */}
      <AnimatePresence>
        {selectedStory && (
          <StoryViewer 
            story={selectedStory} 
            onClose={() => setSelectedStory(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function StoryViewer({ story, onClose }: { story: Story; onClose: () => void }) {
  const [reactions, setReactions] = useState<{ id: number; emoji: string }[]>([]);
  const REACTION_EMOJIS = ['❤️', '🙌', '🔥', '👏', '😢', '😍', '😮', '😂'];

  const sendReaction = (emoji: string) => {
    const id = Date.now();
    setReactions(prev => [...prev, { id, emoji }]);
    
    // Remote animation from state after 1 second
    setTimeout(() => {
      setReactions(prev => prev.filter(r => r.id !== id));
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      className="fixed inset-0 z-[100] bg-black"
    >
      <div className="relative h-full w-full max-w-[480px] mx-auto overflow-hidden">
        {/* Progress Bar Container */}
        <div className="absolute top-4 left-4 right-4 flex gap-1 z-50">
          <div className="h-0.5 flex-1 bg-white/30 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 5, ease: 'linear' }}
              onAnimationComplete={onClose}
              className="h-full bg-white"
            />
          </div>
        </div>

        {/* Header */}
        <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20 relative">
              <Image 
                src={story.userAvatar} 
                alt={story.username} 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-sm font-bold text-white shadow-sm">{story.username}</span>
            <span className="text-xs text-white/60">2h</span>
          </div>
          <button onClick={onClose} className="p-2 text-white">
            <Plus size={24} className="rotate-45" />
          </button>
        </div>

        {/* Media */}
        <div className="h-full w-full relative">
          <Image 
            src={story.mediaUrl} 
            alt="Story content" 
            fill 
            className="object-cover"
            priority
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Floating Reactions Animation */}
        <AnimatePresence>
          {reactions.map((r) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 0, scale: 0.5, x: 0 }}
              animate={{ opacity: 1, y: -400, scale: 3, x: (Math.random() - 0.5) * 200 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute bottom-40 left-1/2 -translate-x-1/2 text-4xl z-[60] pointer-events-none select-none"
            >
              {r.emoji}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Quick Reactions Panel */}
        <div className="absolute bottom-24 left-0 right-0 px-4 grid grid-cols-4 gap-2 z-50">
          {REACTION_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              onClick={() => sendReaction(emoji)}
              className="h-10 text-2xl hover:bg-white/10 rounded-xl transition-colors active:scale-75"
            >
              {emoji}
            </button>
          ))}
        </div>

        {/* Reply Bar */}
        <div className="absolute bottom-8 left-4 right-4 flex gap-4 items-center z-50">
          <div className="flex-1 h-12 bg-white/10 backdrop-blur-md rounded-full border border-white/20 px-6 flex items-center">
            <span className="text-white/60 text-sm">Send message</span>
          </div>
          <button className="text-white">
            <Plus size={24} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
