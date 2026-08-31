export const config = {
  storeName: process.env.NEXT_PUBLIC_STORE_NAME || 'Vyani mart',
  googleReviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL || 'https://www.google.com/maps',
  privateFeedbackEndpoint: process.env.NEXT_PUBLIC_PRIVATE_FEEDBACK_ENDPOINT || '/api/feedback',
  logoUrl: '/logo-placeholder.svg', // We'll just use a placeholder image path
  colors: {
    primary: '#0f172a',
    accent: '#3b82f6',
  }
};
