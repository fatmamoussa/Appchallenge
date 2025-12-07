const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String }, // Nouvelle catégorie
  dueDate: { type: Date, required: true }, // date limite
  dateCreated: { type: Date, default: Date.now },
  approved: { type: Boolean, default: false },
  archived: { type: Boolean, default: false }, // pour archiver si date dépassée
  createdBy: { type: String, required: true },
  participants: [{ 
    name: String,
    proof: String,
    dateSubmitted: Date
  }],
});

module.exports = mongoose.model("Challenge", challengeSchema);
