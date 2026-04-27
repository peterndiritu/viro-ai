import { create } from 'zustand';

export interface User {
  id: string;
  username: string;
  avatar: string;
  isMe?: boolean;
}

export interface Story {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  mediaUrl: string;
  type: 'image' | 'video';
  createdAt: number;
  viewed?: boolean;
}

export interface Post {
  id: string;
  username: string;
  avatar: string;
  type: 'image' | 'video';
  mediaUrl: string;
  caption: string;
  likes: number;
  commentsCount: number;
  hasPremium: boolean;
  timeAgo: string;
  isLiked?: boolean;
  isSaved?: boolean;
}

export interface Reel {
  id: string;
  username: string;
  avatar: string;
  videoUrl: string;
  caption: string;
  likes: number;
  commentsCount: number;
  musicName: string;
  isLiked?: boolean;
}

interface ViroState {
  user: User;
  posts: Post[];
  stories: Story[];
  reels: Reel[];
  addStory: (story: Story) => void;
  toggleLike: (postId: string) => void;
  toggleReelLike: (reelId: string) => void;
  setUser: (user: User) => void;
  setPosts: (posts: Post[]) => void;
  setStories: (stories: Story[]) => void;
  setReels: (reels: Reel[]) => void;
}

export const useViroStore = create<ViroState>((set) => ({
  user: {
    id: 'me',
    username: 'cryptoking',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cryptoking',
    isMe: true,
  },
  posts: [],
  stories: [],
  reels: [],
  addStory: (story) => set((state) => ({ stories: [story, ...state.stories] })),
  toggleLike: (postId) => set((state) => ({
    posts: state.posts.map(p => p.id === postId ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 } : p)
  })),
  toggleReelLike: (reelId) => set((state) => ({
    reels: state.reels.map(r => r.id === reelId ? { ...r, isLiked: !r.isLiked, likes: r.isLiked ? r.likes - 1 : r.likes + 1 } : r)
  })),
  setUser: (user) => set({ user }),
  setPosts: (posts) => set({ posts }),
  setStories: (stories) => set({ stories }),
  setReels: (reels) => set({ reels }),
}));
