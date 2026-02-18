import { useEffect, useState } from "react";
import { ethers } from "ethers";

export const useWallet = () => {
  const [wallet, setWallet] = useState<string | null>(null);

  // Detect wallet on page load
  const detectWallet = async () => {
    //@ts-ignore
    if (!window.ethereum) return;

    //@ts-ignore
    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_accounts", []);

    if (accounts.length > 0) {
      setWallet(accounts[0]);
      localStorage.setItem("sc_wallet", accounts[0]);
    }
  };

  const connect = async () => {
    //@ts-ignore
    if (!window.ethereum) {
      alert("MetaMask not installed!");
      return null;
    }

    //@ts-ignore
    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    const addr = accounts[0];

    setWallet(addr);
    localStorage.setItem("sc_wallet", addr);
    return addr;
  };

  const disconnect = () => {
    setWallet(null);
    localStorage.removeItem("sc_wallet");
  };

  useEffect(() => {
    detectWallet();

    // Watch account changes
    //@ts-ignore
    if (window.ethereum) {
      //@ts-ignore
      window.ethereum.on("accountsChanged", (accounts) => {
        if (accounts.length === 0) {
          setWallet(null);
          localStorage.removeItem("sc_wallet");
        } else {
          setWallet(accounts[0]);
          localStorage.setItem("sc_wallet", accounts[0]);
        }
      });
    }
  }, []);

  return {
    wallet,
    connect,
    disconnect,
    isConnected: wallet !== null,
  };
};
