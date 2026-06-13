const PDFDocument = require('pdfkit');

/**
 * Generates a styled PDF report for a gemstone recommendation.
 * @param {Object} recommendation - The recommendation document (userName, dob, gender, zodiac, aiExplanation)
 * @param {Object} gemstone - The gemstone details (name, planet, benefits, instructions)
 * @param {Stream} writeStream - Writable stream (e.g. res or fs.createWriteStream)
 */
const generateGemstonePDF = (recommendation, gemstone, writeStream) => {
  const doc = new PDFDocument({ margin: 50, size: 'A4' });

  // Pipe to target stream
  doc.pipe(writeStream);

  // Styling Constants
  const primaryColor = '#1e293b'; // Slate 800
  const secondaryColor = '#0f766e'; // Teal 700
  const accentColor = '#b45309'; // Amber 700
  const lightBgColor = '#f8fafc'; // Slate 50
  const textColor = '#334155'; // Slate 700

  // 1. Header Section
  doc
    .fillColor(secondaryColor)
    .font('Helvetica-Bold')
    .fontSize(22)
    .text('GEMSTONE RECOMMENDATION REPORT', { align: 'center' });

  doc
    .fillColor(textColor)
    .font('Helvetica')
    .fontSize(10)
    .text(`Generated on: ${new Date().toLocaleDateString()}`, { align: 'center' })
    .moveDown(1.5);

  // Line separator
  doc
    .strokeColor('#e2e8f0')
    .lineWidth(1)
    .moveTo(50, doc.y)
    .lineTo(545, doc.y)
    .stroke()
    .moveDown(1.5);

  // 2. Personal Birth Details Section
  doc
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .fontSize(14)
    .text('Personal Birth Details', { underline: true })
    .moveDown(0.5);

  const birthDate = new Date(recommendation.dob).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const detailsY = doc.y;
  doc
    .fillColor(textColor)
    .font('Helvetica-Bold')
    .fontSize(11)
    .text('Recipient Name: ', 60, detailsY)
    .font('Helvetica')
    .text(recommendation.userName, 170, detailsY)
    .moveDown(0.3);

  doc
    .font('Helvetica-Bold')
    .text('Date of Birth: ', 60)
    .font('Helvetica')
    .text(birthDate, 170, doc.y - 12) // inline positioning adjustment
    .moveDown(0.3);

  doc
    .font('Helvetica-Bold')
    .text('Zodiac Sign: ', 60)
    .font('Helvetica')
    .text(recommendation.zodiac, 170, doc.y - 12)
    .moveDown(0.3);

  if (recommendation.gender) {
    doc
      .font('Helvetica-Bold')
      .text('Gender: ', 60)
      .font('Helvetica')
      .text(recommendation.gender, 170, doc.y - 12)
      .moveDown(0.3);
  }

  doc.moveDown(1);

  // 3. Recommended Gemstone Section
  const boxTop = doc.y;
  doc
    .rect(50, boxTop, 495, 110)
    .fill(lightBgColor);

  doc
    .fillColor(accentColor)
    .font('Helvetica-Bold')
    .fontSize(16)
    .text(`Recommended Gemstone: ${gemstone.name}`, 70, boxTop + 15);

  doc
    .fillColor(textColor)
    .font('Helvetica-Bold')
    .fontSize(11)
    .text('Ruling Planet: ', 70, boxTop + 45)
    .font('Helvetica')
    .text(gemstone.planet, 160, boxTop + 45);

  doc
    .fillColor(textColor)
    .font('Helvetica-Bold')
    .text('Suitable Zodiac: ', 70, boxTop + 65)
    .font('Helvetica')
    .text(gemstone.zodiac, 160, boxTop + 65);

  doc.y = boxTop + 125; // Reset doc Y after colored background box
  doc.moveDown(1);

  // 4. Astrological Benefits
  doc
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .fontSize(14)
    .text('Key Astrological Benefits', { underline: true })
    .moveDown(0.5);

  doc.font('Helvetica').fontSize(11).fillColor(textColor);
  gemstone.benefits.forEach((benefit) => {
    doc.text(`\u2022  ${benefit}`).moveDown(0.3);
  });

  doc.moveDown(1);

  // 5. Wearing Instructions
  doc
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .fontSize(14)
    .text('Wearing & Ritual Instructions', { underline: true })
    .moveDown(0.5);

  doc
    .font('Helvetica')
    .fontSize(11)
    .fillColor(textColor)
    .text(gemstone.instructions, { align: 'justify', lineGap: 2 })
    .moveDown(1.5);

  // 6. AI Astrological Explanation
  doc
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .fontSize(14)
    .text('AI Astrological Analysis', { underline: true })
    .moveDown(0.5);

  doc
    .font('Helvetica-Oblique')
    .fontSize(10.5)
    .fillColor(textColor)
    .text(recommendation.aiExplanation, { align: 'justify', lineGap: 3 })
    .moveDown(2);

  // Footer Disclaimer
  doc
    .strokeColor('#cbd5e1')
    .lineWidth(0.5)
    .moveTo(50, doc.y)
    .lineTo(545, doc.y)
    .stroke()
    .moveDown(0.8);

  doc
    .fillColor('#94a3b8')
    .font('Helvetica')
    .fontSize(8)
    .text('Disclaimer: Gemstone recommendations are based on traditional Vedic astrology. Results may vary from person to person. Please consult a professional astrologer before wearing any gemstone.', { align: 'center' });

  // Finalize PDF
  doc.end();
};

module.exports = { generateGemstonePDF };
