const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    gemstoneId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Gemstone',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate favorites for same user and gemstone
favoriteSchema.index({ userId: 1, gemstoneId: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
