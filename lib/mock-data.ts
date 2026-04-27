import { Post, Story, Reel } from './store';

export const MOCK_STORIES: Story[] = [
  {
    id: 's1',
    userId: 'u1',
    username: 'vitalik',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vitalik',
    mediaUrl: 'https://picsum.photos/seed/s1/1080/1920',
    type: 'image',
    createdAt: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
  },
  {
    id: 's2',
    userId: 'u2',
    username: 'satoshi',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=satoshi',
    mediaUrl: 'https://picsum.photos/seed/s2/1080/1920',
    type: 'image',
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
  },
  {
    id: 's3',
    userId: 'u3',
    username: 'elon',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=elon',
    mediaUrl: 'https://picsum.photos/seed/s3/1080/1920',
    type: 'image',
    createdAt: Date.now() - 1000 * 60 * 60 * 10,
  },
  {
    id: 's4',
    userId: 'u4',
    username: 'cz_binance',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cz',
    mediaUrl: 'https://picsum.photos/seed/s4/1080/1920',
    type: 'image',
    createdAt: Date.now() - 1000 * 60 * 60 * 14,
  },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    username: 'vitalik',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vitalik',
    type: 'image',
    mediaUrl: 'https://picsum.photos/seed/p1/1080/1080',
    caption: 'Ethereum 2.0 is just the beginning. The future of decentralized coordination is bright. #ETH #Web3',
    likes: 42000,
    commentsCount: 1337,
    hasPremium: true,
    timeAgo: '2h',
  },
  {
    id: 'p2',
    username: 'satoshi',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=satoshi',
    type: 'image',
    mediaUrl: 'https://picsum.photos/seed/p2/1080/1080',
    caption: 'Bitcoin: A Peer-to-Peer Electronic Cash System. Happy Genesis Day! ₿',
    likes: 21000000,
    commentsCount: 888,
    hasPremium: false,
    timeAgo: '5h',
  },
];

export const MOCK_CONVERSATIONS = [
  {
    id: 'c1',
    user: {
      name: 'Vitalik Buterin',
      username: 'vitalik',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vitalik',
    },
    lastMessage: 'The merge is going well!',
    time: '2m',
    unread: true,
  },
  {
    id: 'c2',
    user: {
      name: 'CZ Binance',
      username: 'cz_binance',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cz',
    },
    lastMessage: 'Funds are safely stored.',
    time: '45m',
    unread: false,
  },
  {
    id: 'c3',
    user: {
      name: 'Elon Musk',
      username: 'elon',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=elon',
    },
    lastMessage: 'Let’s talk about X payments integration.',
    time: '2h',
    unread: true,
  },
  {
    id: 'c4',
    user: {
      name: 'Satoshi Nakamoto',
      username: 'satoshi',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=satoshi',
    },
    lastMessage: 'I am not Dorian Nakamoto.',
    time: '1d',
    unread: false,
  },
  {
    id: 'c5',
    user: {
      name: 'Gavin Wood',
      username: 'gavin_wood',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=gavin',
    },
    lastMessage: 'Polkadot roadmap updated.',
    time: '3d',
    unread: false,
  },
];

export const MOCK_REELS: Reel[] = [
  {
    id: 'r1',
    username: 'vitalik',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vitalik',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    caption: 'Big Buck Bunny is an old but gold animation. Testing the reels feed! #Web3 #Social',
    likes: 12400,
    commentsCount: 450,
    musicName: 'Original Audio - Vitalik Buterin',
  },
  {
    id: 'r2',
    username: 'elon',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=elon',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    caption: 'Dream big. The Martian colony awaits. 🚀🔴',
    likes: 850000,
    commentsCount: 12000,
    musicName: 'Starman - David Bowie',
  },
  {
    id: 'r3',
    username: 'cz_binance',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cz',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    caption: 'Keep building. SAFU. #Binance #Crypto',
    likes: 45000,
    commentsCount: 3200,
    musicName: 'Bull Market Vibes - CZ',
  }
];
