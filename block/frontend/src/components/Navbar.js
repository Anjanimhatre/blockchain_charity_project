import React from "react";

const Navbar = ({ connectWallet, account }) => {
  return (
    <div style={{ padding: 20, background: "#ed1b1b" }}>
      <h2>Donation DApp</h2>

      {account ? (
        <p>Connected: {account}</p>
      ) : (
        <button onClick={connectWallet}>Connect Wallet</button>
      )}
    </div>
  );
};

export default Navbar;