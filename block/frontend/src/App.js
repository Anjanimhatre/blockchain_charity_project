import React, { useEffect, useState } from "react";
import Web3 from "web3";
import abi from "./contractABI.json";

import CreateCampaign from "./component/CreateCampaign";
import CampaignList from "./component/CampaignList";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";

import Home from "./component/Home";
import Campaigns from "./component/Campaigns";
import MyCampaign from "./component/Mycampaign";
import History from "./component/History";
import Donated from "./component/Donated";
import Certificate from "./component/Certificate";

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

function App() {
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);

  useEffect(() => {
    loadBlockchain();
  }, []);

 const loadBlockchain = async () => {
  if (window.ethereum) {
    const web3 = new Web3(window.ethereum);

    window.web3 = web3; // 🔥 IMPORTANT

    await window.ethereum.request({ method: "eth_requestAccounts" });

    const accounts = await web3.eth.getAccounts();
    console.log("Account:", accounts);

    setAccount(accounts[0]);

    const instance = new web3.eth.Contract(abi, contractAddress);
    console.log("Contract:", instance);

    setContract(instance);
  } else {
    alert("Install MetaMask");
  }
};

  return (
    <>
   <BrowserRouter>
  <Navbar account={account} />

  <Routes>
    <Route path="/" element={<Home />} />

    <Route
      path="/campaigns"
      element={<Campaigns contract={contract} account={account} />}
    />

    <Route
      path="/create"
      element={<CreateCampaign contract={contract} account={account} />}
    />

    <Route
      path="/my"
      element={<MyCampaign contract={contract} account={account} />}
    />
    <Route
      path="/donated"
      element={<Donated contract={contract} account={account} />}
    />

    <Route
      path="/history"
      element={<History contract={contract} account={account} />}
    />
    <Route path="/certificates" element={<Certificate contract={contract} account={account} />} />
  </Routes>
  
</BrowserRouter>
    
    </>
  );
}

export default App;


// import React, { useEffect, useState } from "react";
// import Web3 from "web3";
// import abi from "./contractABI.json";
// import axios from "axios";

// const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
// const PINATA_JWT = process.env.REACT_APP_PINATA_JWT;
// function App() {
//   const [account, setAccount] = useState("");
//   const [contract, setContract] = useState(null);
//   const [campaigns, setCampaigns] = useState([]);
//   const [donatingId, setDonatingId] = useState(null);
//   const [donationAmounts, setDonationAmounts] = useState({});
//   const [timeNow, setTimeNow] = useState(Date.now());
//   const [showForm, setShowForm] = useState(false);
//   const [view, setView] = useState("home"); // "home", "create", "ongoing", "my"
//   const [images, setImages] = useState([]);
// const [loading, setLoading] = useState(false);
// const [videos, setVideos] = useState([]);
// const [userContributions, setUserContributions] = useState({});
// const [donatedCampaigns, setDonatedCampaigns] = useState([]);
// useEffect(() => {
//   if (contract && account) {
//     loadCampaigns(contract);
//   }
// }, [contract, account]);
// const getContribution = async (id) => {
//   if (!contract || !account) return 0;
//   return await contract.methods.contributions(id, account).call();
// };
// const claimFunds = async (id) => {
//   try {
//     setLoading(true);
//     await contract.methods.claimFunds(id).send({ from: account });
//     loadCampaigns(contract);
//     alert("Funds claimed ✅");
//   } catch (err) {
//     console.error(err);
//     alert(err.message);
//   }finally{
//     setLoading(false);
//   }
// };
// useEffect(() => {
//   if (view === "donated") {
//     loadDonatedCampaigns();
//   }
// }, [view, account, contract]);
// const refund = async (id) => {
//   try {
//     await contract.methods.refund(id).send({ from: account });
//     loadCampaigns(contract);
//     alert("Refund successful ✅");
//   } catch (err) {
//     console.error(err);
//     alert(err.message);
//   }
// };
// useEffect(() => {
//   return () => {
//     images.forEach(img => URL.revokeObjectURL(img.preview));
//     videos.forEach(vid => URL.revokeObjectURL(vid.preview));
//   };
// }, [images, videos]);
// // const refundDonation = async (id) => {
// //   try {
// //     setLoading(true);
// //     await contract.methods.refund(id).send({ from: account });
// //     alert("Refund successful ✅");
// //     loadDonatedCampaigns();
// //     loadCampaigns(contract); // refresh campaigns
// //   } catch (err) {
// //     console.error(err);
// //     alert(err.message);
// //   } finally {
// //     setLoading(false);
// //   }
// // };
// const handleVideoUpload = (e) => {
//   const files = Array.from(e.target.files);
// for (let file of files) {
//   if (file.size > 20 * 1024 * 1024) {
//     alert("Each video must be < 20MB");
//     return;
//   }
// }
//   if (videos.length + files.length > 5) {
//     alert("Maximum 5 videos allowed");
//     return;
//   }

