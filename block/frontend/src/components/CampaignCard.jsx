import React, { useState } from "react";

const CampaignCard = ({ campaign, donate, claim, refund, account }) => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const isOwner =
    account?.toLowerCase() === campaign.creator?.toLowerCase();

  const now = new Date().getTime();
  const deadline = new Date(campaign.deadline).getTime();

  const isExpired = now > deadline;

  const isSuccessful =
    Number(campaign.amountCollected) >= Number(campaign.target);

  const progress =
    (Number(campaign.amountCollected) / Number(campaign.target)) * 100;

  // ✅ DONATE
  const handleDonate = async () => {
    if (!amount || Number(amount) <= 0) {
      alert("Enter valid amount");
      return;
    }

    try {
      setLoading(true);
      await donate(campaign.id, amount);
      setAmount("");
    } catch (err) {
      alert("Transaction failed");
    } finally {
      setLoading(false);
    }
  };

  // ✅ CLAIM
  const handleClaim = async () => {
    try {
      setLoading(true);
      await claim(campaign.id);
    } catch {
      alert("Claim failed");
    } finally {
      setLoading(false);
    }
  };

  // ✅ REFUND
  const handleRefund = async () => {
    try {
      setLoading(true);
      await refund(campaign.id);
    } catch {
      alert("Refund failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "20px",
        margin: "15px 0",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        background: "#fff"
      }}
    >
      {/* TITLE */}
      <h2 style={{ marginBottom: "5px" }}>{campaign.title}</h2>
      <p style={{ color: "#666", fontSize: "14px" }}>
        by {campaign.creator}
      </p>

      {/* DESCRIPTION */}
      <p style={{ marginTop: "10px" }}>{campaign.description}</p>

      {/* PROGRESS */}
      <div style={{ marginTop: "15px" }}>
        <div
          style={{
            width: "100%",
            background: "#eee",
            height: "12px",
            borderRadius: "10px"
          }}
        >
          <div
            style={{
              width: `${Math.min(progress, 100)}%`,
              background: isSuccessful ? "#4caf50" : "#2196f3",
              height: "12px",
              borderRadius: "10px"
            }}
          />
        </div>

        <p style={{ marginTop: "5px", fontSize: "14px" }}>
          {campaign.amountCollected} / {campaign.target} ETH
        </p>
      </div>

      {/* STATUS */}
      <p style={{ marginTop: "10px" }}>
        <b>Status:</b>{" "}
        {!isExpired
          ? "🟢 Active"
          : campaign.completed
          ? "🎉 Completed"
          : campaign.refunded
          ? "💸 Refunded"
          : isSuccessful
          ? "🟢 Successful"
          : "🔴 Failed"}
      </p>

      <p style={{ fontSize: "14px" }}>
        <b>Deadline:</b> {campaign.deadline}
      </p>

      {/* DONATE */}
      {!isExpired && (
        <div style={{ marginTop: "15px" }}>
          <input
            type="number"
            step="0.01"
            placeholder="ETH amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={loading}
            style={{
              padding: "8px",
              marginRight: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc"
            }}
          />

          <button onClick={handleDonate} disabled={loading}>
            {loading ? "Processing..." : "Donate"}
          </button>
        </div>
      )}

      {/* CLAIM */}
      {isExpired && isSuccessful && isOwner && !campaign.completed && (
        <button
          onClick={handleClaim}
          disabled={loading}
          style={{ marginTop: "10px" }}
        >
          {loading ? "Processing..." : "Claim Funds"}
        </button>
      )}
      {campaign.completed && (
  <p><b>Earned:</b> {campaign.amountCollected} ETH 💰</p>
)}

      {/* REFUND */}
      {isExpired && !isSuccessful && !campaign.refunded && (
        <button
          onClick={handleRefund}
          disabled={loading}
          style={{ marginTop: "10px" }}
        >
          {loading ? "Processing..." : "Refund Donors"}
        </button>
      )}
    </div>
  );
};

export default CampaignCard;