const Conference = require('../models/Conference');

exports.getConferences = async (req, res) => {
  try {
    const conferences = await Conference.find().sort({ createdAt: -1 });
    res.json(conferences);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch conferences' });
  }
};

exports.getConferenceById = async (req, res) => {
  try {
    const conference = await Conference.findById(req.params.id);
    if (!conference) {
      return res.status(404).json({ message: 'Conference not found' });
    }
    res.json(conference);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch conference' });
  }
};

exports.createConference = async (req, res) => {
  try {
    const conference = await Conference.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json(conference);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create conference' });
  }
};

exports.updateConference = async (req, res) => {
  try {
    const conference = await Conference.findById(req.params.id);
    if (!conference) {
      return res.status(404).json({ message: 'Conference not found' });
    }

    const updatedConference = await Conference.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json(updatedConference);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update conference' });
  }
};

exports.deleteConference = async (req, res) => {
  try {
    const conference = await Conference.findById(req.params.id);
    if (!conference) {
      return res.status(404).json({ message: 'Conference not found' });
    }

    await Conference.findByIdAndDelete(req.params.id);
    res.json({ message: 'Conference deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete conference' });
  }
};

const buildDeadlineItems = (conferences) => {
  return conferences.flatMap((conference) => {
    const deadlines = Array.isArray(conference.submissionDeadlines)
      ? conference.submissionDeadlines
      : [];

    const items = deadlines.map((deadline) => {
      const parsedDate = new Date(deadline);
      const now = new Date();
      const diffDays = Math.ceil((parsedDate - now) / (1000 * 60 * 60 * 24));
      return {
        conferenceId: conference._id,
        conferenceTitle: conference.title,
        deadline,
        daysRemaining: diffDays,
      };
    });

    return items;
  });
};

exports.getDeadlineSummary = async (req, res) => {
  try {
    const conferences = await Conference.find();
    const items = buildDeadlineItems(conferences);
    const type = (req.query.type || 'all').toLowerCase();

    const filtered = items.filter((item) => {
      if (type === 'upcoming') return item.daysRemaining >= 0;
      if (type === 'overdue') return item.daysRemaining < 0;
      return true;
    });

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: 'Failed to calculate deadlines' });
  }
};

exports.getUpcomingDeadlines = async (req, res) => {
  req.query.type = 'upcoming';
  return exports.getDeadlineSummary(req, res);
};

exports.getOverdueDeadlines = async (req, res) => {
  req.query.type = 'overdue';
  return exports.getDeadlineSummary(req, res);
};
