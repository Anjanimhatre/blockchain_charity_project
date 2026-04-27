const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Campaign = require("./models/Campaign");
const Donation = require("./models/Donation");

const app = express();

app.use(cors());
app.use(express.json());

/* MongoDB Connection */

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

/* Test route */

app.get("/", (req, res) => {
  res.send("Donation Backend Running");
});

/* Create campaign */

app.post("/campaign", async (req, res) => {
  try {

    const { title, description, goal, creator, deadline } = req.body;

    const campaign = new Campaign({
      title,
      description,
      goal,
      creator,
      deadline
    });

    await campaign.save();

    res.json(campaign);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* Get campaigns */

app.get("/campaigns", async (req, res) => {

  const campaigns = await Campaign.find();

  res.json(campaigns);

});

/* Record donation */

app.post("/donate", async (req, res) => {

  try {

    const { campaignId, donor, amount, txHash } = req.body;

    const donation = new Donation({
      campaignId,
      donor,
      amount,
      txHash
    });

    await donation.save();

    await Campaign.findByIdAndUpdate(
      campaignId,
      { $inc: { amountRaised: amount } }
    );

    res.json({
      message: "Donation recorded"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});

/* Get donations for campaign */

app.get("/donations/:campaignId", async (req, res) => {

  const donations = await Donation.find({
    campaignId: req.params.campaignId
  });

  res.json(donations);

});

app.listen(process.env.PORT || 5000, () => {
  console.log("Backend running on port 5000");
});