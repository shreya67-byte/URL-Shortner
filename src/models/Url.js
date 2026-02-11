const mongoose = require('mongoose');

const ClickSchema = new mongoose.Schema({
  ip: { type: String },
  userAgent: { type: String },
  createdAt: { type: Date, default: Date.now }
}, { _id: false });

const UrlSchema = new mongoose.Schema({
  originalUrl: { type: String, required: true },
  shortCode: { type: String, required: true, unique: true, index: true },
  clicks: { type: Number, default: 0 },
  clicksInfo: { type: [ClickSchema], default: [] },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, default: null }
});

UrlSchema.index({ shortCode: 1 });

module.exports = mongoose.model('Url', UrlSchema);
