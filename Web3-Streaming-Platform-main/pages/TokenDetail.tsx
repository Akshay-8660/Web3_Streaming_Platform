import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MOCK_TOKENS } from "../lib/mockData";
import { sendEth } from "../lib/blockchain";
import { Activity, ShieldCheck } from "lucide-react";

const TokenDetail = () => {
  const { id } = useParams();
  const localTokens = JSON.parse(localStorage.getItem("userTokens") || "[]");

  const token =
    MOCK_TOKENS.find((t) => t.id === id) ||
    localTokens.find((t: any) => t.id === id);

  const [buyAmount, setBuyAmount] = useState(1);
  const [isBuying, setIsBuying] = useState(false);

  if (!token) return <p className="text-center mt-20">Token not found.</p>;

  const totalCost = (buyAmount * parseFloat(token.price)).toFixed(5);

  const handleBuy = async () => {
    setIsBuying(true);
    try {
      const tx = await sendEth(token.creatorWallet, totalCost);
      alert(`Purchased ${buyAmount} ${token.symbol}! TX: ${tx}`);
    } catch (err) {
      console.error(err);
    }
    setIsBuying(false);
  };

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

      {/* LEFT: Token Info */}
      <div className="md:col-span-2 space-y-8">
        <div className="bg-brand-panel p-8 rounded-2xl border border-gray-800">
          <div className="flex flex-col sm:flex-row gap-6">
            <img
              src={token.imageUrl}
              className="w-32 h-32 rounded-full border-4 border-brand-orange/20"
            />

            <div>
              <h1 className="text-4xl font-bold">{token.name}</h1>
              <div className="flex gap-2 mt-2">
                <span className="bg-brand-orange/20 text-brand-orange px-3 py-1 rounded-lg font-bold font-mono">
                  ${token.symbol}
                </span>
                <span className="bg-gray-800 px-3 py-1 rounded-lg text-gray-400 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> Verified
                </span>
              </div>

              <p className="mt-4 text-gray-300">
                {token.description}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-brand-panel p-6 rounded-xl border border-gray-800 text-center">
            <p className="text-gray-500">Total Supply</p>
            <p className="text-2xl font-mono">{token.totalSupply}</p>
          </div>

          <div className="bg-brand-panel p-6 rounded-xl border border-gray-800 text-center">
            <p className="text-gray-500">Holders</p>
            <p className="text-2xl font-mono">1,240</p>
          </div>

          <div className="bg-brand-panel p-6 rounded-xl border border-gray-800 text-center">
            <p className="text-gray-500">Market Cap</p>
            <p className="text-2xl font-mono">
              {(token.totalSupply * parseFloat(token.price)).toFixed(2)} ETH
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT: Buy Box */}
      <div className="md:col-span-1">
        <div className="bg-brand-panel p-6 rounded-2xl border">
          <h2 className="text-2xl font-bold mb-6">Swap Token</h2>

          <div className="space-y-4">
            <div className="bg-black p-4 border border-gray-700 rounded-xl">
              <label className="text-xs text-gray-400">You Pay</label>
              <p className="text-2xl font-mono text-white">{totalCost} ETH</p>
            </div>

            <div className="bg-black p-4 border border-gray-700 rounded-xl">
              <label className="text-xs text-gray-400">You Receive</label>
              <div className="flex justify-between">
                <input
                  type="number"
                  value={buyAmount}
                  min={1}
                  onChange={(e) => setBuyAmount(Number(e.target.value))}
                  className="bg-transparent text-2xl font-mono text-white"
                />
                <span className="font-bold text-brand-orange">
                  {token.symbol}
                </span>
              </div>
            </div>

            <button
              onClick={handleBuy}
              disabled={isBuying}
              className="w-full py-4 bg-brand-orange text-white rounded-lg font-bold"
            >
              {isBuying ? "Processing..." : "Swap Now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenDetail;
