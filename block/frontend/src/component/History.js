import { useEffect, useState } from "react";
import "./History.css"; // Import the CSS file

function History({ contract }) {
  const [history, setHistory] = useState([]);
  const [currentTime, setCurrentTime] = useState(Math.floor(Date.now() / 1000));

  useEffect(() => {
    if (contract) loadHistory();
  }, [contract]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadHistory = async () => {
    try {
      const campaigns = await contract.methods.getCampaigns().call();

      const endedCampaigns = campaigns
        .map((c, i) => ({ ...c, id: i + 1 }))
        .filter((c) => Number(c.deadline) < currentTime)
        .sort((a, b) => Number(b.deadline) - Number(a.deadline));

      setHistory(endedCampaigns);
    } catch (err) {
      console.error(err);
    }
  };

  const getStatus = (c) => {
    if (c.fundsClaimed) return "✅ Successfully claimed";
    if (!c.targetReached) return "❌ Failed";
    if (!c.fundsClaimed && c.targetReached) return "⏳ Target reached, pending claim";
    return "❔ Unknown";
  };

  return (
    <div className="history-container">
      <h2 className="history-title">📜 Ended Campaigns</h2>

      {history.length === 0 ? (
        <p className="no-history">No ended campaigns found</p>
      ) : (
        <div className="history-grid">
          {history.map((c) => {
            const progress =
              Number(c.target) > 0
                ? Math.min((Number(c.amountCollected) / Number(c.target)) * 100, 100)
                : 0;

            return (
              <div key={c.id} className="campaign-card">
                <h3 className="campaign-title">{c.title}</h3>
                <p className="campaign-desc">{c.description}</p>

                <div className="campaign-info">
                  <p><strong>Creator:</strong> {c.creator}</p>
                  <p><strong>Target:</strong> {window.web3.utils.fromWei(c.target, "ether")} ETH</p>
                  <p><strong>Collected:</strong> {window.web3.utils.fromWei(c.amountCollected, "ether")} ETH</p>
                </div>

                {/* Progress Bar */}
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${progress}%`,
                      backgroundColor: progress === 100 ? "#28a745" : "#007bff",
                    }}
                  />
                </div>
                <p className="progress-text">{progress.toFixed(2)}% funded</p>

                <p className="status"><strong>Status:</strong> {getStatus(c)}</p>

                {/* Images */}
                {c.imageUrl?.length > 0 && (
                  <>
                    <h4 className="media-title">Images:</h4>
                    <div className="media-grid">
                      {c.imageUrl.map((url, i) => (
                        <img
                          key={i}
                          src={url}
                          alt={`campaign-${i}`}
                          className="media-item"
                        />
                      ))}
                    </div>
                  </>
                )}

                {/* Videos */}
                {c.videoUrl?.length > 0 && (
                  <>
                    <h4 className="media-title">Videos:</h4>
                    <div className="media-grid">
                      {c.videoUrl.map((url, i) => (
                        <video
                          key={i}
                          src={url}
                          controls
                          className="media-item"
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
    </div>
  );
}

export default History;