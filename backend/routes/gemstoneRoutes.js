const express = require('express');
const router = express.Router();
const {
  getGemstones,
  getGemstoneById,
  createGemstone,
  updateGemstone,
  deleteGemstone,
} = require('../controllers/gemstoneController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.route('/')
  .get(getGemstones)
  .post(protect, adminOnly, createGemstone);

router.route('/:id')
  .get(getGemstoneById)
  .put(protect, adminOnly, updateGemstone)
  .delete(protect, adminOnly, deleteGemstone);

module.exports = router;
