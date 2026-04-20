const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  attendance: { type: Number, required: true },
  marks: { type: Number, required: true },
  assignments: { type: Number, required: true },
  discipline: { type: Number, required: true },
  login: { type: Number, required: true },
  parent: { type: Number, required: true },

  risk: {
    type: String,
    enum: ["LOW", "MEDIUM", "HIGH"]
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Student", studentSchema);