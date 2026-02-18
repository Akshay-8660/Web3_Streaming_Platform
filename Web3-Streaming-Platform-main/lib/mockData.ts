import { Video, Token, Superchat, Comment } from '../types';

export const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    title: 'Building StreamChain: Next.js & Web3',
    description: 'A deep dive into building a decentralized video platform using React, Tailwind and Ethereum.',
    thumbnailUrl: 'https://picsum.photos/seed/stream1/640/360',
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    creatorId: 'user1',
    creatorName: 'CryptoDev',
    creatorWallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    views: 12500,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Sepolia Testnet: Everything You Need to Know',
    description: 'How to get ETH, how to deploy contracts, and common pitfalls.',
    thumbnailUrl: 'https://picsum.photos/seed/stream2/640/360',
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    creatorId: 'user2',
    creatorName: 'BlockMaster',
    creatorWallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    views: 8400,
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'React 19 vs Next.js 14',
    description: 'Comparing the new features of React 19 with the App Router.',
    thumbnailUrl: 'https://picsum.photos/seed/stream3/640/360',
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    creatorId: 'user1',
    creatorName: 'CryptoDev',
    creatorWallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    views: 45000,
    createdAt: new Date().toISOString()
  },
   {
    id: '4',
    title: 'My Daily Trading Routine',
    description: 'Watch me analyze the charts and make trades live.',
    thumbnailUrl: 'https://picsum.photos/seed/stream4/640/360',
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    creatorId: 'user3',
    creatorName: 'AlphaTrader',
    creatorWallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    views: 10200,
    createdAt: new Date().toISOString()
  }
];

export const MOCK_TOKENS: Token[] = [
  {
    id: 't1',
    name: 'StreamCoin',
    symbol: 'STRM',
    description: 'The native governance token of StreamChain.',
    totalSupply: 1000000,
    price: '0.001',
    sold: 45000,
    creatorWallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    imageUrl: 'https://picsum.photos/seed/token1/200/200'
  },
  {
    id: 't2',
    name: 'CreatorDAO',
    symbol: 'CDAO',
    description: 'Support independent creators with CDAO.',
    totalSupply: 500000,
    price: '0.005',
    sold: 12000,
    creatorWallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    imageUrl: 'https://picsum.photos/seed/token2/200/200'
  },
  {
    id: 't3',
    name: 'MemeFlix',
    symbol: 'MEME',
    description: 'The funniest token on the chain.',
    totalSupply: 100000000,
    price: '0.00001',
    sold: 8500000,
    creatorWallet: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    imageUrl: 'https://picsum.photos/seed/token3/200/200'
  }
];

export const MOCK_SUPERCHATS: Superchat[] = [
  { id: 's1', videoId: '1', sender: '0x123...abc', amount: '0.01', message: 'Great content!', timestamp: new Date().toISOString() },
  { id: 's2', videoId: '1', sender: '0x456...def', amount: '0.05', message: 'Keep it up!', timestamp: new Date().toISOString() },
];

export const MOCK_COMMENTS: Comment[] = [
  { id: 'c1', videoId: '1', user: 'Alice', text: 'This was super helpful, thanks!', createdAt: new Date().toISOString() },
  { id: 'c2', videoId: '1', user: 'Bob', text: 'Wen token launch?', createdAt: new Date().toISOString() },
];