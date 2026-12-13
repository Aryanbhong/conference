const HeroSubmission = require('../models/HeroSubmission');

/**
 * POST /api/hero-submissions
 * Store brochure modal registration/enquiry submission (unique by email).
 */
const createHeroSubmission = async (req, res, next) => {
  try {
    const { firstName, lastName, email, phone, organization, category } =
      req.body;

    const normalizedEmail = email.trim().toLowerCase();

    const existing = await HeroSubmission.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'This email address has already been registered.',
        data: null,
      });
    }

    const submission = await HeroSubmission.create({
      firstName,
      lastName,
      email: normalizedEmail,
      phone,
      organization,
      category,
    });

    return res.status(201).json({
      success: true,
      message: 'Registration saved successfully.',
      data: submission,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/hero-submissions
 * Admin endpoint to list all hero modal submissions, newest first.
 */
const getHeroSubmissions = async (_req, res, next) => {
  try {
    const submissions = await HeroSubmission.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: 'Hero submissions retrieved successfully.',
      data: submissions,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createHeroSubmission,
  getHeroSubmissions,
};
