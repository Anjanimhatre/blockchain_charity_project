function Navbar({ account }) {
  return (
    <nav className="navbar">
      <h2 className="logo">FundChain</h2>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/campaigns">Campaigns</a>
        <a href="/create">Create</a>
        <a href="/my">My Campaigns</a>
        <a href="/history">History</a>
        <a href="/donated">My Donations</a>
        <a href="/certificates">Certificates</a>
      </div>

      <div className="account">
        {account
          ? `Connected: ${account.slice(0, 6)}...${account.slice(-4)}`
          : "Not Connected"}
      </div>
    </nav>
  );
}

export default Navbar;