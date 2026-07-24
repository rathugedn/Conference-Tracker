const mongoose = require('mongoose');

const conferenceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Conference name is required'],
      trim: true,
    },
    title: {
      type: String,
      trim: true,
    },
    acronym: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
    website: {
      type: String,
      trim: true,
    },
    topics: [{ type: String, trim: true }],
    submissionDeadlines: [{ type: String, trim: true }],
    notificationDate: {
      type: Date,
    },
    conferenceDate: {
      type: Date,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Conference', conferenceSchema);
