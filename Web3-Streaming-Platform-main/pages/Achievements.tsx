import React, { useEffect, useState } from "react";
import { getUserBadgeCount, mintBadge } from "../lib/badgeService";
import { useWallet } from "../hooks/useWallet";

type BadgeMeta = {
  name: string;
  description: string;
  image: string;
};

export default function Achievements() {
  const { wallet } = useWallet();
  const [badgeCount, setBadgeCount] = useState<number>(0);
  const [meta, setMeta] = useState<Record<number, BadgeMeta>>({});

  // Load metadata for each badge
  const loadMeta = async (count: number) => {
    const m: Record<number, BadgeMeta> = {};

    for (let i = 1; i <= count; i++) {
      try {
        const res = await fetch(`/badges/${i}.json`);
        m[i] = await res.json();
      } catch {
        // fallback if no json
        m[i] = {
          name: `Badge #${i}`,
          description: "Unlocked achievement",
          image: `/badges/${i}.png`,
        };
      }
    }

    setMeta(m);
  };

  // Load count from blockchain
  const loadBadges = async () => {
    if (!wallet) return;

    const count = await getUserBadgeCount(wallet);
    setBadgeCount(count);
    await loadMeta(count);
  };

  // Mint test badge (for demo)
  const mintTestBadge = async () => {
    if (!wallet) {
      alert("Connect wallet!");
      return;
    }

    try {
      await mintBadge(wallet);
      alert("🎉 Badge Minted!");
      loadBadges();
    } catch (err: any) {
      alert("Mint failed: " + err.message);
      console.error(err);
    }
  };

  useEffect(() => {
    loadBadges();
  }, [wallet]);

  if (!wallet)
    return <p className="text-center mt-10">Connect wallet to view badges.</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Your Achievements</h1>

      <button
        onClick={mintTestBadge}
        className="px-4 py-2 bg-brand-orange rounded-lg"
      >
        Mint Test Badge
      </button>

      {badgeCount === 0 && <p className="mt-6 text-gray-400">No badges yet.</p>}

      <div className="grid grid-cols-2 gap-4 mt-6">
        {Array.from({ length: badgeCount }).map((_, i) => {
          const id = i + 1;
          return (
            <div key={id} className="p-4 bg-gray-800 rounded-lg">
              <img
                src={meta[id]?.image || `/badges/${id}.png`}
                className="w-full rounded-lg"
              />
              <p className="text-xl font-bold mt-2">
                {meta[id]?.name || `Badge #${id}`}
              </p>
              <p className="text-sm text-gray-400">
                {meta[id]?.description || "Achievement unlocked"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
