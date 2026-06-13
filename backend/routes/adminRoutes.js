const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getUsers,
  deleteUser,
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.use(protect);
router.use(adminOnly); // Secure all admin routes to Admin role only

router.get('/stats', getDashboardStats);
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);

module.exports = router;
