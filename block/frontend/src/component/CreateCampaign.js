// import React, { useState } from "react";

// function CreateCampaign({ contract, account }) {
//   const [title, setTitle] = useState("");
//   const [desc, setDesc] = useState("");
//   const [target, setTarget] = useState("");
//   const [deadline, setDeadline] = useState("");

//   const [images, setImages] = useState([]);
//   const [videos, setVideos] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const PINATA_JWT = process.env.REACT_APP_PINATA_JWT;

//   // 🔹 Handle Images
//   const handleImages = (e) => {
//     const files = Array.from(e.target.files).slice(0, 10);

//     const newImages = files.map((file) => ({
//       file,
//       preview: URL.createObjectURL(file),
//     }));

//     setImages(newImages);
//   };

//   // 🔹 Handle Videos
//   const handleVideos = (e) => {
//     const files = Array.from(e.target.files).slice(0, 5);

//     const newVideos = files.map((file) => ({
//       file,
//       preview: URL.createObjectURL(file),
//     }));

//     setVideos(newVideos);
//   };

//   // 🔹 Remove Image
//   const removeImage = (index) => {
//     setImages((prev) => prev.filter((_, i) => i !== index));
//   };

//   // 🔹 Remove Video
//   const removeVideo = (index) => {
//     setVideos((prev) => prev.filter((_, i) => i !== index));
//   };

//   // 🔹 Upload to Pinata
//   const uploadToIPFS = async (items) => {
//     const urls = [];

//     for (let item of items) {
//       const formData = new FormData();
//       formData.append("file", item.file);

//       const res = await fetch(
//         "https://api.pinata.cloud/pinning/pinFileToIPFS",
//         {
//           method: "POST",
//           headers: {
//             Authorization: `Bearer ${PINATA_JWT}`,
//           },
//           body: formData,
//         }
//       );

//       const data = await res.json();

//       if (!data.IpfsHash) {
//         throw new Error("Upload failed");
//       }

//       urls.push(`https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`);
//     }

//     return urls;
//   };

//   const handleSubmit = async () => {
//     if (!contract) return alert("Contract not loaded");
//     if (!account) return alert("Please connect wallet");
//     if (!title || !desc || !target || !deadline)
//       return alert("Fill all fields");

//     try {
//       setLoading(true);

//       const deadlineTimestamp = Math.floor(
//         new Date(deadline).getTime() / 1000
//       );

//       if (deadlineTimestamp <= Math.floor(Date.now() / 1000)) {
//         alert("Deadline must be in future");
//         return;
//       }

//       console.log("Uploading to Pinata...");

//       const imageUrls = await uploadToIPFS(images);
//       const videoUrls = await uploadToIPFS(videos);

//       console.log("Creating campaign...");

//       await contract.methods
//         .createCampaign(
//           title,
//           desc,
//           window.web3.utils.toWei(target, "ether"),
//           deadlineTimestamp,
//           imageUrls,
//           videoUrls
//         )
//         .send({ from: account });

//       alert("✅ Campaign Created!");

//       // Reset
//       setTitle("");
//       setDesc("");
//       setTarget("");
//       setDeadline("");
//       setImages([]);
//       setVideos([]);

//     } catch (err) {
//       console.error("ERROR:", err);

//       if (err.message.includes("User denied")) {
//         alert("Transaction rejected in MetaMask");
//       } else {
//         alert("❌ Upload or transaction failed");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Create Campaign</h2>

//       <input
//         placeholder="Title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />
//       <br />

//       <input
//         placeholder="Description"
//         value={desc}
//         onChange={(e) => setDesc(e.target.value)}
//       />
//       <br />

//       <input
//         placeholder="Target (ETH)"
//         value={target}
//         onChange={(e) => setTarget(e.target.value)}
//       />
//       <br />

//       <input
//         type="datetime-local"
//         value={deadline}
//         onChange={(e) => setDeadline(e.target.value)}
//       />
//       <br />

//       {/* ✅ Images */}
//       <div>
//         <p>Upload Images (max 10)</p>
//         <input type="file" multiple accept="image/*" onChange={handleImages} />

//         <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "10px" }}>
//           {images.map((img, i) => (
//             <div key={i} style={{ position: "relative" }}>
//               <img
//                 src={img.preview}
//                 alt="preview"
//                 width="100"
//                 height="100"
//                 style={{ objectFit: "cover", borderRadius: "6px" }}
//               />
//               <button
//                 onClick={() => removeImage(i)}
//                 style={{
//                   position: "absolute",
//                   top: 0,
//                   right: 0,
//                   background: "red",
//                   color: "white",
//                   border: "none",
//                   borderRadius: "50%",
//                   cursor: "pointer",
//                 }}
//               >
//                 ❌
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ✅ Videos */}
//       <div>
//         <p>Upload Videos (max 5)</p>
//         <input type="file" multiple accept="video/*" onChange={handleVideos} />

//         <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "10px" }}>
//           {videos.map((vid, i) => (
//             <div key={i} style={{ position: "relative" }}>
//               <video
//                 src={vid.preview}
//                 width="150"
//                 height="100"
//                 controls
//                 style={{ borderRadius: "6px" }}
//               />
//               <button
//                 onClick={() => removeVideo(i)}
//                 style={{
//                   position: "absolute",
//                   top: 0,
//                   right: 0,
//                   background: "red",
//                   color: "white",
//                   border: "none",
//                   borderRadius: "50%",
//                   cursor: "pointer",
//                 }}
//               >
//                 ❌
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>

