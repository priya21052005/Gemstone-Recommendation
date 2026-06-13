const Recommendation = require('../models/Recommendation');
const Gemstone = require('../models/Gemstone');
const Favorite = require('../models/Favorite');
const { generateGemstonePDF } = require('../utils/pdfGenerator');
const { sendEmail } = require('../utils/emailSender');
const stream = require('stream');

/**
 * Generate a personalized astrological explanation (AI-like) based on user birth inputs
 */
const generateAstrologyExplanation = (name, zodiac, dob, gender, gemstoneName, planet) => {
  const dateObj = new Date(dob);
  const birthYear = dateObj.getFullYear();
  const birthMonth = dateObj.toLocaleString('en-US', { month: 'long' });
  const birthDay = dateObj.getDate();

  const intro = `Dear ${name}, looking at your birth details of ${birthMonth} ${birthDay}, ${birthYear}, you were born under the celestial sign of ${zodiac}, which is directly influenced by the planetary vibrations of ${planet}. In Vedic astrology, this cosmic placement creates a unique energetic blueprint.`;

  const signSpecifics = {
    Aries: `As an Aries, your energetic body is ruled by Mars, manifesting as intense ambition, courage, and pioneering zeal. However, this fiery nature can sometimes lead to mental exhaustion, impatience, or hasty decisions. Your recommendation, the Ruby (Manikya), is the gemstone of the Sun. It acts as a stellar lens, channeling solar life-force directly into your core. It balances your Martian fire with Solar wisdom, amplifying your natural leadership capabilities while protecting you from burn-out.`,
    Taurus: `As a Taurus, your life is governed by Venus, the planet of beauty, stability, and abundance. While you possess incredible resilience and aesthetic grace, you can occasionally struggle with stubbornness or fear of change. The Emerald (Panna), ruled by Mercury, is recommended for you to stimulate your cognitive functions, improve communication, and balance Venusian energies with intellectual clarity, paving the way for consistent material and personal growth.`,
    Gemini: `As a Gemini, you are ruled by Mercury, the cosmic messenger. This blesses you with superb agility, curiosity, and multi-tasking skills, but can lead to chronic anxiety, indecisiveness, and scattered focus. The Pearl (Moti), ruled by the Moon, is recommended to quiet your overactive mind. The Pearl acts as a cooling emotional anchor, bridging your Mercurial intellect with lunar peace, boosting emotional stability, memory, and concentration.`,
    Cancer: `As a Cancerian, your ruling planet is the Moon itself, rendering you deeply empathetic, intuitive, and highly creative. The shadow side of this lunar connection is vulnerability to mood swings, emotional absorbency of others' stress, and insecurity. Moonstone is your cosmic shield. Ruled by the Moon, it stabilizes your emotional tides, heals ancestral blockages, and allows you to channel your deep emotional sensitivity into powerful artistic and creative outlets.`,
    Leo: `As a Leo, your celestial ruler is the Sun, representing authority, the soul, and vitality. You have a natural warmth and magnetic presence, but can experience ego clashes, pride, or physical vitality drains. The Ruby (Manikya) is your supreme stone. Ruled by the Sun, it aligns perfectly with your solar core, magnifying your natural charisma, shielding your aura, and bringing physical strength, self-esteem, and professional success.`,
    Virgo: `As a Virgo, you are ruled by Mercury, giving you an analytical, precise, and service-oriented mind. Your challenge is a tendency towards perfectionism, self-criticism, and nervous worry. The Emerald (Panna) is your ideal stone. Ruled by Mercury, it calms your nervous system, refines your expression, and converts anxious overthinking into productive, focused, and lucrative outcomes.`,
    Libra: `As a Libra, you are ruled by Venus, the planet of partnership, justice, and art. You seek absolute balance, which can lead to decision paralysis and putting others before yourself. The Diamond (Heera) is your planetary talisman. Ruled by Venus, it amplifies your personal magnetism, removes negative blockages from your creative path, and brings luxury, marital bliss, and robust health.`,
    Scorpio: `As a Scorpio, you are ruled by Mars (and co-ruled by Pluto), giving you intense passion, magnetism, and transformative power. This intensity can sometimes manifest as resentment, secrecy, or internal battles. Red Coral (Moonga), ruled by Mars, is recommended to channel your immense emotional energy into constructive action, boosting physical courage, stamina, and shielding you from negative psychic forces.`,
    Sagittarius: `As a Sagittarian, your ruling planet is Jupiter, the great benefic. You are blessed with optimism, a love of truth, and philosophical depth. Sometimes, this can lead to over-optimism, recklessness, or lack of grounding. Yellow Sapphire (Pukhraj), the gemstone of Jupiter, is your ultimate guide. It channels wisdom, wealth, and spiritual growth, converting your philosophical ideas into tangible success and protecting your physical health.`,
    Capricorn: `As a Capricorn, your ruler is Saturn, the taskmaster. This endows you with discipline, realism, and a strong work ethic, but can also bring pessimism, delays, and feelings of heavy burden. Blue Sapphire (Neelam), ruled by Saturn, is a fast-acting powerhouse. It aligns with your disciplined nature, clears confusion, removes career blockages, and converts Saturnian challenges into rapid opportunities and prosperity.`,
    Aquarius: `As an Aquarian, you are ruled by Saturn (and co-ruled by Uranus), granting you humanitarian vision, originality, and intellectual independence. You can sometimes feel detached, misunderstood, or lonely. Amethyst (Jamunia) is your spiritual catalyst. Ruled by Saturn, it grounds your progressive thoughts, calms mental stress, opens your third eye, and connects you to community support and spiritual wisdom.`,
    Pisces: `As a Pisces, you are ruled by Jupiter (and co-ruled by Neptune), making you imaginative, spiritual, and self-sacrificing. You can struggle with escapism, lack of boundaries, and being easily overwhelmed. Yellow Sapphire (Pukhraj), ruled by Jupiter, brings structural clarity to your creative visions. It strengthens your judgment, attracts financial stability, protects your health, and ensures you manifest your dreams in the physical world.`
  };

  const body = signSpecifics[zodiac] || `As a native of ${zodiac}, your astrological chart aligns with the energies of the gemstone ${gemstoneName}. This stone will help balance your positive qualities, remove negative planetary influences, and pave the way for success, happiness, and peace in your life.`;

  const conclusion = ` For optimal results, please follow the wearing instructions carefully. Wear this gemstone with positive intentions, ideally after performing the initial purification ritual on the designated weekday morning.`;

  return `${intro} ${body}${conclusion}`;
};

