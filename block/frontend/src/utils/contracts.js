import { ethers } from "ethers";

const contractAddress = "YOUR_CONTRACT_ADDRESS";

const abi = [
  "function createCampaign(uint goal,uint duration)",
  "function donate(uint campaignId) payable",
  "function getCampaigns() view returns (tuple(address creator,uint goal,uint deadline,uint amountRaised)[])"
];

export const getContract = async () => {
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  return new ethers.Contract(contractAddress, abi, signer);
};