const express = require('express');
const router = express.Router();
const {
  getConferences, createConference, updateConference, deleteConference
} = require('../controllers/conferenceController');

router.get('/', getConferences);
router.post('/', createConference);
router.put('/:id', updateConference);
router.delete('/:id', deleteConference);

module.exports = router;
