export interface User {
  id: string;
  email: string;
  phone?: string;
  walletAddress?: string;
  isVerified: boolean; // Authy MFA status
}

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  creatorId: string;
  creatorName: string;
  creatorWallet: string;
  views: number;
  createdAt: string;
}

export interface Comment {
  id: string;
  videoId: string;
  user: string;
  text: string;
  createdAt: string;
}

export interface Superchat {
  id: string;
  videoId: string;
  sender: string;
  amount: string; // in ETH
  message: string;
  timestamp: string;
}

export interface Token {
  id: string;
  name: string;
  symbol: string;
  description: string;
  totalSupply: number;
  price: string; // in ETH
  sold: number;
  creatorWallet: string;
  imageUrl: string;
}

export interface TokenTransaction {
  id: string;
  tokenId: string;
  buyer: string;
  amount: number;
  txHash: string;
  timestamp: string;
}
