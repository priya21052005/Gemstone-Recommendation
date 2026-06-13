const mongoose = require('mongoose');

const gemstoneSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a gemstone name'],
      trim: true,
    },
    zodiac: {
      type: String,
      required: [true, 'Please specify the suitable zodiac sign'],
      trim: true,
    },
    planet: {
      type: String,
      required: [true, 'Please specify the ruling planet'],
      trim: true,
    },
    benefits: {
      type: [String],
      required: [true, 'Please add at least one benefit'],
    },
    instructions: {
      type: String,
      required: [true, 'Please add wearing instructions'],
      trim: true,
    },
    imageUrl: {
      type: String,
      required: [true, 'Please add a gemstone image URL or identifier'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Gemstone', gemstoneSchema);
