const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const urlController = require('../controllers/urlController');

const validateCreate = [
  body('originalUrl').notEmpty().withMessage('originalUrl is required'),
  body('originalUrl').isURL({ require_protocol: true }).withMessage('originalUrl must be a valid URL'),
  body('customAlias').optional().isAlphanumeric().isLength({ min: 3, max: 30 }).withMessage('customAlias must be 3-30 alphanumeric chars'),
  body('expiresAt').optional().isISO8601().toDate().withMessage('expiresAt must be a valid ISO date')
];

router.post('/shorten', validateCreate, urlController.createShortUrl);
router.get('/stats/:shortCode', urlController.getStats);

module.exports = router;
