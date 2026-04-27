import { useEffect, useState } from "react";
import "./MyCampaign.css";

function MyCampaign({ contract, account }) {
  const [myCampaigns, setMyCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [claimingId, setClaimingId] = useState(null);

  useEffect(() => {
    if (contract && account) {
      loadCampaigns();
    }
  }, [contract, account]);

  const loadCampaigns = async () => {
    try {
      setLoading(true);
      const all = await contract.methods.getCampaigns().call();

      const filtered = all
        .map((c, i) => ({ ...c, id: i + 1 }))
        .filter((c) => c.creator.toLowerCase() === account.toLowerCase());

      setMyCampaigns(filtered);
    } catch (err) {
      console.error("Error loading campaigns:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClaim = async (id) => {
    try {
      setClaimingId(id);
      await contract.methods.claimFunds(id).send({ from: account });
      alert("✅ Funds claimed successfully!");
      loadCampaigns();
    } catch (err) {
      console.error("Claim failed:", err);
      alert("❌ Claim failed");
    } finally {
      setClaimingId(null);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return "N/A";
    return new Date(Number(timestamp) * 1000).toLocaleString();
  };

  if (!contract || !account) return <p>Loading Web3...</p>;

  return (
    <div className="my-container">
      <h2 className="my-title">🚀 My Campaigns</h2>

      {loading ? (
        <p className="loading">Loading campaigns...</p>
      ) : myCampaigns.length === 0 ? (
        <p className="empty">No campaigns found</p>
      ) : (
        myCampaigns.map((c) => {
          const isOwner = c.creator.toLowerCase() === account.toLowerCase();
          const isDeadlinePassed =
            Number(c.deadline) < Math.floor(Date.now() / 1000);

          const canClaim =
            isOwner &&
            c.targetReached &&
            !c.fundsClaimed &&
            isDeadlinePassed;

          const progress =
            Number(c.target) > 0
              ? Math.min(
                  (Number(c.amountCollected) / Number(c.target)) * 100,
                  100
                )
              : 0;

          return (
            <div key={c.id} className="my-card">
              <h3>{c.title}</h3>
              <p className="desc">{c.description}</p>

              <div className="dates">
                <p><strong>Created:</strong> {formatDate(c.createdAt)}</p>
                <p><strong>Deadline:</strong> {formatDate(c.deadline)}</p>
              </div>

              <div className="stats-row">
                <span>🎯 {window.web3.utils.fromWei(c.target, "ether")} ETH</span>
                <span>💰 {window.web3.utils.fromWei(c.amountCollected, "ether")} ETH</span>
              </div>

              {/* Progress */}
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="percent">{progress.toFixed(2)}% funded</p>

              {/* Claim */}
              {canClaim && (
                <button
                  className="claim-btn"
                  onClick={() => handleClaim(c.id)}
                  disabled={claimingId === c.id}
                >
                  {claimingId === c.id ? "Claiming..." : "Claim Funds"}
                </button>
              )}

              {/* Status */}
              <div className="status">
                {c.fundsClaimed && <p className="success">✅ Funds Claimed</p>}
                {!c.targetReached && <p className="failed">❌ Target not reached</p>}
                {!isDeadlinePassed && <p className="pending">⏳ Deadline not reached</p>}
              </div>

              {/* Images */}
              {c.imageUrl?.length > 0 && (
                <div className="media-section">
                  <h4>Images</h4>
                  <div className="media-grid">
                    {c.imageUrl.map((url, i) => (
                      <img key={i} src={url} alt="" />
                    ))}
                  </div>
                </div>
              )}

              {/* Videos */}
              {c.videoUrl?.length > 0 && (
                <div className="media-section">
                  <h4>Videos</h4>
                  <div className="media-grid">
                    {c.videoUrl.map((url, i) => (
                      <video key={i} src={url} controls />
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default MyCampaign;