/**
 * deploy.js
 * Full deployment script for DonationPlatform.sol
 * Works with Solidity ^0.8.20 and Hardhat
 */

const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  // 1. Get deployer account
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  // 2. Get contract factory
  const DonationPlatform = await hre.ethers.getContractFactory("DonationPlatform");

  // 3. Deploy contract
  const donation = await DonationPlatform.deploy();
  await donation.deployed();

  console.log("DonationPlatform deployed to:", donation.address);

  // 4. Save contract ABI and address for frontend
  const contractsDir = path.join(__dirname, "..", "frontend", "src", "contracts");
  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir, { recursive: true });
  }

  // Save address
  fs.writeFileSync(
    path.join(contractsDir, "contractAddress.json"),
    JSON.stringify({ address: donation.address }, null, 2)
  );

  // Save ABI
  const artifact = await hre.artifacts.readArtifact("DonationPlatform");
  fs.writeFileSync(
    path.join(contractsDir, "contractABI.json"),
    JSON.stringify(artifact, null, 2)
  );

  console.log("ABI and address saved to frontend/src/contracts/");
}

// Run main and catch errors
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });