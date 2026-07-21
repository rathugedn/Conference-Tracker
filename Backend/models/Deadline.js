const mongoose = require('mongoose');

const deadlineSchema = new mongoose.Schema(
  {
    conference: { type: mongoose.Schema.Types.ObjectId, ref: 'Conference', required: true },
    type: { type: String, required: true },
    date: { type: String, required: true },
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Deadline', deadlineSchema);
