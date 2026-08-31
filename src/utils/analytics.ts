type EventName = 
  | 'page_viewed'
  | 'rating_selected'
  | 'draft_regenerated'
  | 'review_copied'
  | 'google_maps_clicked'
  | 'private_feedback_submitted';

export const trackEvent = (eventName: EventName, data?: any) => {
  // In a real app, this would send to Google Analytics, Mixpanel, Plausible, etc.
  // We are logging anonymously to console as a mock for this assignment.
  console.log(`[Analytics Event]: ${eventName}`, data || '');
};
