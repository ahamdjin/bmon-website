export const plans = [
  {key:'website',price:'497',description:'A website that turns visits into inquiries.'},
  {key:'visibility',price:'1,497',description:'A website and monthly help getting found in local search.'},
  {key:'agent',price:'1,997',description:'Local visibility plus an agent to answer and follow up.'},
] as const;
export const localVisibilityFeatures = [
  'Local SEO: Help nearby customers find you on Google Search and Maps',
  'AEO: Answer the questions customers ask about your services',
  'GEO: Help AI assistants understand and cite your business',
];

export const features = [
  {group:'Your website', items:['Custom service pages','Monthly website updates','Contact form and booking calendar'], startsAt:0},
  {group:'Local search, AI answers and reviews', items:[...localVisibilityFeatures,'Google Business Profile updates','Review requests, monitoring and replies','Monthly visibility report'], startsAt:1},
  {group:'Customer follow-up', items:['AI phone answering and website chat','Appointment booking by your agent','Missed-call follow-up'], startsAt:2},
];
