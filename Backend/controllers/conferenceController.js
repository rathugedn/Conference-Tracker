const Conference = require('../models/Conference');

const getConferences = async (req, res) => {
  try {
    const conferences = await Conference.find().sort({ createdAt: -1 });
    res.json(conferences);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createConference = async (req, res) => {
  try {
    const conf = await Conference.create(req.body);
    res.status(201).json(conf);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateConference = async (req, res) => {
  try {
    const updated = await Conference.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteConference = async (req, res) => {
  try {
    await Conference.findByIdAndDelete(req.params.id);
    res.json({ message: 'Conference removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getConferences, createConference, updateConference, deleteConference };
