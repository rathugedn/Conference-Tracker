const mongoose = require('mongoose');

const conferenceSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    acronym: { type: String, required: true },
    website: { type: String, default: '' },
    organizer: { type: String, default: '' },
    country: { type: String, default: '' },
    city: { type: String, default: '' },
    venue: { type: String, default: '' },
    researchArea: { type: String, default: '' },
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    abstractDeadline: { type: String, default: '' },
    fullPaperDeadline: { type: String, default: '' },
    acceptanceNotification: { type: String, default: '' },
    cameraReadyDeadline: { type: String, default: '' },
    registrationDeadline: { type: String, default: '' },
    status: { type: String, enum: ['upcoming', 'active', 'completed'], default: 'upcoming' },
    priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
    notes: { type: String, default: '' },
    isFavorite: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Conference', conferenceSchema);
