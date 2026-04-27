'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Image as ImageIcon, X, Check, Loader2 } from 'lucide-react';
import { useViroStore } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export default function CreatePage() {
  const router = useRouter();
  const { addStory, user } = useViroStore();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const url = URL.createObjectURL(selectedFile);
      setPreview(url);
      setStatus('idle');
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setStatus('uploading');
    setProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    // Simulate server processing
    await new Promise((resolve) => setTimeout(resolve, 2500));

    setStatus('success');
    setUploading(false);
    setProgress(100);

    // Add to store
    addStory({
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      username: user.username,
      userAvatar: user.avatar,
      mediaUrl: preview!,
      type: 'image',
      createdAt: Date.now(),
    });

    toast.success('Story posted successfully!');

    // Wait a bit to show success state before navigating
    setTimeout(() => {
      router.push('/home');
    }, 1500);
  };

  const clearSelection = () => {
    setFile(null);
    setPreview(null);
    setProgress(0);
    setStatus('idle');
  };

  return (
    <div className="flex flex-col h-full bg-black">
      <header className="h-14 flex items-center justify-between px-4 border-b border-white/5 sticky top-0 bg-black/80 backdrop-blur-xl z-50">
        <button onClick={() => router.back()} className="text-white">
          <X size={24} />
        </button>
        <span className="font-bold text-white">Create Story</span>
        <div className="w-10" />
      </header>

      <div className="flex-1 p-6 flex flex-col items-center justify-center">
        {!preview ? (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full aspect-[9/16] max-w-xs border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center gap-4 bg-white/5"
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
              <Camera size={32} className="text-white/40" />
            </div>
            <p className="text-sm text-white/40 font-medium">Capture or upload a story</p>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-2 bg-white text-black rounded-full font-bold text-sm active:scale-95 transition-transform"
            >
              Select Media
            </button>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              accept="image/*,video/*" 
              className="hidden" 
            />
          </motion.div>
        ) : (
          <div className="w-full max-w-xs flex flex-col gap-6">
            <div className="relative aspect-[9/16] rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
              <Image src={preview} alt="Preview" fill className="object-cover" unoptimized />
              
              {/* Overlay during upload */}
              <AnimatePresence>
                {status !== 'idle' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-8 gap-4 text-center"
                  >
                    {status === 'uploading' && (
                      <>
                        <div className="relative w-20 h-20 flex items-center justify-center">
                          <svg className="w-full h-full -rotate-90">
                            <circle
                              cx="40"
                              cy="40"
                              r="36"
                              className="stroke-white/10 fill-none"
                              strokeWidth="4"
                            />
                            <motion.circle
                              cx="40"
                              cy="40"
                              r="36"
                              className="stroke-[#0095F6] fill-none"
                              strokeWidth="4"
                              strokeDasharray="226"
                              animate={{ strokeDashoffset: 226 - (226 * progress) / 100 }}
                              transition={{ duration: 0.3 }}
                            />
                          </svg>
                          <span className="absolute text-xs font-bold text-white">{Math.round(progress)}%</span>
                        </div>
                        <div>
                          <p className="text-white font-bold">Uploading Story</p>
                          <p className="text-white/40 text-xs">Stay on this screen</p>
                        </div>
                      </>
                    )}

                    {status === 'success' && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex flex-col items-center gap-4"
                      >
                        <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/30">
                          <Check size={40} className="text-white" strokeWidth={4} />
                        </div>
                        <div>
                          <p className="text-white font-bold">Posted!</p>
                          <p className="text-white/40 text-xs">Redirecting to home...</p>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={handleUpload}
                disabled={uploading}
                className={cn(
                  "w-full h-14 rounded-2xl font-black uppercase tracking-widest text-sm transition-all",
                  uploading ? "bg-white/10 text-white/20 cursor-not-allowed" : "bg-[#0095F6] text-white shadow-lg shadow-[#0095F6]/20 active:scale-[0.98]"
                )}
              >
                {uploading ? "Posting..." : "Share to Story"}
              </button>
              <button 
                onClick={clearSelection}
                disabled={uploading}
                className="w-full h-14 rounded-2xl font-bold text-white/40 hover:text-white transition-colors"
              >
                Discard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
