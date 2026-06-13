const User = require('../models/User');
const Gemstone = require('../models/Gemstone');
const Recommendation = require('../models/Recommendation');
const Favorite = require('../models/Favorite');

/**
 * @desc    Get Admin Dashboard Stats & Analytics
 * @route   GET /api/admin/stats
 * @access  Private/Admin
 */
const getDashboardStats = async (req, res, next) => {
  try {
    // 1. Fetch core counts
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalAdmins = await User.countDocuments({ role: 'admin' });
    const totalGemstones = await Gemstone.countDocuments();
    const totalRecommendations = await Recommendation.countDocuments();

    // 2. Aggregate recommendations by zodiac sign
    const recommendationsByZodiac = await Recommendation.aggregate([
      {
        $group: {
          _id: '$zodiac',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
    ]);

    // 3. Aggregate most recommended gemstones (Top Gemstones)
    const topGemstones = await Recommendation.aggregate([
      {
        $group: {
          _id: '$gemstoneId',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'gemstones',
          localField: '_id',
          foreignField: '_id',
          as: 'gemstoneInfo',
        },
      },
      { $unwind: { path: '$gemstoneInfo', preserveNullAndEmptyArrays: true } },
      {
        $project: {
          _id: 1,
          count: 1,
          name: { $ifNull: ['$gemstoneInfo.name', 'Unknown'] },
          planet: { $ifNull: ['$gemstoneInfo.planet', 'Unknown'] },
          zodiac: { $ifNull: ['$gemstoneInfo.zodiac', 'Unknown'] },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        summary: {
          totalUsers,
          totalAdmins,
          totalGemstones,
          totalRecommendations,
        },
        recommendationsByZodiac,
        topGemstones,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all users
 * @route   GET /api/admin/users
 * @access  Private/Admin
 */
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete user
 * @route   DELETE /api/admin/users/:id
 * @access  Private/Admin
 */
const deleteUser = async (req, res, next) => {
  try {
    const userIdToDelete = req.params.id;

    // Safeguard: Prevent deleting yourself
    if (req.user._id.toString() === userIdToDelete) {
      res.status(400);
      throw new Error('You cannot delete your own admin account');
    }

    const user = await User.findById(userIdToDelete);

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    // Delete user's associated data
    await Favorite.deleteMany({ userId: userIdToDelete });
    await Recommendation.deleteMany({ userId: userIdToDelete });
    
    // Delete the user
    await User.deleteOne({ _id: userIdToDelete });

    res.status(200).json({
      success: true,
      message: 'User and all their history/favorites deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getUsers,
  deleteUser,
};
