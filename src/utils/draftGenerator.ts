type OptionalInputs = {
  liked?: string;
  improve?: string;
  reason?: string;
};

const baseDrafts: Record<number, string[]> = {
  5: [
    "Excellent experience at this store. The service was friendly, and everything was well organized. I would gladly visit again.",
    "A fantastic visit! They had exactly what I needed, and the staff was super helpful. Highly recommended.",
    "Five stars all the way. The store is clean, well-stocked, and the customer service is top-notch."
  ],
  4: [
    "Very nice store with helpful staff and a good overall experience. I enjoyed my visit and would recommend it.",
    "Good experience. The selection is solid, and I found what I was looking for without any issues.",
    "A pleasant visit. Most things were great, and the staff was friendly."
  ],
  3: [
    "It is a nice store overall. My experience was good, with a few areas that could be improved.",
    "Decent experience. It met my basic expectations, though it didn't completely wow me.",
    "Average visit. The store is okay, but there's room for improvement in some areas."
  ],
  2: [
    "The store has potential, but my experience could have been better. I hope the feedback helps improve future visits.",
    "Not the best experience this time. I felt that some aspects of the store were lacking.",
    "A bit disappointed with my visit. Hoping things will be better managed next time."
  ],
  1: [
    "My experience did not meet my expectations. I hope the store can use this feedback to improve.",
    "Unfortunately, I had a poor experience here. I would not recommend it based on this visit.",
    "Very disappointed with the service and the store overall. Needs significant improvement."
  ]
};

export const generateDrafts = (rating: number, inputs?: OptionalInputs): string[] => {
  const drafts = baseDrafts[rating] || baseDrafts[3];
  
  // If no custom inputs, return the base drafts
  if (!inputs?.liked && !inputs?.improve && !inputs?.reason) {
    return drafts;
  }

  // Construct customized drafts based on user inputs
  return drafts.map((draft, index) => {
    let customized = draft;
    
    // Add custom context to the first and second drafts if possible
    if (index === 0 || index === 1) {
      customized = '';
      if (inputs.reason) {
        customized += `I visited for ${inputs.reason}. `;
      } else if (index === 0 && rating >= 4) {
        customized += `I had a great time visiting. `;
      }
      
      customized += draft + ' ';

      if (inputs.liked && rating >= 3) {
        customized += `I especially liked ${inputs.liked}. `;
      }
      
      if (inputs.improve && rating <= 4) {
        customized += `However, I think they could improve on ${inputs.improve}.`;
      }
    }
    
    return customized.trim();
  });
};
