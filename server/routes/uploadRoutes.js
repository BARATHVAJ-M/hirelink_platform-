const express = require('express');
const router = express.Router();
const upload = require('../middlewares/uploadMiddleware');
const { protect } = require('../middlewares/authMiddleware');

router.post('/profile', protect, upload.single('profileImage'), (req, res) => {
  res.json({
    message: 'Profile image uploaded successfully',
    filePath: `/${req.file.path.replace(/\\/g, '/')}`,
  });
});

router.post('/aadhaar', upload.single('aadhaarImage'), (req, res) => {
  res.json({
    message: 'Aadhaar image uploaded successfully',
    filePath: `/${req.file.path.replace(/\\/g, '/')}`,
  });
});

router.post('/workproof', protect, upload.single('workProofImage'), (req, res) => {
  res.json({
    message: 'Work proof image uploaded successfully',
    filePath: `/${req.file.path.replace(/\\/g, '/')}`,
  });
});

module.exports = router;
