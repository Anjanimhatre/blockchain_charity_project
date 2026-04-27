import "./Home.css"; // ✅ add css
function Home() {
  return (
    <div className="home">

      {/* 🔥 HERO SECTION */}
      <section className="hero">
        <h1>🚀 Welcome to FundChain</h1>
        <p className="tagline">
          A Decentralized Crowdfunding Platform powered by Blockchain
        </p>
        <p className="subtext">
          Raise funds transparently, support innovative ideas, and be part of a trustless ecosystem.
        </p>

        <div className="hero-buttons">
          <a href="/campaigns" className="btn primary">Explore Campaigns</a>
          <a href="/create" className="btn secondary">Start Campaign</a>
        </div>
      </section>

      {/* 🔥 FEATURES */}
      <section className="features">
        <h2>Why FundChain?</h2>

        <div className="feature-grid">
          <div className="card">
            <h3>🔐 Transparent</h3>
            <p>All transactions are recorded on blockchain ensuring full transparency.</p>
          </div>

          <div className="card">
            <h3>💸 Secure Funding</h3>
            <p>Smart contracts ensure funds are only released when conditions are met.</p>
          </div>

          <div className="card">
            <h3>🌍 Global Access</h3>
            <p>Anyone from anywhere can support campaigns using crypto.</p>
          </div>

          <div className="card">
            <h3>⚡ Instant Transactions</h3>
            <p>No intermediaries. Faster and cheaper transactions.</p>
          </div>
        </div>
      </section>

      {/* 🔥 HOW IT WORKS */}
      <section className="how">
        <h2>How It Works</h2>

        <div className="steps">
          <div className="step">
            <h3>1️⃣ Create Campaign</h3>
            <p>Set your goal, deadline, and upload media.</p>
          </div>

          <div className="step">
            <h3>2️⃣ Get Funded</h3>
            <p>People donate ETH directly to your campaign.</p>
          </div>

          <div className="step">
            <h3>3️⃣ Claim or Refund</h3>
            <p>If target is reached → claim funds, otherwise donors get refunds.</p>
          </div>
        </div>
      </section>

      {/* 🔥 FOOTER */}
      <footer className="footer">
        <p>© 2026 FundChain | Built on Blockchain ⚡</p>
      </footer>

    </div>
  );
}

export default Home;