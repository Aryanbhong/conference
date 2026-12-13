const fs = require('fs');
const multer = require('multer');

/**
 * Remove an uploaded file from disk if a request fails after Multer saves it.
 */
const cleanupUploadedFile = (file) => {
  if (!file || !file.path) return;

  fs.unlink(file.path, (err) => {
    if (err && err.code !== 'ENOENT') {
      console.error('Failed to clean up uploaded file:', err.message);
    }
  });
};

/**
 * 404 handler for unmatched routes.
 */
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    data: null,
  });
};

/**
 * Central Express error handler returning { success, message, data }.
 */
const errorHandler = (err, req, res, _next) => {
  if (req.file) {
    cleanupUploadedFile(req.file);
  }

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  const data = err.data || null;

  if (err instanceof multer.MulterError) {
    statusCode = 400;
    if (err.code === 'LIMIT_FILE_SIZE') {
      message = 'File size must not exceed 5 MB.';
    } else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      message = 'Unexpected file field. Upload the file under "proofFile".';
    } else {
      message = err.message;
    }
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(', ');
  } else if (err.code === 11000) {
    statusCode = 409;
    const duplicateField = Object.keys(err.keyPattern || {})[0] || 'field';
    message =
      duplicateField === 'email'
        ? 'This email address has already been submitted.'
        : `Duplicate value for ${duplicateField}.`;
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  } else if (err.message === 'Not allowed by CORS') {
    statusCode = 403;
  }

  if (statusCode >= 500) {
    console.error('Server error:', err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    data,
  });
};

module.exports = {
  cleanupUploadedFile,
  notFoundHandler,
  errorHandler,
};
