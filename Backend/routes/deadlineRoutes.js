const express = require('express');
const router = express.Router();
const { getDeadlines } = require('../controllers/deadlineController');

router.get('/', getDeadlines);

module.exports = router;