//   const newVideos = files.map((file) => ({
//     file,
//     preview: URL.createObjectURL(file),
//   }));

//   setVideos([...videos, ...newVideos]);
// };
// const removeVideo = (index) => {
//   URL.revokeObjectURL(videos[index].preview); // ✅ clean memory
//   const updated = [...videos];
//   updated.splice(index, 1);
//   setVideos(updated);
// };
// const uploadToIPFS = async (file) => {
//   const formData = new FormData();
//   formData.append("file", file);

//   try {
//     const res = await axios.post(
//       "https://api.pinata.cloud/pinning/pinFileToIPFS",
//       formData,
//       {
//         headers: {
//           Authorization: `Bearer ${PINATA_JWT}`,
//           "Content-Type": "multipart/form-data",
//         },
//       }
//     );

//     return `https://cloudflare-ipfs.com/ipfs/${res.data.IpfsHash}`;
//   } catch (err) {
//     console.error("IPFS Upload Error:", err);
//     return null;
//   }
// };
  

// const removeImage = (index) => {
//   URL.revokeObjectURL(images[index].preview); // ✅ clean memory
//   const updated = [...images];
//   updated.splice(index, 1);
//   setImages(updated);
// };
//   // image 
//   const handleImageUpload = (e) => {
//   const files = Array.from(e.target.files);
// for (let file of files) {
//   if (file.size > 5 * 1024 * 1024) {
//     alert("Each image must be < 5MB");
//     return;
//   }
// }
//   if (images.length + files.length > 10) {
//     alert("Maximum 10 images allowed");
//     return;
//   }


//   const newImages = files.map((file) => ({
//     file,
//     preview: URL.createObjectURL(file),
//   }));

//   setImages([...images, ...newImages]);
// };

//   // 🔗 Load Blockchain
//   useEffect(() => {
//     const load = async () => {
//       if (!window.ethereum) return alert("Install MetaMask");

//       const web3 = new Web3(window.ethereum);
//       await window.ethereum.request({ method: "eth_requestAccounts" });

//       const accounts = await web3.eth.getAccounts();
//       setAccount(accounts[0]);

//       const instance = new web3.eth.Contract(abi, contractAddress);
//       setContract(instance);

//       loadCampaigns(instance);
//     };

//     load();
//   }, []);

