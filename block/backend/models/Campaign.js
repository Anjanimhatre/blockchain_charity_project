const mongoose = require("mongoose");

const CampaignSchema = new mongoose.Schema({
  title: String,
  description: String,
  goal: Number,
  creator: String,
  deadline: Number,
  amountRaised: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Campaign", CampaignSchema);