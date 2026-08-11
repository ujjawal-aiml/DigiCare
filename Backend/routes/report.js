const express = require('express');
const router = express.Router();
const { uploadReport, getReports } = require('../controllers/report');
const multer = require('multer');
const { storage } = require('../utils/cloudinary');

const upload = multer({ storage });

// Using 'file' as the field name, consistent with Frontend
router.post('/upload_report', upload.single('file'), uploadReport);
router.get('/get_reports', getReports);

module.exports = router;
