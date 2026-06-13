const express = require('express');
const router = express.Router();
const {
  createRecommendation,
  getHistory,
  getRecommendationById,
  toggleFavorite,
  getFavorites,
  downloadReport,
  emailReport,
} = require('../controllers/recommendationController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // Secure all recommendation routes

router.post('/', createRecommendation);
router.get('/history', getHistory);
router.get('/favorites', getFavorites);
router.post('/favorites/toggle', toggleFavorite);
router.get('/:id', getRecommendationById);
router.get('/:id/pdf', downloadReport);
router.post('/:id/email', emailReport);

module.exports = router;
