const { validationResult } = require('express-validator');
const urlService = require('../services/urlService');
const isValidUrl = require('../utils/urlValidator');

const createShortUrl = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { originalUrl, customAlias, expiresAt } = req.body;
    if (!isValidUrl(originalUrl)) return res.status(400).json({ message: 'Invalid URL' });

    const url = await urlService.createShortUrl({ originalUrl, customAlias, expiresAt });

    const base = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
    return res.status(201).json({
      shortUrl: `${base}/${url.shortCode}`,
      shortCode: url.shortCode,
      originalUrl: url.originalUrl,
      expiresAt: url.expiresAt
    });
  } catch (err) {
    next(err);
  }
};

const redirect = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const urlDoc = await urlService.findByShortCode(shortCode);
    if (!urlDoc) return res.status(404).json({ message: 'Short URL not found' });

    if (urlDoc.expiresAt && urlDoc.expiresAt < new Date()) {
      return res.status(410).json({ message: 'Short URL has expired' });
    }

    await urlService.incrementClicks(urlDoc, { ip: req.ip, userAgent: req.get('User-Agent') });
    return res.redirect(urlDoc.originalUrl);
  } catch (err) {
    next(err);
  }
};

const getStats = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const urlDoc = await urlService.findByShortCode(shortCode);
    if (!urlDoc) return res.status(404).json({ message: 'Short URL not found' });

    return res.json({
      shortCode: urlDoc.shortCode,
      originalUrl: urlDoc.originalUrl,
      clicks: urlDoc.clicks,
      createdAt: urlDoc.createdAt,
      expiresAt: urlDoc.expiresAt,
      clicksInfoCount: urlDoc.clicksInfo.length
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { createShortUrl, redirect, getStats };
