'use client';

import { useEffect } from 'react';
import { useViroStore } from '@/lib/store';
import { MOCK_POSTS, MOCK_STORIES } from '@/lib/mock-data';
import HomeTab from '@/components/HomeTab';

export default function HomePage() {
  const { setPosts, setStories } = useViroStore();

  useEffect(() => {
    // Only set if posts are empty to avoid state reset on navigation
    if (useViroStore.getState().posts.length === 0) {
      setPosts(MOCK_POSTS);
      setStories(MOCK_STORIES);
    }
  }, [setPosts, setStories]);

  return <HomeTab />;
}
