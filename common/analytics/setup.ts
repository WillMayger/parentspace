import * as amplitude from '@amplitude/analytics-react-native';
import { SessionReplayPlugin } from '@amplitude/plugin-session-replay-react-native';
import { markAnalyticsReady } from './tracking';

const KEY = '07d92d0502650c5cd7e696342f8ff167';
let initPromise: Promise<void> | null = null;

export const initAmplitude = async () => {
  if (initPromise) {
    return initPromise;
  }

  initPromise = (async () => {
    await amplitude.init(KEY).promise;
    await amplitude.add(new SessionReplayPlugin()).promise;
    markAnalyticsReady();
  })();

  return initPromise;
};
