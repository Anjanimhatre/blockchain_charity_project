const Web3 = require("web3");
const abi = require("./contractABI.json");

const web3 = new Web3("http://127.0.0.1:8545"); // Hardhat

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

// use your test account private key
const PRIVATE_KEY = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

const account = web3.eth.accounts.privateKeyToAccount(PRIVATE_KEY);
web3.eth.accounts.wallet.add(account);

const contract = new web3.eth.Contract(abi, CONTRACT_ADDRESS);

async function checkAndRefund() {
  const campaigns = await contract.methods.getCampaigns().call();

  const now = Math.floor(Date.now() / 1000);

  for (let i = 0; i < campaigns.length; i++) {
    const c = campaigns[i];

    const isExpired = now > c.deadline;
    const isFailed = c.amountCollected < c.target;

    if (isExpired && isFailed) {
      console.log(`Refunding campaign ${i}...`);

      try {
        await contract.methods.refundAll(i).send({
          from: account.address,
          gas: 3000000
        });

        console.log(`Refunded campaign ${i}`);
      } catch (err) {
        console.log(`Already refunded or error`);
      }
    }
  }
}

// ⏱ Run every 30 seconds
setInterval(checkAndRefund, 30000);

console.log("Auto refund service started...");