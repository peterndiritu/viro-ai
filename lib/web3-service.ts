import { createPublicClient, createWalletClient, custom, http, parseAbi } from 'viem';
import { base } from 'viem/chains';

// Rewards ABIs
const REWARDS_ABI = parseAbi([
  'function claim() external',
  'function getClaimableAmount(address user) external view returns (uint256)',
  'event RewardsClaimed(address indexed user, uint256 amount)'
]);

// Placeholders for real contract addresses on Base
export const NODE_REWARDS_ADDRESS = '0x0000000000000000000000000000000000000000'; // Replace with real contract
export const CREATOR_REWARDS_ADDRESS = '0x0000000000000000000000000000000000000000'; // Replace with real contract

export const getWeb3Client = () => {
  if (typeof window === 'undefined' || !window.ethereum) return null;
  
  return createWalletClient({
    chain: base,
    transport: custom(window.ethereum)
  });
};

export const getPublicClient = () => {
  return createPublicClient({
    chain: base,
    transport: http()
  });
};

export const claimRewards = async (type: 'node' | 'creator') => {
  const walletClient = getWeb3Client();
  if (!walletClient) throw new Error('No wallet connected');

  const [address] = await walletClient.getAddresses();
  const contractAddress = type === 'node' ? NODE_REWARDS_ADDRESS : CREATOR_REWARDS_ADDRESS;

  if (contractAddress === '0x0000000000000000000000000000000000000000') {
    // For demo/dev if no address provided
    console.warn(`Attempted to claim ${type} rewards but no contract address set. Mocking success.`);
    return true;
  }

  const { request } = await getPublicClient().simulateContract({
    account: address,
    address: contractAddress,
    abi: REWARDS_ABI,
    functionName: 'claim',
  });

  const hash = await walletClient.writeContract(request);
  return hash;
};
