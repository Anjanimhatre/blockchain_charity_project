import React, { useState } from "react";

function CreateCampaignForm({ account, createCampaign }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    target: "",
    deadline: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (!account) {
      alert("Connect wallet first");
      return;
    }

    await createCampaign(form);

    setForm({
      title: "",
      description: "",
      target: "",
      deadline: ""
    });
  };

  return (
    <div className="card">
      <h3>Create Donation Campaign</h3>

      <input name="title" placeholder="Title" onChange={handleChange} />
      
      <textarea name="description" placeholder="Description" onChange={handleChange} />
      
      <input name="target" placeholder="Target (ETH)" onChange={handleChange} />
      
      <input name="deadline" type="datetime-local" onChange={handleChange} />

      <button onClick={submit}>Create Campaign</button>
    </div>
  );
}

export default CreateCampaignForm;