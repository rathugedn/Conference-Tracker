const Deadline = require('../models/Deadline');

const getDeadlines = async (req, res) => {
  try {
    const deadlines = await Deadline.find().populate('conference');
    res.json(deadlines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDeadlines };
