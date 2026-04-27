import React, { useEffect, useState } from "react";
import { getContract } from "../utils/contracts";
import CampaignCard from "../components/CampaignCard";
import { ethers } from "ethers";

const Home = () => {
  const [campaigns, setCampaigns] = useState([]);

  const loadCampaigns = async () => {
    const contract = await getContract();
    const data = await contract.getCampaigns();
    setCampaigns(data);
  };

  const donate = async (id) => {
    const contract = await getContract();

    const tx = await contract.donate(id, {
      value: ethers.parseEther("0.01")
    });

    await tx.wait();
    alert("Donation successful");
  };

  useEffect(() => {
    loadCampaigns();
  }, []);

  return (
    <div>
      <h2>Campaigns</h2>

      {campaigns.map((c, index) => (
        <CampaignCard
          key={index}
          campaign={{ ...c, id: index }}
          donate={donate}
        />
      ))}
    </div>
  );
};

export default Home;