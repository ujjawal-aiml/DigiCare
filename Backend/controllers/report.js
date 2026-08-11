const Report = require('../models/reports');

exports.uploadReport = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const { title } = req.body;
    const { path, filename } = req.file;

    const report = new Report({
      name: title || filename,
      url: path,
    });

    await report.save();

    res.status(201).json(report);
  } catch (error) {
    console.error('Error uploading report:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getReports = async (req, res) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });
    res.status(200).json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
