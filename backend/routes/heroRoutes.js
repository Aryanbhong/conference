const express = require('express');
const { body } = require('express-validator');

const {
  createHeroSubmission,
  getHeroSubmissions,
} = require('../controllers/heroController');
const { HERO_CATEGORIES } = require('../models/HeroSubmission');
const { validateRequest, isValidPhone } = require('../middleware/validate');

const router = express.Router();

const heroValidationRules = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('First name is required.')
    .isLength({ max: 100 })
    .withMessage('First name must be at most 100 characters.'),
  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('Last name is required.')
    .isLength({ max: 100 })
    .withMessage('Last name must be at most 100 characters.'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .toLowerCase(),
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required.')
    .custom(isValidPhone)
    .withMessage('Please provide a valid phone number (7 to 15 digits).'),
  body('organization')
    .trim()
    .notEmpty()
    .withMessage('Organization / Institution is required.')
    .isLength({ max: 200 })
    .withMessage('Organization name must be at most 200 characters.'),
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Participant category is required.')
    .isIn(HERO_CATEGORIES)
    .withMessage(
      `Category must be one of: ${HERO_CATEGORIES.join(', ')}.`
    ),
];

router.post('/', heroValidationRules, validateRequest, createHeroSubmission);
router.get('/', getHeroSubmissions);

module.exports = router;
