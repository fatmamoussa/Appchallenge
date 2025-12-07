const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  proof: { type: String, required: true },
  dateSubmitted: { type: Date, default: Date.now },
  challengeId: { type: mongoose.Schema.Types.ObjectId, ref: "Challenge" },
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "participant"], default: "participant" },
  submissions: [submissionSchema],
});

module.exports = mongoose.model("User", userSchema);