/**
 * @desc    Create a gemstone recommendation
 * @route   POST /api/recommendations
 * @access  Private
 */
const createRecommendation = async (req, res, next) => {
  try {
    const { userName, dob, zodiac, gender } = req.body;

    if (!userName || !dob || !zodiac) {
      res.status(400);
      throw new Error('Please enter name, birth date, and zodiac sign');
    }

    // Find the gemstone matching the zodiac sign
    const gemstone = await Gemstone.findOne({ zodiac });

    if (!gemstone) {
      res.status(404);
      throw new Error(`No gemstone found for zodiac sign: ${zodiac}. Please ensure seed data is loaded.`);
    }

    // Generate custom astrology explanation
    const aiExplanation = generateAstrologyExplanation(
      userName,
      zodiac,
      dob,
      gender || '',
      gemstone.name,
      gemstone.planet
    );

    // Save recommendation to database
    const recommendation = await Recommendation.create({
      userId: req.user._id,
      userName,
      dob,
      gender: gender || '',
      zodiac,
      gemstoneId: gemstone._id,
      aiExplanation,
    });

    res.status(201).json({
      success: true,
      data: {
        recommendation,
        gemstone,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user recommendation history
 * @route   GET /api/recommendations/history
 * @access  Private
 */
const getHistory = async (req, res, next) => {
  try {
    const history = await Recommendation.find({ userId: req.user._id })
      .populate('gemstoneId')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single recommendation details
 * @route   GET /api/recommendations/:id
 * @access  Private
 */
const getRecommendationById = async (req, res, next) => {
  try {
    const recommendation = await Recommendation.findById(req.params.id).populate('gemstoneId');

    if (!recommendation) {
      res.status(404);
      throw new Error('Recommendation not found');
    }

    // Ensure user owns this recommendation
    if (recommendation.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to view this recommendation');
    }

    res.status(200).json({
      success: true,
      data: recommendation,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle favorite status of a gemstone
 * @route   POST /api/recommendations/favorites/toggle
 * @access  Private
 */
const toggleFavorite = async (req, res, next) => {
  try {
    const { gemstoneId } = req.body;

    if (!gemstoneId) {
      res.status(400);
      throw new Error('Gemstone ID is required');
    }

    // Check if gemstone exists
    const gemstone = await Gemstone.findById(gemstoneId);
    if (!gemstone) {
      res.status(404);
      throw new Error('Gemstone not found');
    }

    // Check if favorite exists
    const existingFavorite = await Favorite.findOne({
      userId: req.user._id,
      gemstoneId,
    });

    if (existingFavorite) {
      // Remove favorite
      await Favorite.deleteOne({ _id: existingFavorite._id });
      res.status(200).json({
        success: true,
        isFavorite: false,
        message: 'Removed from favorites',
      });
    } else {
      // Add favorite
      await Favorite.create({
        userId: req.user._id,
        gemstoneId,
      });
      res.status(200).json({
        success: true,
        isFavorite: true,
        message: 'Saved to favorites',
      });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user favorite gemstones
 * @route   GET /api/recommendations/favorites
 * @access  Private
 */
const getFavorites = async (req, res, next) => {
  try {
    const favorites = await Favorite.find({ userId: req.user._id }).populate('gemstoneId');

    res.status(200).json({
      success: true,
      count: favorites.length,
      data: favorites.map((f) => f.gemstoneId).filter((g) => g !== null), // map to gemstone items
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Download PDF Report
 * @route   GET /api/recommendations/:id/pdf
 * @access  Private
 */
const downloadReport = async (req, res, next) => {
  try {
    const recommendation = await Recommendation.findById(req.params.id);

    if (!recommendation) {
      res.status(404);
      throw new Error('Recommendation not found');
    }

    // Check ownership or admin status
    if (recommendation.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to access this report');
    }

    const gemstone = await Gemstone.findById(recommendation.gemstoneId);
    if (!gemstone) {
      res.status(404);
      throw new Error('Gemstone associated with this recommendation not found');
    }

    // Set response headers
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=Gemstone_Recommendation_${recommendation.userName.replace(/\s+/g, '_')}.pdf`
    );

    // Generate and stream PDF
    generateGemstonePDF(recommendation, gemstone, res);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Email PDF Report to user
 * @route   POST /api/recommendations/:id/email
 * @access  Private
 */
const emailReport = async (req, res, next) => {
  try {
    const recommendation = await Recommendation.findById(req.params.id);

    if (!recommendation) {
      res.status(404);
      throw new Error('Recommendation not found');
    }

    // Check ownership
    if (recommendation.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to access this report');
    }

    const gemstone = await Gemstone.findById(recommendation.gemstoneId);
    if (!gemstone) {
      res.status(404);
      throw new Error('Gemstone associated with this recommendation not found');
    }

    // Generate PDF to buffer in memory
    const doc = new PDFDocument({ margin: 50, size: 'A4' });
    const buffers = [];
    doc.on('data', buffers.push.bind(buffers));
    
    // We wrap generator in a promise to wait for completion
    const pdfPromise = new Promise((resolve, reject) => {
      doc.on('end', () => {
        resolve(Buffer.concat(buffers));
      });
      doc.on('error', (err) => {
        reject(err);
      });
    });

    // Run styling inside PDFkit (identical to utility code but inside local doc stream)
    generateGemstonePDF(recommendation, gemstone, doc);

    const pdfBuffer = await pdfPromise;

    // Send Email
    const emailResult = await sendEmail({
      to: req.user.email,
      subject: `Your Astrological Gemstone Report for ${gemstone.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #0f766e; text-align: center;">Gemstone Recommendation Report</h2>
          <p>Hello ${req.user.name},</p>
          <p>Thank you for using the <strong>Gemstone Recommendation App</strong>. We have generated your personalized gemstone profile based on your birth details.</p>
          
          <div style="background-color: #f8fafc; padding: 15px; border-radius: 6px; margin: 20px 0;">
            <p style="margin: 5px 0;"><strong>Recommended Gemstone:</strong> ${gemstone.name}</p>
            <p style="margin: 5px 0;"><strong>Ruling Planet:</strong> ${gemstone.planet}</p>
            <p style="margin: 5px 0;"><strong>Zodiac Sign:</strong> ${recommendation.zodiac}</p>
          </div>
          
          <p>We have attached your complete detailed PDF report to this email, which includes:</p>
          <ul>
            <li>Personal birth details and astrological analysis</li>
            <li>Detailed physical and emotional benefits</li>
            <li>Specific wearing instructions, metal settings, and ritual procedures</li>
            <li>Personalized cosmic vibration alignment explanation</li>
          </ul>
          
          <p style="margin-top: 30px; font-size: 12px; color: #64748b; text-align: center;">
            This email was sent automatically. Please do not reply directly.
          </p>
        </div>
      `,
      attachments: [
        {
          filename: `Gemstone_Report_${gemstone.name}.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf',
        },
      ],
    });

    if (emailResult.success) {
      res.status(200).json({
        success: true,
        message: `Report successfully emailed to ${req.user.email}`,
      });
    } else {
      res.status(500).json({
        success: false,
        message: `Failed to email report: ${emailResult.message}`,
      });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRecommendation,
  getHistory,
  getRecommendationById,
  toggleFavorite,
  getFavorites,
  downloadReport,
  emailReport,
};
