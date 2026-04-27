import React, { useState } from "react";

function CreateCampaignForm({ account, createCampaign }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    target: "",
    deadline: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (!account) {
      alert("Connect wallet first");
      return;
    }

    // ✅ VALIDATION
    if (!form.title || !form.description || !form.target || !form.deadline) {
      alert("All fields are required");
      return;
    }

    if (Number(form.target) <= 0) {
      alert("Target must be greater than 0");
      return;
    }

    const deadlineDate = new Date(form.deadline);

    if (isNaN(deadlineDate.getTime())) {
      alert("Invalid deadline");
      return;
    }
if (deadlineDate <= new Date()) {
  alert("Deadline must be in the future");
  return;
}
    try {
      setLoading(true);

      await createCampaign(form);

      alert("Campaign Created!");

      // ✅ RESET FORM
      setForm({
        title: "",
        description: "",
        target: "",
        deadline: ""
      });

    } catch (err) {
      console.error(err);
      alert("Failed to create campaign");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="card"
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px"
      }}
    >
      <h3>Create Campaign</h3>

      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <input
        name="target"
        type="number"
        step="0.01"
        placeholder="Target (ETH)"
        value={form.target}
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <input
        name="deadline"
        type="datetime-local"
        value={form.deadline}
        onChange={handleChange}
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <button onClick={submit} disabled={loading}>
        {loading ? "Creating..." : "Create Campaign"}
      </button>
    </div>
  );
}

export default CreateCampaignForm;