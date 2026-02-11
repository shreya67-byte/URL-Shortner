const Url = require('../models/Url');
const { customAlphabet } = require('nanoid');
const nanoid = customAlphabet('0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', 7);

const createShortCode = (length = 7) => nanoid(length);

const createShortUrl = async ({ originalUrl, customAlias, expiresAt }) => {
  // If custom alias provided, ensure uniqueness
  if (customAlias) {
    const existing = await Url.findOne({ shortCode: customAlias });
    if (existing) throw { status: 409, message: 'Custom alias already in use' };
    const url = new Url({ originalUrl, shortCode: customAlias, expiresAt: expiresAt || null });
    await url.save();
    return url;
  }

  // Prevent creating duplicate short URL for same original (optional behavior)
  const existingOriginal = await Url.findOne({ originalUrl, expiresAt: null });
  if (existingOriginal) return existingOriginal;

  // Create new unique shortCode
  let shortCode;
  let attempts = 0;
  do {
    shortCode = createShortCode();
    const exists = await Url.findOne({ shortCode });
    if (!exists) break;
    attempts++;
  } while (attempts < 5);

  if (!shortCode) throw { status: 500, message: 'Failed to generate unique short code' };

  const url = new Url({ originalUrl, shortCode, expiresAt: expiresAt || null });
  await url.save();
  return url;
};

const findByShortCode = async (shortCode) => {
  return Url.findOne({ shortCode });
};

const incrementClicks = async (urlDoc, { ip, userAgent }) => {
  urlDoc.clicks = (urlDoc.clicks || 0) + 1;
  urlDoc.clicksInfo.push({ ip, userAgent });
  await urlDoc.save();
};

module.exports = { createShortUrl, findByShortCode, incrementClicks };
