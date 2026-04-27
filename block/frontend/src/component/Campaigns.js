import { useEffect, useState } from "react";
import "./Campaigns.css"; // ✅ add css
function Campaigns({ contract, account }) {
  const [campaigns, setCampaigns] = useState([]);
  const [contributions, setContributions] = useState({});
  const [currentTime, setCurrentTime] = useState(Math.floor(Date.now() / 1000));
  const [loadingId, setLoadingId] = useState(null);
  const [selectedMedia, setSelectedMedia] = useState(null);

  useEffect(() => {
    if (contract && account) {
      loadCampaigns();
    }
  }, [contract, account]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadCampaigns = async () => {
    try {
      const data = await contract.methods.getCampaigns().call();

      const ongoingCampaigns = data
        .map((c, i) => ({ ...c, id: i + 1 }))
        .filter((c) => Number(c.deadline) > currentTime);

      setCampaigns(ongoingCampaigns);

      const map = {};
      for (let c of ongoingCampaigns) {
        const amount = await contract.methods.contributions(c.id, account).call();
        map[c.id] = amount;
      }
      setContributions(map);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDonate = async (id) => {
    const amount = prompt("Enter ETH amount:");
    if (!amount) return;

    try {
      setLoadingId(id);
      await contract.methods.donateToCampaign(id).send({
        from: account,
        value: window.web3.utils.toWei(amount, "ether"),
      });
      alert("✅ Donation successful!");
      loadCampaigns();
    } catch (err) {
      console.error(err);
      alert("❌ Donation failed");
    } finally {
      setLoadingId(null);
    }
  };

  const getTimeLeft = (deadline) => {
    const diff = Number(deadline) - currentTime;
    if (diff <= 0) return "⛔ Ended";

    const d = Math.floor(diff / 86400);
    const h = Math.floor((diff % 86400) / 3600);
    const m = Math.floor((diff % 3600) / 60);
    const s = diff % 60;
    return `${d}d ${h}h ${m}m ${s}s`;
  };

  if (!contract || !account) return <p>Loading Web3...</p>;

  return (
    <div className="campaign-container">
      <h2 className="title">🚀 Ongoing Campaigns</h2>

      <div className="grid">
        {campaigns.length === 0 ? (
          <p>No ongoing campaigns</p>
        ) : (
          campaigns.map((c) => {
            const userContribution = Number(contributions[c.id] || 0);
            const canDonate = !c.targetReached;

            const progress =
              Number(c.target) > 0
                ? Math.min(
                    (Number(c.amountCollected) / Number(c.target)) * 100,
                    100
                  )
                : 0;

            return (
              <div key={c.id} className="campaign-card">
                <h3>{c.title}</h3>
                <p className="desc">{c.description}</p>

                <p className="time">⏱️ {getTimeLeft(c.deadline)}</p>

                <div className="stats">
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

                {/* Donate */}
                {canDonate && (
                  <button
                    className="donate-btn"
                    onClick={() => handleDonate(c.id)}
                    disabled={loadingId === c.id}
                  >
                    {loadingId === c.id ? "Processing..." : "Donate"}
                  </button>
                )}

                {/* Contribution */}
                {userContribution > 0 && (
                  <p className="donated">
                    💰 You donated:{" "}
                    {window.web3.utils.fromWei(
                      userContribution.toString(),
                      "ether"
                    )}{" "}
                    ETH
                  </p>
                )}

                {/* Images */}
                {c.imageUrl?.length > 0 && (
                  <div className="media-section">
                    <h4>Images</h4>
                    <div className="media-grid">
                      {c.imageUrl.map((url, i) => (
                        <img
                          key={i}
                          src={url}
                          alt=""
                          onClick={() =>
                            setSelectedMedia({ type: "image", url })
                          }
                        />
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
                        <video
                          key={i}
                          src={url}
                          controls
                          onClick={() =>
                            setSelectedMedia({ type: "video", url })
                          }
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* ✅ FULLSCREEN MODAL (ONLY ONE HERE) */}
      {selectedMedia && (
        <div className="modal" onClick={() => setSelectedMedia(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedMedia(null)}
            >
              ✖
            </button>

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

export default Campaigns;