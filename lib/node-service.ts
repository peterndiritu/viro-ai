import { createLibp2p } from 'libp2p';
import { webSockets } from '@libp2p/websockets';
import { noise } from '@libp2p/noise';
import { mplex } from '@libp2p/mplex';
import { openDB } from 'idb';

let node: any = null;
const CACHE_NAME = 'viro-node-cache';
const MAX_CACHE_SIZE = 250 * 1024 * 1024; // 250MB

export const initNode = async () => {
  if (node) return node;

  try {
    node = await createLibp2p({
      transports: [webSockets()],
      connectionEncryption: [noise()],
      streamMuxers: [mplex()],
    });

    await node.start();
    console.log('Libp2p Node started:', node.peerId.toString());
    
    // Initialize IndexedDB for storage
    await openDB(CACHE_NAME, 1, {
      upgrade(db) {
        db.createObjectStore('cache');
      },
    });

    return node;
  } catch (error) {
    console.error('Failed to start node:', error);
    return null;
  }
};

export const stopNode = async () => {
  if (node) {
    await node.stop();
    node = null;
    console.log('Libp2p Node stopped');
  }
};

export const cacheData = async (key: string, data: any) => {
  const db = await openDB(CACHE_NAME, 1);
  const tx = db.transaction('cache', 'readwrite');
  const store = tx.objectStore('cache');
  
  // Check size (rough estimation)
  const currentSize = (await db.getAll('cache')).reduce((acc, curr) => acc + (curr.byteLength || 0), 0);
  if (currentSize + (data.byteLength || 0) > MAX_CACHE_SIZE) {
    console.warn('Cache limit reached, deleting oldest entry');
    const keys = await db.getAllKeys('cache');
    if (keys.length > 0) await store.delete(keys[0]);
  }

  await store.put(data, key);
  await tx.done;
};

export const getCachedData = async (key: string) => {
  const db = await openDB(CACHE_NAME, 1);
  return db.get('cache', key);
};
