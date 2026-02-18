import { ethers } from "hardhat";

async function main() {
  console.log("Deploying BadgeNFT...");

  // Get contract factory
  const BadgeNFT = await ethers.getContractFactory("BadgeNFT");

  // Deploy (Ethers v6 uses .waitForDeployment())
  const contract = await BadgeNFT.deploy();
  await contract.waitForDeployment();

  // Get deployed contract address
  const address = await contract.getAddress();

  console.log("🎉 BadgeNFT deployed successfully!");
  console.log("📌 Contract Address:", address);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
