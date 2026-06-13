const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    userName: {
      type: String,
      required: [true, 'Please add the name of the person for whom recommendation is generated'],
      trim: true,
    },
    dob: {
      type: Date,
      required: [true, 'Please add the birth date'],
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other', 'Prefer not to say', ''],
      default: '',
    },
    zodiac: {
      type: String,
      required: [true, 'Please specify the zodiac sign'],
      trim: true,
    },
    gemstoneId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Gemstone',
      required: true,
    },
    aiExplanation: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Recommendation', recommendationSchema);
