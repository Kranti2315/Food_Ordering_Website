// models/feedback.js
const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
    rating: Number,
    feedback: String,
    email: String,
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Feedback", feedbackSchema);

