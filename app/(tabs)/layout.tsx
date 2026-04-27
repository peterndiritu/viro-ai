'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Play, MessageSquare, User, PlusSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

export default function TabsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const tabs = [
    { name: 'Home', path: '/home', icon: Home },
    { name: 'Reels', path: '/reels', icon: Play },
    { name: 'Create', path: '/create', icon: PlusSquare },
    { name: 'Chat', path: '/chat', icon: MessageSquare },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const isReels = pathname === '/reels';

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <div className="flex-1 overflow-auto no-scrollbar">
        {children}
      </div>

      <nav className={cn(
        "h-20 flex items-center justify-around px-2 pb-6 border-t transition-colors duration-300",
        isReels ? "bg-black/20 backdrop-blur-md border-transparent absolute bottom-0 left-0 right-0 z-50" : "bg-black/80 backdrop-blur-xl border-white/10"
      )}>
        {tabs.map((tab) => {
          const isActive = pathname === tab.path;
          const Icon = tab.icon;

          return (
            <Link 
              key={tab.path} 
              href={tab.path}
              className={cn(
                "relative flex flex-col items-center gap-1 transition-colors duration-300",
                isActive ? "text-white" : "text-white/40 hover:text-white/60"
              )}
            >
              <div className="relative">
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                {isActive && (
                  <motion.div 
                    layoutId="tab-active"
                    className="absolute -top-1 -right-1 w-2 h-2 bg-[#0095F6] rounded-full shadow-[0_0_8px_#0095F6]"
                  />
                )}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-tighter">
                {tab.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
