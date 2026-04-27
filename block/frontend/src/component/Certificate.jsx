import { useEffect, useState, useRef } from "react";
import html2canvas from "html2canvas";

function Certificate({ contract, account }) {
  const [certificates, setCertificates] = useState([]);
  const certRefs = useRef({});

  useEffect(() => {
    if (contract && account) {
      loadCertificates();
    }
  }, [contract, account]);

  const loadCertificates = async () => {
    try {
      const campaigns = await contract.methods.getCampaigns().call();
      const result = [];

      for (let i = 0; i < campaigns.length; i++) {
        const id = i + 1;
        const c = campaigns[i];

        const donated = await contract.methods.contributions(id, account).call();

        // ✅ Only successful campaigns where user donated
        if (
          Number(donated) > 0 &&
          c.targetReached &&
          Number(c.deadline) < Math.floor(Date.now() / 1000)
        ) {
          result.push({
            ...c,
            id,
            donatedAmount: donated,
          });
        }
      }

      setCertificates(result);
    } catch (err) {
      console.error(err);
    }
  };

  const downloadCertificate = async (id) => {
    const element = certRefs.current[id];
    const canvas = await html2canvas(element);
    const link = document.createElement("a");
    link.download = `certificate-${id}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="cert-container">
      <h2 className="cert-title">🎓 My Certificates</h2>

      {certificates.length === 0 ? (
        <p>No certificates yet</p>
      ) : (
        certificates.map((c) => (
          <div key={c.id} className="cert-wrapper">
            
            {/* Certificate UI */}
            <div
              className="certificate"
              ref={(el) => (certRefs.current[c.id] = el)}
            >
              <h1 className="cert-heading">Certificate of Appreciation</h1>

              <p>This certificate is proudly presented to</p>

              <h2 className="cert-user">
                {account.slice(0, 6)}...{account.slice(-4)}
              </h2>

              <p>for contributing to the campaign</p>

              <h3 className="cert-campaign">{c.title}</h3>

              <p>
                Contribution:{" "}
                <strong>
                  {window.web3.utils.fromWei(
                    c.donatedAmount.toString(),
                    "ether"
                  )}{" "}
                  ETH
                </strong>
              </p>

              <p className="cert-footer">
                Thank you for supporting decentralized crowdfunding 🚀
              </p>
            </div>

            {/* Download Button */}
            <button
              className="download-btn"
              onClick={() => downloadCertificate(c.id)}
            >
              ⬇ Download Certificate
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Certificate;