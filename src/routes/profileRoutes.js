const express = require('express');
const { getProfile, updateProfile, uploadResume } = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getProfile);
router.put('/', protect, updateProfile);
router.post('/resume', protect, uploadResume);

module.exports = router;


