export const automationTool = 'BMON Automation Tool';
export const plans = [
  {key:'website',price:'297',trialSummary:'Preview a homepage designed for your business.'},
  {key:'visibility',price:'997',trialSummary:'Get a plan to grow in local search and earn more AI recommendations.'},
  {key:'agent',price:'497',trialSummary:'Call your custom agent and hear how it answers your customers’ questions.'},
] as const;
export const localVisibilityFeatures = [
  'Local SEO: Help nearby customers find you on Google Search and Maps',
  'AEO: Answer the questions customers ask about your services',
  'GEO: Help AI assistants understand and cite your business',
];

export const features = [
  {group:'Your website', items:['Custom service pages','Monthly website updates','Contact form and booking calendar'], service:'website'},
  {group:'Local search and AI answers', items:[...localVisibilityFeatures,'Google Business Profile updates','Monthly visibility report'], service:'visibility'},
  {group:'Customer follow-up and review management', items:['AI phone answering and website chat','Appointment booking by your agent','Missed-call follow-up','Automated review requests','Review monitoring and replies'], service:'agent'},
];
