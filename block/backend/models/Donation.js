const mongoose = require("mongoose");

const DonationSchema = new mongoose.Schema({
  campaignId: String,
  donor: String,
  amount: Number,
  txHash: String
});

module.exports = mongoose.model("Donation", DonationSchema);