import * as amplitude from '@amplitude/analytics-react-native';

export type AnalyticsValue = string | number | boolean | null | undefined;
export type AnalyticsProperties = Record<string, AnalyticsValue>;

export const eventNames = {
  addSpotBackToPlacementTapped: 'add_spot_back_to_placement_tapped',
  addSpotCancelTapped: 'add_spot_cancel_tapped',
  addSpotStartTapped: 'add_spot_start_tapped',
  addSpotSubmitted: 'add_spot_submitted',
  addSpotSubmitTapped: 'add_spot_submit_tapped',
  addSpotSuccessAddRatingTapped: 'add_spot_success_add_rating_tapped',
  addSpotSuccessViewOnMapTapped: 'add_spot_success_view_on_map_tapped',
  addSpotTypeSelected: 'add_spot_type_selected',
  addSpotUseLocationTapped: 'add_spot_use_location_tapped',
  buttonTapped: 'button_tapped',
  locationFlagSubmitted: 'location_flag_submitted',
  mapBackTapped: 'map_back_tapped',
  mapRecenterTapped: 'map_recenter_tapped',
  markerTapped: 'marker_tapped',
  nearbyHighlightTapped: 'nearby_highlight_tapped',
  ratingBlockedCooldown: 'rating_blocked_cooldown',
  ratingSubmitted: 'rating_submitted',
  screenViewed: 'screen_viewed',
} as const;

let analyticsReady = false;

export function markAnalyticsReady() {
  if(!__DEV__) {
    analyticsReady = true;
  }
}

export function isAnalyticsReady() {
  return analyticsReady;
}

export const trackEvent = (
  eventName: string,
  eventProperties: AnalyticsProperties = {}
) => {
  if (!analyticsReady) {
    return;
  }

  amplitude.track(eventName, eventProperties);
};

export const trackScreenView = (
  screenName: string,
  eventProperties: AnalyticsProperties = {}
) => {
  trackEvent(eventNames.screenViewed, {
    screen_name: screenName,
    ...eventProperties,
  });
};
