const Gemstone = require('../models/Gemstone');

const seedGemstones = async () => {
  try {
    const count = await Gemstone.countDocuments();
    if (count > 0) {
      console.log('Gemstones database already seeded.');
      return;
    }

    const gemstonesData = [
      {
        name: 'Ruby',
        zodiac: 'Aries',
        planet: 'Sun / Mars',
        benefits: [
          'Boosts confidence, authority, and leadership qualities',
          'Improves blood circulation, vitality, and physical energy',
          'Helps overcome obstacles and brings social recognition'
        ],
        instructions: 'Wear on the ring finger of the right hand on a Sunday morning. Set in copper or gold.',
        imageUrl: 'ruby'
      },
      {
        name: 'Emerald',
        zodiac: 'Taurus',
        planet: 'Venus / Mercury',
        benefits: [
          'Enhances communication skills, intellect, and memory',
          'Brings prosperity and growth in business and finance',
          'Improves concentration and balances nervous system energy'
        ],
        instructions: 'Wear on the little finger of the right hand on a Wednesday morning. Set in gold or silver.',
        imageUrl: 'emerald'
      },
      {
        name: 'Pearl',
        zodiac: 'Gemini',
        planet: 'Moon / Mercury',
        benefits: [
          'Calms the mind, controls anger, and reduces mental stress',
          'Improves emotional stability, peace of mind, and clarity',
          'Enhances intuitive power and strengthens maternal bonds'
        ],
        instructions: 'Wear on the little finger of the right hand on a Monday morning. Set in silver.',
        imageUrl: 'pearl'
      },
      {
        name: 'Moonstone',
        zodiac: 'Cancer',
        planet: 'Moon',
        benefits: [
          'Balances emotional rollercoasters and stabilizes mood swings',
          'Enhances intuitive capabilities and creative self-expression',
          'Brings good luck and promotes peaceful sleep'
        ],
        instructions: 'Wear on the little finger of either hand on a Monday evening. Set in silver.',
        imageUrl: 'moonstone'
      },
      {
        name: 'Ruby',
        zodiac: 'Leo',
        planet: 'Sun',
        benefits: [
          'Brings courage, personal power, fame, and royal status',
          'Enhances decision-making skills and willpower',
          'Protects from negative energy and increases vitality'
        ],
        instructions: 'Wear on the ring finger of the right hand on a Sunday morning. Set in gold.',
        imageUrl: 'ruby'
      },
      {
        name: 'Emerald',
        zodiac: 'Virgo',
        planet: 'Mercury',
        benefits: [
          'Accelerates brainpower and sharpens analytical thinking',
          'Brings academic and educational success',
          'Aids in respiratory health and speech coordination'
        ],
        instructions: 'Wear on the little finger of the right hand on a Wednesday morning. Set in gold.',
        imageUrl: 'emerald'
      },
      {
        name: 'Diamond',
        zodiac: 'Libra',
        planet: 'Venus',
        benefits: [
          'Enhances love, romance, charm, and overall beauty',
          'Brings artistic success, luxury, and material prosperity',
          'Promotes mutual understanding and harmony in relationships'
        ],
        instructions: 'Wear on the middle finger of the right hand on a Friday morning. Set in white gold or platinum.',
        imageUrl: 'diamond'
      },
      {
        name: 'Red Coral',
        zodiac: 'Scorpio',
        planet: 'Mars',
        benefits: [
          'Improves courage, physical strength, and self-confidence',
          'Overcomes obstacles, debt, and fear of adversaries',
          'Improves blood circulation and protects against cuts/injuries'
        ],
        instructions: 'Wear on the ring finger of the right hand on a Tuesday morning. Set in copper or gold.',
        imageUrl: 'red_coral'
      },
      {
        name: 'Yellow Sapphire',
        zodiac: 'Sagittarius',
        planet: 'Jupiter',
        benefits: [
          'Brings wisdom, knowledge, wealth, and spiritual growth',
          'Enhances luck, fortune, and academic accomplishments',
          'Promotes happy family life, health, and general wellness'
        ],
        instructions: 'Wear on the index finger of the right hand on a Thursday morning. Set in gold.',
        imageUrl: 'yellow_sapphire'
      },
      {
        name: 'Blue Sapphire',
        zodiac: 'Capricorn',
        planet: 'Saturn',
        benefits: [
          'Brings rapid success, fame, wealth, and path protection',
          'Enhances discipline, focus, patience, and career progress',
          'Clears confusion, negative thoughts, and mental blockages'
        ],
        instructions: 'Wear on the middle finger of the right hand on a Saturday morning. Set in silver, iron, or white gold.',
        imageUrl: 'blue_sapphire'
      },
      {
        name: 'Amethyst',
        zodiac: 'Aquarius',
        planet: 'Saturn / Uranus',
        benefits: [
          'Promotes sobriety, spiritual awareness, and higher wisdom',
          'Calms anxiety, stress, and overactive mental chatter',
          'Enhances sleep quality and shields against psychic attacks'
        ],
        instructions: 'Wear on the middle finger of the right hand on a Saturday evening. Set in silver.',
        imageUrl: 'amethyst'
      },
      {
        name: 'Yellow Sapphire',
        zodiac: 'Pisces',
        planet: 'Jupiter',
        benefits: [
          'Fills life with positive energy, optimism, and clarity',
          'Enhances deep meditation, spiritual connection, and insight',
          'Attracts abundance, financial success, and marital harmony'
        ],
        instructions: 'Wear on the index finger of the right hand on a Thursday morning. Set in gold.',
        imageUrl: 'yellow_sapphire'
      }
    ];

    await Gemstone.insertMany(gemstonesData);
    console.log('Gemstone database successfully seeded with 12 zodiac mappings!');
  } catch (error) {
    console.error(`Error seeding gemstones: ${error.message}`);
  }
};

module.exports = seedGemstones;