//       <br />

//       <button onClick={handleSubmit} disabled={loading}>
//         {loading ? "Uploading & Creating..." : "Create"}
//       </button>
//     </div>
//   );
// }

// export default CreateCampaign;









// check later: this file is not used anywhere, should we remove it?

import React, { useState } from "react";
import "./CreateCampaign.css"; // ✅ add css

function CreateCampaign({ contract, account }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [target, setTarget] = useState("");
  const [deadline, setDeadline] = useState("");

  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [uploadedVideos, setUploadedVideos] = useState([]);
  const [loading, setLoading] = useState(false);

  const PINATA_JWT = process.env.REACT_APP_PINATA_JWT;
  const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
  const MAX_VIDEO_SIZE = 20 * 1024 * 1024;

  const handleImages = (e) => {
    const files = Array.from(e.target.files).slice(0, 10 - images.length);
    const validFiles = files.filter(f => f.size <= MAX_IMAGE_SIZE);

    const newImages = validFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setImages(prev => [...prev, ...newImages]);
    if (validFiles.length < files.length) alert("Some images exceed 2MB");
  };

  const handleVideos = (e) => {
    const files = Array.from(e.target.files).slice(0, 5 - videos.length);
    const validFiles = files.filter(f => f.size <= MAX_VIDEO_SIZE);

    const newVideos = validFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setVideos(prev => [...prev, ...newVideos]);
    if (validFiles.length < files.length) alert("Some videos exceed 20MB");
  };

  const removeImage = (i) => setImages(prev => prev.filter((_, idx) => idx !== i));
  const removeVideo = (i) => setVideos(prev => prev.filter((_, idx) => idx !== i));

  const uploadToIPFS = async (files) => {
    const urls = [];
    for (let f of files) {
      const formData = new FormData();
      formData.append("file", f.file);

      const res = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
        method: "POST",
        headers: { Authorization: `Bearer ${PINATA_JWT}` },
        body: formData,
      });

      const data = await res.json();
      if (!data.IpfsHash) throw new Error("Upload failed");

      urls.push(`https://gateway.pinata.cloud/ipfs/${data.IpfsHash}`);
    }
    return urls;
  };

  const handleSubmit = async () => {
    if (!contract) return alert("Contract not loaded");
    if (!account) return alert("Connect wallet");
    if (!title || !desc || !target || !deadline) return alert("Fill all fields");

    try {
      setLoading(true);

      const deadlineTimestamp = Math.floor(new Date(deadline).getTime() / 1000);
      if (deadlineTimestamp <= Math.floor(Date.now() / 1000)) {
        alert("Deadline must be future");
        return;
      }

      const imageUrls = await uploadToIPFS(images);
      const videoUrls = await uploadToIPFS(videos);

      await contract.methods
        .createCampaign(
          title,
          desc,
          window.web3.utils.toWei(target, "ether"),
          deadlineTimestamp,
          imageUrls,
          videoUrls
        )
        .send({ from: account });

      alert("✅ Campaign Created!");

      setUploadedImages(imageUrls);
      setUploadedVideos(videoUrls);

      setTitle(""); setDesc(""); setTarget(""); setDeadline("");
      setImages([]); setVideos([]);

    } catch (err) {
      console.error(err);
      alert("❌ Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-container">
      <h2>🚀 Create Campaign</h2>

      <div className="form">
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
        <textarea placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
        <input placeholder="Target (ETH)" value={target} onChange={e => setTarget(e.target.value)} />
        <input type="datetime-local" value={deadline} onChange={e => setDeadline(e.target.value)} />
      </div>

      {/* Images */}
      <div className="upload-section">
        <p>📸 Images (max 10)</p>
        <input type="file" multiple accept="image/*" onChange={handleImages} />

        <div className="preview-grid">
          {images.map((img, i) => (
            <div key={i} className="preview-item">
              <img src={img.preview} alt="" />
              <button onClick={() => removeImage(i)}>✕</button>
            </div>
          ))}
        </div>
      </div>

      {/* Videos */}
      <div className="upload-section">
        <p>🎥 Videos (max 5)</p>
        <input type="file" multiple accept="video/*" onChange={handleVideos} />

        <div className="preview-grid">
          {videos.map((vid, i) => (
            <div key={i} className="preview-item">
              <video src={vid.preview} controls />
              <button onClick={() => removeVideo(i)}>✕</button>
            </div>
          ))}
        </div>
      </div>

      <button className="create-btn" onClick={handleSubmit} disabled={loading}>
        {loading ? "Processing..." : "Create Campaign"}
      </button>

      {/* Uploaded */}
      {uploadedImages.length > 0 && (
        <div className="uploaded">
          <h3>Uploaded Images</h3>
          <div className="preview-grid">
            {uploadedImages.map((url, i) => <img key={i} src={url} alt="" />)}
          </div>
        </div>
      )}

      {uploadedVideos.length > 0 && (
        <div className="uploaded">
          <h3>Uploaded Videos</h3>
          <div className="preview-grid">
            {uploadedVideos.map((url, i) => <video key={i} src={url} controls />)}
          </div>
        </div>
      )}
    </div>
  );
}

export default CreateCampaign;