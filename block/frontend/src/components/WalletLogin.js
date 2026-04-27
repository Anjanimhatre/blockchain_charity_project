import React, { useState, useEffect } from "react";
import Web3 from "web3";

function WalletLogin({ setAccount }) {
  const [connectedAccount, setConnectedAccount] = useState("");

  // ✅ Connect wallet
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        setConnectedAccount(accounts[0]);
        setAccount(accounts[0]);
      } catch (err) {
        console.error("Wallet connection failed", err);
        alert("Failed to connect wallet");
      }
    } else {
      alert("MetaMask not detected. Please install MetaMask.");
    }
  };

  // ✅ Detect account changes
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts) => {
        if (accounts.length > 0) {
          setConnectedAccount(accounts[0]);
          setAccount(accounts[0]);
        } else {
          setConnectedAccount("");
          setAccount("");
        }
      });
    }
  }, [setAccount]);

  return (
    <div style={{ marginBottom: "20px" }}>
      {connectedAccount ? (
        <p>
          Connected: <b>{connectedAccount}</b>
        </p>
      ) : (
        <button onClick={connectWallet}>Connect Wallet</button>
      )}
    </div>
  );
}

export default WalletLogin;