const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// No custom resolver config needed.

module.exports = config;
