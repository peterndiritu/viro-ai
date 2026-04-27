'use client';

import { useState, useRef, useEffect } from 'react';
import { useViroStore, Post } from '@/lib/store';
import { X, Music, RotateCcw, Zap, Type, Smile, ChevronRight, Check, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { uploadToIPFS } from '@/lib/p2p-service';

export default function CreateModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<'capture' | 'finalize'>('capture');
  const [duration, setDuration] = useState('60s');
  const [isUploading, setIsUploading] = useState(false);
  const [verdict] = useState(() => {
    const score = Math.floor(Math.random() * 40) + 60; // 60-100
    if (score > 80) return { score, status: 'GO', feedback: 'Strong hook, post it' };
    if (score > 60) return { score, status: 'MAYBE', feedback: 'Consider a better hook' };
    return { score, status: 'NO-GO', feedback: 'Low engagement forecast' };
  });
  const [caption, setCaption] = useState('');
  const addPost = useViroStore(state => state.addPost);

  const handlePost = async () => {
    setIsUploading(true);
    try {
      // Mocking getting a file from the "camera" for IPFS upload
      const response = await fetch('https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4');
      const blob = await response.blob();
      const cid = await uploadToIPFS(blob);
      console.log('Video uploaded to IPFS with CID:', cid);

      const newPost: Post = {
        id: Math.random().toString(),
        username: 'you',
        avatar: 'https://picsum.photos/seed/you/200/200',
        type: 'video',
        mediaUrl: `https://ipfs.io/ipfs/${cid}`,
        caption: caption,
        likes: 0,
        commentsCount: 0,
        hasPremium: true,
        timeAgo: 'Just now',
        isNodeActive: true,
        hostingCount: 0
      };
      addPost(newPost);
      onClose();
    } catch (error) {
      console.error('Post failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="absolute inset-0 z-[100] bg-black flex flex-col"
    >
      {step === 'capture' ? (
        <div className="relative flex-1 flex flex-col">
          {/* Header */}
          <div className="absolute top-0 inset-x-0 p-4 flex justify-between items-center z-10">
            <button onClick={onClose} className="p-2 bg-black/20 rounded-full backdrop-blur-md">
              <X size={24} />
            </button>
            <div className="bg-black/20 backdrop-blur-md rounded-full px-4 py-1.5 flex items-center gap-2">
              <Music size={18} />
              <span className="text-xs font-bold">Add Music</span>
            </div>
            <button 
              onClick={() => setStep('finalize')}
              className="bg-white text-black px-5 py-1.5 rounded-full font-bold text-sm"
            >
              Next
            </button>
          </div>

          {/* Camera Mock */}
          <div className="flex-1 bg-[#1a1a1a] relative flex items-center justify-center overflow-hidden">
             <div className="absolute inset-0 opacity-40">
               <Image src="https://picsum.photos/seed/camera/1080/1920" alt="camera" fill className="object-cover" />
             </div>
             <div className="flex flex-col items-center gap-4 z-10 text-center px-10">
                <div className="w-16 h-16 rounded-full border-4 border-white/20 flex items-center justify-center">
                   <div className="w-12 h-12 rounded-full border-4 border-white" />
                </div>
                <p className="text-white font-bold text-lg drop-shadow-lg">Hold to record or tap for photo</p>
             </div>

             {/* Right Controls */}
             <div className="absolute right-4 top-24 flex flex-col gap-6 z-10">
                {[
                  { icon: RotateCcw, label: 'Flip' },
                  { icon: Zap, label: 'Flash' },
                  { icon: Type, label: 'Text' },
                  { icon: Smile, label: 'Effects' }
                ].map(item => (
                  <div key={item.label} className="flex flex-col items-center gap-1">
                     <item.icon size={28} className="drop-shadow-lg" />
                     <span className="text-[10px] font-bold drop-shadow-md">{item.label}</span>
                  </div>
                ))}
             </div>

             {/* Viro Verdict Banner */}
             {verdict && (
               <motion.div 
                 initial={{ x: -20, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 className={`absolute bottom-32 left-4 px-4 py-2 rounded-xl backdrop-blur-md flex flex-col gap-0.5 z-10 border ${verdict.score > 80 ? 'bg-green-500/20 border-green-500/50' : 'bg-yellow-500/20 border-yellow-500/50'}`}
               >
                 <div className="flex items-center gap-2">
                   <Zap size={14} className={verdict.score > 80 ? 'text-green-400 fill-green-400' : 'text-yellow-400 fill-yellow-400'} />
                   <span className="text-[11px] font-black uppercase tracking-wider">Viro Verdict: {verdict.status} {verdict.score}%</span>
                 </div>
                 <span className="text-xs font-semibold text-white/90">{verdict.feedback}</span>
               </motion.div>
             )}
          </div>

          {/* Bottom Pills */}
          <div className="h-20 bg-black flex items-center justify-center gap-4 px-4">
             {['15s', '60s', '3m', '10m', 'Photo'].map(d => (
               <button 
                 key={d} 
                 onClick={() => setDuration(d)}
                 className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${duration === d ? 'bg-white text-black' : 'text-white/60'}`}
               >
                 {d}
               </button>
             ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col">
           <header className="h-[60px] flex items-center justify-between px-4 border-b border-[#262626]">
              <button onClick={() => setStep('capture')}><X size={24} /></button>
              <h2 className="font-bold">New Post</h2>
              <button onClick={handlePost} disabled={isUploading} className="text-[#0095F6] font-bold flex items-center gap-2">
                {isUploading && <Loader2 size={16} className="animate-spin" />}
                Post
              </button>
           </header>

           <div className="p-4 flex flex-col gap-6">
              <div className="flex gap-4">
                 <div className="w-20 h-28 bg-[#1a1a1a] rounded-lg overflow-hidden relative border border-[#262626]">
                   <Image src="https://picsum.photos/seed/camera/200/300" alt="draft" fill className="object-cover" />
                 </div>
                 <textarea 
                   placeholder="Write a caption or add hashtags..." 
                   className="bg-transparent flex-1 resize-none text-sm pt-2 focus:outline-none h-28"
                   value={caption}
                   onChange={e => setCaption(e.target.value)}
                 />
              </div>

              <div className="flex flex-col gap-4">
                 {[
                   { label: 'Share to Reels', default: true },
                   { label: 'Share to Home', default: true },
                   { label: 'Share to Story', default: false },
                 ].map(item => (
                    <div key={item.label} className="flex items-center justify-between py-1">
                       <span className="text-sm font-medium">{item.label}</span>
                       <div className={`w-5 h-5 rounded border ${item.default ? 'bg-[#0095F6] border-[#0095F6]' : 'border-[#262626]'} flex items-center justify-center`}>
                          {item.default && <Check size={14} className="text-white" />}
                       </div>
                    </div>
                 ))}
              </div>

              <div className="flex flex-col gap-3 pt-4">
                 <div className="flex justify-between items-center text-sm font-medium">
                    <span>Tag People</span>
                    <ChevronRight size={18} className="text-white/40" />
                 </div>
                 <div className="flex justify-between items-center text-sm font-medium">
                    <span>Add Location</span>
                    <ChevronRight size={18} className="text-white/40" />
                 </div>
              </div>
           </div>

           <div className="mt-auto p-4 flex gap-3 pb-12 shadow-inner">
              <button className="flex-1 h-12 rounded-xl border border-[#262626] font-bold">Save Draft</button>
              <button 
                onClick={handlePost} 
                disabled={isUploading}
                className="flex-1 h-12 rounded-xl bg-[#0095F6] text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#0095F6]/20"
              >
                {isUploading && <Loader2 size={20} className="animate-spin" />}
                Post Now
              </button>
           </div>
        </div>
      )}
    </motion.div>
  );
}
