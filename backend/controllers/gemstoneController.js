const Gemstone = require('../models/Gemstone');

/**
 * @desc    Get all gemstones (with search and filter)
 * @route   GET /api/gemstones
 * @access  Public
 */
const getGemstones = async (req, res, next) => {
  try {
    const { search, zodiac } = req.query;
    let query = {};

    // Filter by zodiac if specified
    if (zodiac) {
      query.zodiac = { $regex: zodiac, $options: 'i' };
    }

    // Filter by name or planet search text
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { planet: { $regex: search, $options: 'i' } },
        { instructions: { $regex: search, $options: 'i' } }
      ];
    }

    const gemstones = await Gemstone.find(query).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: gemstones.length,
      data: gemstones,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single gemstone by ID
 * @route   GET /api/gemstones/:id
 * @access  Public
 */
const getGemstoneById = async (req, res, next) => {
  try {
    const gemstone = await Gemstone.findById(req.params.id);

    if (!gemstone) {
      res.status(404);
      throw new Error('Gemstone not found');
    }

    res.status(200).json({
      success: true,
      data: gemstone,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create new gemstone
 * @route   POST /api/gemstones
 * @access  Private/Admin
 */
const createGemstone = async (req, res, next) => {
  try {
    const { name, zodiac, planet, benefits, instructions, imageUrl } = req.body;

    if (!name || !zodiac || !planet || !benefits || !instructions || !imageUrl) {
      res.status(400);
      throw new Error('Please enter all required fields');
    }

    // Ensure benefits is formatted as array
    const benefitsArray = Array.isArray(benefits)
      ? benefits
      : benefits.split(',').map((b) => b.trim()).filter((b) => b !== '');

    const gemstone = await Gemstone.create({
      name,
      zodiac,
      planet,
      benefits: benefitsArray,
      instructions,
      imageUrl,
    });

    res.status(201).json({
      success: true,
      data: gemstone,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a gemstone
 * @route   PUT /api/gemstones/:id
 * @access  Private/Admin
 */
const updateGemstone = async (req, res, next) => {
  try {
    const gemstone = await Gemstone.findById(req.params.id);

    if (!gemstone) {
      res.status(404);
      throw new Error('Gemstone not found');
    }

    const { name, zodiac, planet, benefits, instructions, imageUrl } = req.body;

    gemstone.name = name || gemstone.name;
    gemstone.zodiac = zodiac || gemstone.zodiac;
    gemstone.planet = planet || gemstone.planet;
    gemstone.instructions = instructions || gemstone.instructions;
    gemstone.imageUrl = imageUrl || gemstone.imageUrl;

    if (benefits) {
      gemstone.benefits = Array.isArray(benefits)
        ? benefits
        : benefits.split(',').map((b) => b.trim()).filter((b) => b !== '');
    }

    const updatedGemstone = await gemstone.save();

    res.status(200).json({
      success: true,
      data: updatedGemstone,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a gemstone
 * @route   DELETE /api/gemstones/:id
 * @access  Private/Admin
 */
const deleteGemstone = async (req, res, next) => {
  try {
    const gemstone = await Gemstone.findById(req.params.id);

    if (!gemstone) {
      res.status(404);
      throw new Error('Gemstone not found');
    }

    await Gemstone.deleteOne({ _id: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Gemstone removed successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGemstones,
  getGemstoneById,
  createGemstone,
  updateGemstone,
  deleteGemstone,
};
