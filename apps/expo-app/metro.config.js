const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// superjson → copy-anything v4 only exposes "exports", not "main"
config.resolver.unstable_enablePackageExports = true;

module.exports = config;
