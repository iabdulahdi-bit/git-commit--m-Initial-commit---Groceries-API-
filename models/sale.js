const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
  saleType: { type: String, enum: ["Cash", "Credit"], required: true },

  produceName: String,
  tonnage: Number,
  amountPaid: Number,

  buyerName: String,
  nationalId: String,
  location: String,
  contacts: String,
  amountDue: Number,

  salesAgentName: String,
  dueDate: Date,
  dispatchDate: Date,
  date: Date,
});

module.exports = mongoose.model("Sale", saleSchema);