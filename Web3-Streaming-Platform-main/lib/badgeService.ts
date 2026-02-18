import { ethers } from "ethers";
import BadgeNFT from "./BadgeNFT.json";

const CONTRACT_ADDRESS = "0x16cF6789eD70FC7ad1b5bEae630feDf29c6E436b";

// ⭐ Always get signer from MetaMask
export const getContract = async () => {
  if (!window.ethereum) throw new Error("MetaMask not installed");

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  return new ethers.Contract(CONTRACT_ADDRESS, BadgeNFT.abi, signer);
};

/**
 * ⭐ MINT BADGE TO USER
 * BUT your current solidity has only:
 *      mint(wallet)
 * so badgeId is ignored (not used on chain)
 */
export const mintBadge = async (wallet: string, badgeId?: number) => {
  const contract = await getContract();

  // only wallet arg is supported on your contract
  const tx = await contract.mint(wallet);
  await tx.wait();

  return tx.hash;
};

/**
 * ⭐ READ BADGE COUNT FOR WALLET
 */
export const getUserBadgeCount = async (wallet: string): Promise<number> => {
  const contract = await getContract();
  const balance = await contract.balanceOf(wallet);
  return Number(balance);
};

/**
 * ⭐ RETURN BADGES AS SIMPLE ARRAY [1..count]
 * so UI can show them
 */
export const getUserBadges = async (wallet: string): Promise<number[]> => {
  const count = await getUserBadgeCount(wallet);
  if (count === 0) return [];
  return Array.from({ length: count }, (_, i) => i + 1);
};
