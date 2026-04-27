export const FEATURE_FLAGS = {
  adsEnabled: false,
} as const;

export function isAdsEnabled(): boolean {
  return FEATURE_FLAGS.adsEnabled;
}
