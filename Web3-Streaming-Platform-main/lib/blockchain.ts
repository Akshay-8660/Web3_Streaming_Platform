import { ethers } from "ethers";
import { mintBadge } from "./badgeService";   // ⭐ import badge mint

// ⭐ Sepolia Chain ID
const SEPOLIA_CHAIN_ID = "0xaa36a7";

// ⭐ Connect Wallet
export const connectWallet = async (): Promise<string | null> => {
  if (!window.ethereum) {
    alert("MetaMask is not installed!");
    return null;
  }

  try {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    return accounts[0];
  } catch (error) {
    console.error("User rejected wallet connect", error);
    return null;
  }
};

// ⭐ Ensure network is Sepolia
export const checkNetwork = async (): Promise<boolean> => {
  if (!window.ethereum) return false;

  const chainId = await window.ethereum.request({ method: "eth_chainId" });

  if (chainId !== SEPOLIA_CHAIN_ID) {
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: SEPOLIA_CHAIN_ID }],
      });
      return true;
    } catch {
      alert("Please switch to Sepolia Testnet manually.");
      return false;
    }
  }

  return true;
};

// ⭐ ETH PAYMENT + MINT BADGE
export const sendEth = async (
  to: string,
  amount: string
): Promise<string | null> => {
  if (!window.ethereum) return null;

  try {
    const isCorrectNetwork = await checkNetwork();
    if (!isCorrectNetwork) return null;

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();

    // 1️⃣ Send ETH (superchat or token buy)
    const tx = await signer.sendTransaction({
      to,
      value: ethers.parseEther(amount),
    });

    // 2️⃣ Mint NFT badge to buyer (TEST BADGE SYSTEM)
    const buyer = await signer.getAddress();
    try {
      await mintBadge(buyer);
      console.log("🎉 NFT Badge Minted to:", buyer);
    } catch (err) {
      console.error("Mint failed but ETH succeeded", err);
    }

    return tx.hash;
  } catch (error: any) {
    console.error("Transaction failed", error);
    alert(`Transaction Failed: ${error.message}`);
    return null;
  }
};

// ⭐ Typescript support
declare global {
  interface Window {
    ethereum: any;
  }
}
