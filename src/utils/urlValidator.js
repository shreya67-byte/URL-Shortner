// Lightweight URL validation helper using WHATWG URL
module.exports = function isValidUrl(value) {
  try {
    // Require protocol
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (err) {
    return false;
  }
};
