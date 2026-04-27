import { createHelia } from 'helia';
import { unixfs } from '@helia/unixfs';
import { type Helia } from '@helia/interface';
import { type UnixFS } from '@helia/unixfs';

let heliaInstance: Helia | null = null;
let fsInstance: UnixFS | null = null;

export async function getHelia() {
  if (heliaInstance) return { helia: heliaInstance, fs: fsInstance! };

  heliaInstance = await createHelia();
  fsInstance = unixfs(heliaInstance);

  return { helia: heliaInstance, fs: fsInstance };
}

export async function uploadToIPFS(data: Uint8Array | string) {
  const { fs } = await getHelia();
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  const cid = await fs.addBytes(bytes);
  return cid.toString();
}

export async function getFromIPFS(cid: string) {
  const { fs } = await getHelia();
  const chunks = [];
  for await (const chunk of fs.cat(cid)) {
    chunks.push(chunk);
  }
  return new Uint8Array(chunks.reduce((acc, curr) => [...acc, ...curr], [] as number[]));
}