//   // ⏱️ Timer
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTimeNow(Date.now());
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   const getTimeLeft = (deadline) => {
//     const diff = Number(deadline) * 1000 - timeNow;
//     if (diff <= 0) return "Expired";

//     const d = Math.floor(diff / (1000 * 60 * 60 * 24));
//     const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
//     const m = Math.floor((diff / (1000 * 60)) % 60);
//     const s = Math.floor((diff / 1000) % 60);

//     return `${d}d ${h}h ${m}m ${s}s`;
//   };

//   // 📦 Load campaigns
//   const loadCampaigns = async (instance) => {
//     const data = await instance.methods.getCampaigns().call();
//     const contributionsData = {};
//     for (let i = 0; i < data.length; i++) {
//     const id = i + 1;
//     const contribution = await instance.methods.contributions(id, account).call();
//     contributionsData[id] = contribution;
//   }

//     const formatted = data.map((c, i) => ({
//       id: i + 1 ,
//       ...c,
//     }));

//     setCampaigns(formatted);
//     setUserContributions(contributionsData);

//   };

//   // ➕ Create Campaign
//   const createCampaign = async (e) => {
//     e.preventDefault();

//     const title = e.target.title.value;
//     const description = e.target.description.value;
//     const target = Web3.utils.toWei(e.target.target.value, "ether");
//     const deadline = Math.floor(
//       new Date(e.target.deadline.value).getTime() / 1000
//     );

//     try {
//   setLoading(true);

//   const imageUrl = (await Promise.all(
//     images.map(img => uploadToIPFS(img.file))
//   )).filter(Boolean);

//   const videoUrl = (await Promise.all(
//     videos.map(vid => uploadToIPFS(vid.file))
//   )).filter(Boolean);

//   await contract.methods
//     .createCampaign(title, description, target, deadline, imageUrl, videoUrl)
//     .send({ from: account });

//   setImages([]);
//   setVideos([]);

//   alert("Campaign Created ✅");
//   setShowForm(false);
//   loadCampaigns(contract);

// } catch (err) {
//   console.error(err);
//   alert(err.message);
// } finally {
//   setLoading(false); // ✅ ALWAYS RUNS
// }e.target.reset();
//   };
//   // 💸 Donate
//   const donate = async (id) => {                                                                                
//     const amount = donationAmounts[id];

//     if (!amount || amount <= 0) {
//       alert("Enter valid amount");
//       return;
//     }
//     const campaign =campaigns.find(c=> c.id === id);
//     if(! campaign) return;
//     if (Number(campaign.deadline) < Date.now() / 1000) {
//   alert("Campaign expired");
//   return;
// }
// try{
//   setDonatingId(id);
//     await contract.methods.donateToCampaign(id).send({
//       from: account,
//       value: Web3.utils.toWei(amount.toString(), "ether"),
//     });

//     loadCampaigns(contract);}catch(err){
//       console.error(err);}
//       finally{
//         setDonatingId(null);
//       }
    
//   };

//   // 🎯 Filters
//   const ongoing = campaigns.filter(
//     (c) => Number(c.deadline) > Date.now() / 1000
//   );

//   const myCampaigns = campaigns.filter(
//     (c) => c.creator.toLowerCase() === account.toLowerCase()
//   );
// const loadDonatedCampaigns = async () => {
//   if (!contract || !account) return;

//   const allCampaigns = await contract.methods.getCampaigns().call();

//   const donated = [];

//   for (let i = 0; i < allCampaigns.length; i++) {
//     const c = allCampaigns[i];
//     const contributed = await contract.methods.contributions(i + 1, account).call();
//     if (Number(contributed) > 0) {
//       donated.push({
//         id: i + 1,
//         ...c,
//         myContribution: contributed,
//       });
//     }
//   }

//  setDonatedCampaigns(donated);
// };
//   return (
//     <div style={{ fontFamily: "Arial", padding: "20px" }}>
      
//  <div className="navbar">
//   {/* Logo */}
//   <div className="nav-logo" onClick={() => setView("home")}>
//     Donation DApp
//   </div>

//   {/* Links */}
//   <div className="nav-links">
//     <div className="nav-link" onClick={() => setView("home")}>Home</div>
//     <div className="nav-link" onClick={() => setView("ongoing")}>Campaigns</div>
//     <div className="nav-link" onClick={() => setView("my")}>My Campaigns</div>
//     <div className="nav-link" onClick={() => setView("donated")}>Donated Campaigns</div>
//     <div className="nav-link" onClick={() => setShowForm(true)}>Create Campaign</div>
//   </div>

//   {/* Wallet */}
//   {account ? (
//     <div className="wallet-badge">
//       <div className="wallet-dot"></div>
//       {account.slice(0,6)}...{account.slice(-4)}
//     </div>
//   ) : (
//     <button className="connect-btn" onClick={() => window.location.reload()}>
//       Connect Wallet
//     </button>
//   )}
// </div>
  

//       {/* 📝 CREATE FORM */}
// {showForm && (
//   <div className="modal-overlay">
//     <div className="modal">

//       <h2>Create Campaign</h2>

//       <form onSubmit={createCampaign}>
//         <input name="title" placeholder="Title" required />
//         <input name="description" placeholder="Description" required />
//         <input name="target" placeholder="Target (ETH)" required />
//         <div className="campaign-images">
 
// </div>

//         <input
//           type="datetime-local"
//           name="deadline"
//           min={new Date().toISOString().slice(0,16)}
//           required
//         />
// <label>Upload Campaign Images (Max 10)</label>

// <input 
//   type="file" 
//   accept="image/*" 
//   multiple 
//   onChange={handleImageUpload}
// />

// <div className="image-preview">
//   {images.map((img, index) => (
//     <div key={index} className="preview-card">
//       <img src={img.preview} alt="preview" />
//       <button type="button" onClick={() => removeImage(index)}>
//         ❌
//       </button>
//     </div>
//   ))}
// </div>
// <label>Upload Campaign Videos (Max 5)</label>

// <input
//   type="file"
//   accept="video/*"
//   multiple
//   onChange={handleVideoUpload}
// />

// <div className="video-preview">
//   {videos.map((vid, index) => (
//     <div key={index} className="preview-card">
//       <video src={vid.preview} controls width="150" />
//       <button type="button" onClick={() => removeVideo(index)}>
//         ❌
//       </button>
//     </div>
//   ))}
// </div>
//         <div style={{ display: "flex", gap: "10px" }}>
// <button type="submit" disabled={loading}>
//   {loading ? "Uploading to IPFS..." : "Create"}
// </button>
//           <button
//             type="button"
//             className="close-btn"
//             onClick={() => setShowForm(false)}
//           >
//             Cancel
//           </button>
//         </div>
//       </form>

//     </div>
//   </div>
// )}

//       {/* home */}
// {view === "home" && (
//   <div className="home-page">
//     {/* 🌟 Hero Section */}
//     <section className="hero-section">
//       <div className="hero-text">
//         <h1>Blockchain Donation Platform</h1>
//         <p>
//           Support causes transparently and securely using Ethereum. 
//           Create campaigns, donate safely, and track every transaction on-chain.
//         </p>
//         <button onClick={() => setShowForm(true)}>➕ Create Your Campaign</button>
//       </div>
//       <div className="hero-image">
//         <img src="https://www.mvrcancerhospital.com/wp-content/uploads/2022/04/donate.png" alt="Charity Blockchain"/>
//       </div>
//     </section>

//     {/* 🔹 Features Section */}
//     <section className="features-section">
//       <h2>Features</h2>
//       <div className="features-grid">
//         <div className="feature-card">
//           <h3>📝 Create Campaigns</h3>
//           <p>Set funding goals and deadlines. Manage campaigns transparently.</p>
//         </div>
//         <div className="feature-card">
//           <h3>💸 Donate Securely</h3>
//           <p>Use Ethereum to donate safely and see your contributions on-chain.</p>
//         </div>
//         <div className="feature-card">
//           <h3>🎯 Track Progress</h3>
//           <p>See campaign funding in real-time and know if goals are reached.</p>
//         </div>
//         <div className="feature-card">
//           <h3>🔄 Refunds & Claims</h3>
//           <p>Automatic refunds for failed campaigns and easy claims for creators.</p>
//         </div>
//       </div>
//     </section>

//     {/* 🛠 How It Works */}
//     <section className="how-section">
//       <h2>How It Works</h2>
//       <ol className="how-steps">
//         <li>
//           <strong>Create Campaign:</strong> Define title, description, target, and deadline.
//         </li>
//         <li>
//           <strong>Donate:</strong> Users contribute using ETH. All transactions are on-chain.
//         </li>
//         <li>
//           <strong>Goal Reached:</strong> Creator can claim funds automatically after deadline.
//         </li>
//         <li>
//           <strong>Goal Not Reached:</strong> Donors get refunded automatically.
//         </li>
//       </ol>
//     </section>

//     {/* 💬 Testimonials */}
//     <section className="testimonials-section">
//       <h2>What Users Say</h2>
//       <div className="testimonials-grid">
//         <div className="testimonial-card">
//           <p>"Finally, a donation platform I can trust. Transparent and secure!"</p>
//           <h4>- Alice</h4>
//         </div>
//         <div className="testimonial-card">
//           <p>"I created my first campaign and it went smoothly. Amazing!"</p>
//           <h4>- Bob</h4>
//         </div>
//         <div className="testimonial-card">
//           <p>"Donating with Ethereum is simple and fast. Love it!"</p>
//           <h4>- Carol</h4>
//         </div>
//       </div>
//     </section>

//     {/* 🏁 Footer */}
//     <footer className="footer-section">
//       <p>© 2026 Blockchain Donation Platform. All rights reserved.</p>
//       <p>Built with ❤️ and Web3 technologies.</p>
//     </footer>
//   </div>
// )}


// {view === "donated" && (
//   <div className="donated-page">
//     {donatedCampaigns.length === 0 ? (
//       <p>No donations yet</p>
//     ) : (
//       donatedCampaigns.map((c) => (
//         <div key={c.id} className="card donated-card">
//           <h3>{c.title}</h3>
//           <p>{c.description}</p>
//           <p>💰 Donated: {Web3.utils.fromWei(c.myContribution, "ether")} ETH</p>
//           <p>🎯 Target: {Web3.utils.fromWei(c.target, "ether")} ETH</p>
//           <p>💰 Collected: {Web3.utils.fromWei(c.amountCollected, "ether")} ETH</p>
//           <p>⏱️ {getTimeLeft(c.deadline)}</p>

//           <div className="campaign-images">
//             {c.imageUrl && c.imageUrl.map((img, i) => (
//               <img key={i} src={img} alt="campaign" />
//             ))}
//           </div>
//           <div className="campaign-videos">
//             {c.videoUrl && c.videoUrl.map((vid, i) => (
//               <video key={i} src={vid} controls width="200" />
//             ))}
//           </div>

//           {/* Refund button only for failed campaigns */}
//           {Number(c.amountCollected) < Number(c.target) &&
//            Number(c.deadline) < Date.now() / 1000 &&
//            !c.refunded && (
//              <button onClick={() => refund(c.id)}>
//                Refund 💸
//              </button>
//           )}
//         </div>
//       ))
//     )}
//   </div>
// )}

//       {/* 🔥 ONGOING CAMPAIGNS */}
//     {view === "ongoing" && ongoing.length > 0 ? (
//   ongoing.map((c) => (
//     <div key={c.id} className="card">
//       <h3>{c.title}</h3>
//       <p>{c.description}</p>
//       <div className="campaign-images">
//  {c.imageUrl && c.imageUrl.map((img, i) => (
//     <img key={i} src={img} alt="campaign" />
//   ))}
// </div>
// <div className="campaign-videos">
//   {c.videoUrl && c.videoUrl.map((vid, i) => (
//     <video key={i} src={vid} controls width="200" />
//   ))}
// </div>
//       <p>🎯 {Web3.utils.fromWei(c.target, "ether")} ETH</p>
//       <p>💰 {Web3.utils.fromWei(c.amountCollected, "ether")} ETH</p>
//       <p>⏱️ {getTimeLeft(c.deadline)}</p>
//       <div className="donate-box">
//         <input
//           type="number"
//           placeholder="ETH"
//           value={donationAmounts[c.id] || ""}
//           onChange={(e) =>
//             setDonationAmounts({
//               ...donationAmounts,
//               [c.id]: e.target.value,
//             })
//           }
//         />
//       <button 
//   onClick={() => donate(c.id)} 
//   disabled={donatingId === c.id}>
//   {donatingId === c.id ? "Processing..." : "Donate 💸"}
// </button>

//       </div>
//       {/* Claim Funds for creator if target reached */}
// {c.creator.toLowerCase() === account.toLowerCase() &&
//  Number(c.amountCollected) >= Number(c.target) &&
//  !c.fundsClaimed && (
//   <button onClick={() => claimFunds(c.id)}>Claim Funds 💰</button>
// )}

// {/* Refund for donor if campaign failed */}
// {Number(c.amountCollected) < Number(c.target) &&
//  Number(c.deadline) < Date.now() / 1000 &&
//  Number(userContributions[c.id]) > 0 && (
//   <button onClick={() => refund(c.id)}>Refund 🔄</button>
// )}
//     </div>
//   ))
// ) : view === "ongoing" ? (
//   <p className="empty">No campaigns available</p>
// ) : null}

// {view === "my" && (myCampaigns.length > 0 ? (
//   myCampaigns.map((c) => (
//     <div key={c.id} className="card my-card">
//       <h3>{c.title}</h3>
//       <p>{c.description}</p>
//       <p>💰 {Web3.utils.fromWei(c.amountCollected, "ether")} ETH</p>
//       <div className="campaign-images">
//   {c.imageUrl && c.imageUrl.map((img, i) => (
//   <img key={i} src={img} alt="campaign" />
// ))}
// </div>
// <div className="campaign-videos">
//   {c.videoUrl && c.videoUrl.map((vid, i) => (
//     <video key={i} src={vid} controls width="200" />
//   ))}
// </div>
// {/* Show Claim button if target reached and deadline passed */}
// {Number(c.amountCollected) >= Number(c.target) &&
//  Number(c.deadline) < Date.now() / 1000 &&
//  !c.fundsClaimed && (
//   <button onClick={() => claimFunds(c.id)}>Claim Funds 💰</button>
// )}
//     </div>
//   ))
// ) : (
//   <p className="empty">No campaigns created</p>
// ))}

      
//     </div>
//   );
// }

// export default App;




