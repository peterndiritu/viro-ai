import { createHelia } from 'helia';
import { unixfs } from '@helia/unixfs';
import WebTorrent from 'webtorrent';

let helia: any = null;
let fs: any = null;
let client: any = null;

export const initP2P = async () => {
  if (helia) return { helia, fs, client };

  try {
    // Helia IPFS
    helia = await createHelia();
    fs = unixfs(helia);

    // WebTorrent
    client = new WebTorrent();

    console.log('P2P Services initialized');
    return { helia, fs, client };
  } catch (error) {
    console.error('Failed to init P2P:', error);
    return null;
  }
};

export const uploadToIPFS = async (file: File | Blob) => {
  if (!fs) await initP2P();
  
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const cid = await fs.addBytes(bytes);
    return cid.toString();
  } catch (error) {
    console.error('IPFS upload failed:', error);
    throw error;
  }
};

export const getP2PClient = () => client;
export const getHeliaFS = () => fs;
