import React, { useState } from "react";
import { getContract } from "../utils/contracts";
import { create } from "ipfs-http-client";

const client = create("https://ipfs.infura.io:5001/api/v0");

const CreateCampaign = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [goal, setGoal] = useState("");
  const [duration, setDuration] = useState("");
  const [imageFiles, setImageFiles] = useState([]);
  const [videoFiles, setVideoFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [videoPreviews, setVideoPreviews] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState({ uploaded: 0, total: 0 });

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 10);
    setImageFiles(files);
    setImagePreviews(files.map((f) => URL.createObjectURL(f)));
  };

  const handleVideoChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 5);
    setVideoFiles(files);
    setVideoPreviews(files.map((f) => URL.createObjectURL(f)));
  };

  // Upload files to IPFS with progress
  const uploadFilesToIPFS = async (files) => {
    const urls = [];
    setProgress({ uploaded: 0, total: files.length });
    for (let i = 0; i < files.length; i++) {
      const added = await client.add(files[i]);
      urls.push(`https://ipfs.infura.io/ipfs/${added.path}`);
      setProgress((prev) => ({ ...prev, uploaded: prev.uploaded + 1 }));
    }
    return urls;
  };

  const createCampaign = async () => {
    if (!title || !description || !goal || !duration) {
      alert("Please fill all fields");
      return;
    }

    try {
      setUploading(true);
      setProgress({ uploaded: 0, total: imageFiles.length + videoFiles.length });

      const uploadedImages = await uploadFilesToIPFS(imageFiles);
      const uploadedVideos = await uploadFilesToIPFS(videoFiles);

      const contract = await getContract();
      const tx = await contract.createCampaign(
        title,
        description,
        goal, // in wei
        Math.floor(Date.now() / 1000) + Number(duration), // timestamp
        uploadedImages,
        uploadedVideos
      );
      await tx.wait();

      alert("✅ Campaign created!");

      // Reset form
      setTitle("");
      setDescription("");
      setGoal("");
      setDuration("");
      setImageFiles([]);
      setVideoFiles([]);
      setImagePreviews([]);
      setVideoPreviews([]);
      setProgress({ uploaded: 0, total: 0 });
    } catch (err) {
      console.error(err);
      alert("❌ Failed to create campaign");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h2>Create Campaign</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="Goal (wei)"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />
      <input
        placeholder="Duration (seconds)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />

      <div>
        <label>Images (max 10):</label>
        <input type="file" multiple accept="image/*" onChange={handleImageChange} />
        {imagePreviews.map((url, i) => (
          <img key={i} src={url} alt={`preview-${i}`} width="100" />
        ))}
      </div>

      <div>
        <label>Videos (max 5):</label>
        <input type="file" multiple accept="video/*" onChange={handleVideoChange} />
        {videoPreviews.map((url, i) => (
          <video key={i} src={url} width="200" controls />
        ))}
      </div>

      {uploading && (
        <p>
          Uploading to IPFS: {progress.uploaded}/{progress.total} files
        </p>
      )}

      <button onClick={createCampaign} disabled={uploading}>
        {uploading ? "Uploading & Creating..." : "Create Campaign"}
      </button>
    </div>
  );
};

export default CreateCampaign;