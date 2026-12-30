const { withAppBuildGradle } = require('expo/config-plugins');

// Android's 32-bit folder has the longest name: at 240 there is no room left to shorten into.
const FLAG = '-DCMAKE_OBJECT_PATH_MAX=250';

/**
 * Lets Android builds work on Windows. Android's bundled Ninja fails on paths over 260
 * characters, and React Native turns off CMake's own path shortening. This turns it back on.
 */
module.exports = (config) =>
  withAppBuildGradle(config, (gradle) => {
    const { contents } = gradle.modResults;
    if (contents.includes(FLAG)) return gradle;
    const updated = contents.replace(
      /defaultConfig \{\n/,
      `defaultConfig {\n        externalNativeBuild { cmake { arguments "${FLAG}" } }\n`
    );
    if (updated === contents) throw new Error('with-short-object-paths: defaultConfig not found');
    gradle.modResults.contents = updated;
    return gradle;
  });
