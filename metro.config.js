const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require("uniwind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withUniwindConfig(config, {
  // relative path to your global.css file
  cssEntryFile: "./src/global.css",
  // auto-generated typings
  dtsFile: "./src/uniwind-types.d.ts",
  // keep NativeWind's rem base for visual parity
  polyfills: {
    rem: 14,
  },
});
