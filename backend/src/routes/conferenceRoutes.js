const express = require('express');
const {
  getConferences,
  getConferenceById,
  createConference,
  updateConference,
  deleteConference,
  getUpcomingDeadlines,
  getOverdueDeadlines,
} = require('../controllers/conferenceController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getConferences);
router.get('/deadlines/upcoming', getUpcomingDeadlines);
router.get('/deadlines/overdue', getOverdueDeadlines);
router.get('/:id', getConferenceById);
router.post('/', authMiddleware, createConference);
router.put('/:id', authMiddleware, updateConference);
router.delete('/:id', authMiddleware, deleteConference);

module.exports = router;
