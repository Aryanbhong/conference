const mongoose = require('mongoose');

const HERO_CATEGORIES = [
  'Student',
  'Research Scholar',
  'Faculty',
  'Industry Professional',
  'Other',
];

const heroSubmissionSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
      maxlength: [100, 'First name cannot exceed 100 characters'],
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true,
      maxlength: [100, 'Last name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: [254, 'Email address is too long'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: [25, 'Phone number is too long'],
    },
    organization: {
      type: String,
      required: [true, 'Organization / Institution is required'],
      trim: true,
      maxlength: [200, 'Organization name cannot exceed 200 characters'],
    },
    category: {
      type: String,
      required: [true, 'Participant category is required'],
      enum: {
        values: HERO_CATEGORIES,
        message: 'Invalid participant category',
      },
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: true },
  }
);

module.exports = mongoose.model('HeroSubmission', heroSubmissionSchema);
module.exports.HERO_CATEGORIES = HERO_CATEGORIES;
