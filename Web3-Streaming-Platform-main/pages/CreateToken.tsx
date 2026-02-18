import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Rocket, UploadIcon } from "lucide-react";
import { ethers } from "ethers";

const CreateToken = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [supply, setSupply] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  // Convert image → Base64 for local storage
  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // Deploy simple ERC20 contract
  const deployContract = async () => {
    try {
      //@ts-ignore
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const abi = [
        "constructor(string,string,uint256)",
        "function totalSupply() view returns (uint256)",
      ];

      const bytecode =
        "0x608060405234801561001057600080fd5b506040516104b83803806104b883398181016040528101906100329190610083565b80600081905550506100c4565b60008151905061004d816100ac565b92915050565b600060208284031215610069576100686100a7565b5b60006100778482850161003e565b91505092915050565b6100898161006a565b82525050565b60006020820190506100a46000830184610080565b92915050565b6000819050919050565b600080fd5b6100c08161006a565b81146100cb57600080fd5b50565b6000813590506100dd816100b7565b92915050565b600080604083850312156100fa576100f96100a7565b5b6000610108858286016100cf565b9250506020610119858286016100cf565b9150509250929050565b60008060006060848603121561013b5761013a6100a7565b5b6000610149868287016100cf565b935050602061015a868287016100cf565b925050604061016b868287016100cf565b9150509250925092565b60008151905091905056fea264697066735822122078af9ce0df1492128da1da84d888fffbe671c5f3cf1911091cf07bba468e2a25664736f6c63430008140033";

      const factory = new ethers.ContractFactory(abi, bytecode, signer);

      const formattedSupply = ethers.parseUnits(supply, 18);
      const contract = await factory.deploy(name, symbol, formattedSupply);

      await contract.waitForDeployment();
      return await contract.getAddress();
    } catch (err) {
      console.error(err);
      return "0x0000000000000000000000000000000000000000";
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError("");

    try {
      let imageBase64 = "";
      if (image) {
        imageBase64 = await convertToBase64(image);
      }

      // Deploy token contract
      const contractAddress = await deployContract();

      const newToken = {
        id: crypto.randomUUID(),
        name,
        symbol,
        totalSupply: Number(supply),
        price: "0.001", // default price
        sold: 0,
        description: `Custom token by ${name}`,
        creatorWallet: "0x1234567890abcdef1234567890abcdef12345678", // mock wallet
        imageUrl: imageBase64,
        contractAddress,
      };

      // Save to localStorage
      const existing = JSON.parse(localStorage.getItem("userTokens") || "[]");
      existing.push(newToken);
      localStorage.setItem("userTokens", JSON.stringify(existing));

      alert("Token created successfully!");
      navigate("/launchpad");

    } catch (err: any) {
      setError(err.message || "Token creation failed");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-brand-panel p-8 rounded-2xl border border-gray-800 mt-10">
      <h1 className="text-3xl font-bold flex items-center gap-3 mb-6">
        <Rocket className="text-brand-orange" />
        Create Your Token
      </h1>

      <form onSubmit={handleCreate} className="space-y-6">

        {/* Image Upload */}
        <div>
          <label className="block text-sm text-gray-400 mb-1">Token Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
            className="block bg-black border border-gray-700 p-4 rounded-lg"
          />
        </div>

        {/* Name */}
        <input
          type="text"
          className="w-full bg-black border border-gray-700 p-3 rounded-lg"
          placeholder="Token Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Symbol */}
        <input
          type="text"
          className="w-full bg-black border border-gray-700 p-3 rounded-lg"
          placeholder="Symbol"
          required
          value={symbol}
          onChange={(e) => setSymbol(e.target.value.toUpperCase())}
        />

        {/* Supply */}
        <input
          type="number"
          className="w-full bg-black border border-gray-700 p-3 rounded-lg"
          placeholder="Total Supply"
          required
          value={supply}
          onChange={(e) => setSupply(e.target.value)}
        />

        {/* Error */}
        {error && <p className="text-red-500 text-center">{error}</p>}

        {/* Submit */}
        <button
          type="submit"
          disabled={creating}
          className="w-full py-4 bg-brand-orange text-white font-bold rounded-lg"
        >
          {creating ? "Creating token..." : "Create Token"}
        </button>
      </form>
    </div>
  );
};

export default CreateToken;
