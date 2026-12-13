const express = require('express');
const { body, param, query } = require('express-validator');

const {
  createProofSubmission,
  getProofSubmissions,
  updateProofStatus,
} = require('../controllers/proofController');
const {
  PROOF_CATEGORIES,
  PROOF_STATUSES,
} = require('../models/ProofSubmission');
const upload = require('../middleware/upload');
const { validateRequest, isValidPhone } = require('../middleware/validate');

const router = express.Router();

const proofValidationRules = [
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('Full name is required.')
    .isLength({ max: 150 })
    .withMessage('Full name must be at most 150 characters.'),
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
  body('category')
    .optional()
    .trim()
    .isIn(PROOF_CATEGORIES)
    .withMessage(
      `Category must be one of: ${PROOF_CATEGORIES.join(', ')}.`
    ),
  body('utrNumber')
    .trim()
    .notEmpty()
    .withMessage('UTR / Transaction ID is required.')
    .isLength({ min: 4, max: 100 })
    .withMessage('UTR / Transaction ID must be between 4 and 100 characters.'),
  body('paymentDate')
    .trim()
    .notEmpty()
    .withMessage('Payment date is required.')
    .matches(/^\d{4}-\d{2}-\d{2}$/)
    .withMessage('Payment date must be in YYYY-MM-DD format.')
    .isISO8601({ strict: true })
    .withMessage('Please provide a valid calendar date.'),
  body('amountPaid')
    .notEmpty()
    .withMessage('Amount paid is required.')
    .isFloat({ min: 1 })
    .withMessage('Amount paid must be a positive number.'),
  body('remarks')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Remarks must be at most 1000 characters.'),
];

router.post(
  '/',
  upload.single('proofFile'),
  proofValidationRules,
  validateRequest,
  createProofSubmission
);

router.get(
  '/',
  [
    query('status')
      .optional()
      .isIn(PROOF_STATUSES)
      .withMessage(`Status filter must be one of: ${PROOF_STATUSES.join(', ')}.`),
  ],
  validateRequest,
  getProofSubmissions
);

router.patch(
  '/:id/status',
  [
    param('id').isMongoId().withMessage('Invalid submission ID.'),
    body('status')
      .trim()
      .notEmpty()
      .withMessage('Status is required.')
      .isIn(PROOF_STATUSES)
      .withMessage(`Status must be one of: ${PROOF_STATUSES.join(', ')}.`),
  ],
  validateRequest,
  updateProofStatus
);

module.exports = router;
