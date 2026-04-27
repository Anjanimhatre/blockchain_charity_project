import React, { useEffect, useState } from "react";

function CampaignList({ contract, account }) {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    const data = await contract.methods.getCampaigns().call();
    setCampaigns(data);
  };

  const donate = async (id) => {
    const amount = prompt("Enter ETH to donate:");

    await contract.methods.donateToCampaign(id).send({
      from: account,
      value: window.web3.utils.toWei(amount, "ether"),
    });

    alert("Donation Successful");
    loadCampaigns();
  };

  const claimFunds = async (id) => {
    await contract.methods.claimFunds(id).send({ from: account });
    alert("Funds Claimed");
  };

  const refund = async (id) => {
  try {
    // 🔍 Balance before
    const before = await window.web3.eth.getBalance(account);

    await contract.methods.refund(id).send({ from: account });

    // 🔍 Balance after
    const after = await window.web3.eth.getBalance(account);

    const beforeETH = window.web3.utils.fromWei(before, "ether");
    const afterETH = window.web3.utils.fromWei(after, "ether");

    alert(`✅ Refund successful!
Before: ${beforeETH} ETH
After: ${afterETH} ETH`);

    console.log("Refund Success:", { beforeETH, afterETH });

    // 🔄 Refresh campaigns
    loadCampaigns();

  } catch (err) {
    console.error(err);
    alert("Refund failed");
  }
};

  return (
    <div>
      <h2>All Campaigns</h2>

      {campaigns.map((c, index) => (
        <div key={index} style={{ border: "1px solid black", margin: 10 }}>
          <h3>{c.title}</h3>
          <p>{c.description}</p>

          <p>Target: {window.web3.utils.fromWei(c.target, "ether")} ETH</p>
          <p>Collected: {window.web3.utils.fromWei(c.amountCollected, "ether")} ETH</p>

          <button onClick={() => donate(index + 1)}>Donate</button>
          <button onClick={() => claimFunds(index + 1)}>Claim</button>
          <button onClick={() => refund(index + 1)}>Refund</button>
        </div>
      ))}
    </div>
  );
}

export default CampaignList;