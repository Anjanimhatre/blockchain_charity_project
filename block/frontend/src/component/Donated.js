import { useEffect, useState } from "react";
import "./Donated.css";

function Donated({ contract, account }) {
  const [donatedCampaigns, setDonatedCampaigns] = useState([]);
  const [contributions, setContributions] = useState({});
  const [currentTime, setCurrentTime] = useState(Math.floor(Date.now() / 1000));
  const [loadingId, setLoadingId] = useState(null);
  const [selectedMedia, setSelectedMedia] = useState(null);

  useEffect(() => {
    if (contract && account) loadDonatedCampaigns();
  }, [contract, account]);

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(interval);
  }, []);

  const loadDonatedCampaigns = async () => {
    try {
      const campaigns = await contract.methods.getCampaigns().call();
      const donated = [];
      const map = {};

      for (let i = 0; i < campaigns.length; i++) {
        const id = i + 1;
        const amount = await contract.methods.contributions(id, account).call();
        if (Number(amount) > 0) {
          donated.push({ ...campaigns[i], id });
          map[id] = amount;
        }
      }

      setDonatedCampaigns(donated);
      setContributions(map);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRefund = async (id) => {
    try {
      setLoadingId(id);
      await contract.methods.refund(id).send({ from: account });
      alert("✅ Refund successful!");
      loadDonatedCampaigns();
    } catch {
      alert("❌ Refund failed");
    } finally {
      setLoadingId(null);
    }
  };

  const getStatus = (c) => {
    const isEnded = Number(c.deadline) < currentTime;
    if (c.fundsClaimed) return "success";
    if (!c.targetReached && isEnded) return "failed";
    if (c.targetReached && !c.fundsClaimed && isEnded) return "pending";
    if (!isEnded) return "ongoing";
    return "unknown";
  };

  return (
    <div className="donated-container">
      <h2 className="donated-title">My Donated Campaigns</h2>
      {donatedCampaigns.length === 0 ? (
        <p className="no-donated">You have not donated to any campaigns yet</p>
      ) : (
        <div className="donated-grid">
          {donatedCampaigns.map((c) => {
            const userContribution = Number(contributions[c.id] || 0);
            const progress = Math.min((Number(c.amountCollected) / Number(c.target)) * 100, 100);
            const status = getStatus(c);
            const canRefund = Number(c.deadline) < currentTime && !c.targetReached && userContribution > 0;

            return (
              <div key={c.id} className="campaign-card">
                <h3 className="campaign-title">{c.title}</h3>
                <p className="campaign-desc">{c.description}</p>

                <div className="campaign-info">
                  <p>Creator: {c.creator}</p>
                  <p>Target: {window.web3.utils.fromWei(c.target, "ether")} ETH</p>
                  <p>Collected: {window.web3.utils.fromWei(c.amountCollected, "ether")} ETH</p>
                </div>

                <div className="progress-bar">
                  <div className={`progress-fill ${progress === 100 ? "complete" : ""}`} style={{ width: `${progress}%` }} />
                </div>
                <p className="progress-text">{progress.toFixed(2)}% funded</p>

                <p className={`status ${status}`}>{status.toUpperCase()}</p>
                <p>Your Contribution: {window.web3.utils.fromWei(userContribution.toString(), "ether")} ETH</p>

                {canRefund && (
                  <button className="refund-btn" onClick={() => handleRefund(c.id)} disabled={loadingId === c.id}>
                    {loadingId === c.id ? "Processing..." : "Refund"}
                  </button>
                )}

                {/* Images */}
                {c.imageUrl && c.imageUrl.length > 0 && (
                  <>
                    <h4 className="media-title">Images</h4>
                    <div className="media-grid">
                      {c.imageUrl.map((url, i) => (
                        <img
                          key={i}
                          src={url}
                          alt={`campaign-img-${i}`}
                          className="media-item"
                          onClick={() => setSelectedMedia({ type: "image", url })}
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Videos */}
                {c.videoUrl && c.videoUrl.length > 0 && (
                  <>
                    <h4 className="media-title">Videos</h4>
                    <div className="media-grid">
                      {c.videoUrl.map((url, i) => (
                        <video
                          key={i}
                          src={url}
                          className="media-item"
                          controls
                          onClick={() => setSelectedMedia({ type: "video", url })}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal for full-size media */}
      {selectedMedia && (
        <div className="modal" onClick={() => setSelectedMedia(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedMedia(null)}>✖</button>
            {selectedMedia.type === "image" ? (
              <img src={selectedMedia.url} alt="full" />
            ) : (
              <video src={selectedMedia.url} controls autoPlay />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Donated;