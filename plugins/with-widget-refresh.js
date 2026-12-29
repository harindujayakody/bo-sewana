const fs = require('fs');
const path = require('path');

const { withDangerousMod } = require('expo/config-plugins');

const HOUR = 3_600_000;

/**
 * Redraws home-screen widgets every hour, so the Poya countdown stays right when the app is not
 * opened. expo-widgets has no option for this on Android. List this plugin before expo-widgets:
 * the plugin listed last writes its files first.
 */
module.exports = (config) =>
  withDangerousMod(config, [
    'android',
    (config) => {
      const dir = path.join(config.modRequest.platformProjectRoot, 'app/src/main/res/xml');
      let changed = 0;
      for (const name of fs.readdirSync(dir)) {
        const file = path.join(dir, name);
        const xml = fs.readFileSync(file, 'utf8');
        const updated = xml.replace(/updatePeriodMillis="\d+"/, `updatePeriodMillis="${HOUR}"`);
        if (updated.includes('<appwidget-provider') && updated.includes(`"${HOUR}"`)) changed++;
        fs.writeFileSync(file, updated);
      }
      if (!changed) throw new Error('with-widget-refresh: no widget found to update');
      return config;
    },
  ]);
