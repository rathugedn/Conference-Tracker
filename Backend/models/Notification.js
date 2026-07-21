const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    conference: { type: mongoose.Schema.Types.ObjectId, ref: 'Conference' },
    title: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    type: { type: String, enum: ['deadline', 'acceptance', 'info', 'warning'], default: 'info' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', notificationSchema);
