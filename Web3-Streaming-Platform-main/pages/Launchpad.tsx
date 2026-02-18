import React from "react";
import { Link } from "react-router-dom";
import { MOCK_TOKENS } from "../lib/mockData";
import { Rocket } from "lucide-react";

const Launchpad = () => {
  const localTokens = JSON.parse(localStorage.getItem("userTokens") || "[]");
  const allTokens = [...MOCK_TOKENS, ...localTokens];

  return (
    <div className="max-w-7xl mx-auto">

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Rocket className="text-brand-orange" />
            Token Launchpad
          </h1>
          <p className="text-brand-gray mt-2">
            Support creators by buying their tokens.
          </p>
        </div>

        <Link
          to="/launchpad/create"
          className="px-6 py-3 bg-white text-black rounded-lg font-bold"
        >
          Create Token
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allTokens.map((token) => {
          const progress = (token.sold / token.totalSupply) * 100;

          return (
            <Link
              key={token.id}
              to={`/launchpad/${token.id}`}
              className="bg-brand-panel border border-gray-800 rounded-xl p-6 hover:border-brand-orange transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={token.imageUrl}
                  className="w-16 h-16 rounded-full border border-gray-700"
                />
                <div>
                  <h3 className="text-xl font-bold">{token.name}</h3>
                  <span className="text-brand-orange bg-gray-800 px-2 py-1 rounded text-xs font-mono">
                    ${token.symbol}
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                {token.description}
              </p>

              <div>
                <p className="text-sm mb-1">Progress: {progress.toFixed(1)}%</p>
                <div className="h-2 bg-gray-800 rounded-full">
                  <div
                    style={{ width: `${progress}%` }}
                    className="h-full bg-brand-orange rounded-full"
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Launchpad;
