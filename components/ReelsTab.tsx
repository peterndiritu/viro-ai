'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Send, MoreVertical, Music, Disc } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useViroStore, Reel } from '@/lib/store';
import { MOCK_REELS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export default function ReelsTab() {
  const { reels, setReels, toggleReelLike } = useViroStore();
  
  useEffect(() => {
    if (reels.length === 0) {
      setReels(MOCK_REELS);
    }
  }, [reels, setReels]);

  return (
    <div className="h-full bg-black flex flex-col items-center overflow-y-scroll snap-y snap-mandatory no-scrollbar">
      {reels.map((reel) => (
        <ReelItem key={reel.id} reel={reel} onLike={() => toggleReelLike(reel.id)} />
      ))}
    </div>
  );
}

function ReelItem({ reel, onLike }: { reel: Reel; onLike: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(console.error);
          setIsPlaying(true);
        } else {
          videoRef.current?.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.6 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full min-h-screen snap-start bg-zinc-900 flex flex-col overflow-hidden"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        src={reel.videoUrl}
        className="absolute inset-0 w-full h-full object-cover"
        loop
        playsInline
        onClick={togglePlay}
      />

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 pointer-events-none" />

      {/* Play/Pause indicator */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="p-5 bg-black/20 backdrop-blur-md rounded-full">
              <div className="w-12 h-12 border-4 border-white/40 border-t-white rounded-full animate-spin" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right Action Bar */}
      <div className="absolute right-3 bottom-24 flex flex-col items-center gap-6 z-10">
        <div className="flex flex-col items-center gap-1">
          <motion.button 
            whileTap={{ scale: 0.8 }}
            onClick={onLike}
            className={cn(
              "p-3 rounded-full backdrop-blur-md transition-all",
              reel.isLiked ? "bg-red-500/80 text-white" : "bg-black/20 text-white hover:bg-black/40"
            )}
          >
            <Heart size={28} fill={reel.isLiked ? "currentColor" : "none"} />
          </motion.button>
          <span className="text-[10px] font-black text-white shadow-sm">{reel.likes.toLocaleString()}</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button className="p-3 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-all">
            <MessageCircle size={28} />
          </button>
          <span className="text-[10px] font-black text-white shadow-sm">{reel.commentsCount.toLocaleString()}</span>
        </div>

        <button className="p-3 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-all">
          <Send size={28} />
        </button>

        <button className="p-3 rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-all">
          <MoreVertical size={24} />
        </button>

        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="mt-4 p-2 bg-black/40 rounded-full border border-white/20"
        >
          <Disc size={20} className="text-white" />
        </motion.div>
      </div>

      {/* Bottom Content Area */}
      <div className="absolute bottom-6 left-4 right-20 flex flex-col gap-3 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-lg">
            <Image 
              src={reel.avatar} 
              alt={reel.username} 
              width={40} 
              height={40} 
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-black text-sm text-white drop-shadow-md">@{reel.username}</span>
          <button className="px-3 py-1 bg-white text-black text-[10px] font-black rounded-md uppercase tracking-widest shadow-lg active:scale-95 transition-transform">
            Follow
          </button>
        </div>

        <p className="text-sm text-white/90 drop-shadow-md line-clamp-2 leading-snug">
          {reel.caption}
        </p>

        <div className="flex items-center gap-2 text-white/80">
          <Music size={14} className="animate-pulse" />
          <div className="overflow-hidden w-full h-5 relative">
            <motion.div 
              animate={{ x: ["100%", "-100%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute whitespace-nowrap text-[11px] font-bold tracking-tighter"
            >
              {reel.musicName} — Original Audio — {reel.username}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
