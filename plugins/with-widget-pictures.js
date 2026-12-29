const fs = require('fs');
const path = require('path');

const { withDangerousMod } = require('expo/config-plugins');

/** Widgets are drawn outside the app and can only use pictures built in as Android drawables. */
module.exports = (config) =>
  withDangerousMod(config, [
    'android',
    (config) => {
      const { projectRoot, platformProjectRoot } = config.modRequest;
      fs.cpSync(
        path.join(projectRoot, 'assets/widget'),
        path.join(platformProjectRoot, 'app/src/main/res/drawable-nodpi'),
        { recursive: true }
      );
      return config;
    },
  ]);
