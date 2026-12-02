type IndustryStory = { headline: string; accent: string; intro: string; alt: string };
export const industryStories: Record<string, IndustryStory> = {
  'industries/restaurant': {
    headline: 'Help nearby diners find you', accent: 'and book a table.',
    intro: 'Bring your menu, reviews, and reservations together so a nearby diner can find a table and book it with you.',
    alt: 'A chef plating a dish in a restaurant kitchen'
  },
  'industries/earthwork': {
    headline: 'Get your crew on', accent: 'the next bid list.',
    intro: 'Show builders the grading and excavation work you take on. Capture the site location and scope before your estimator calls back.',
    alt: 'A steam shovel excavating the Livingstone Channel'
  },
  'industries/asbestos': {
    headline: 'Be the firm they find', accent: 'before work starts.',
    intro: 'Help property owners find your asbestos testing services, check your credentials, and request an inspection before renovation begins.',
    alt: 'Asbestos inspection work'
  },
  'industries/demolition': {
    headline: 'Turn project searches', accent: 'into site visits.',
    intro: 'Show owners the demolition jobs you handle and collect the address, structure type, and timeline with each estimate request.',
    alt: 'Heavy equipment on a demolition site'
  },
  'industries/survey': {
    headline: 'Bring the next survey', accent: 'to your desk.',
    intro: 'Help owners and developers request the right survey. Start the conversation with a parcel address, a deadline, and the work they need.',
    alt: 'A survey crew beside the Moyie River with a transit'
  },
  'industries/property-management': {
    headline: 'Meet the owners behind', accent: 'your next doors.',
    intro: 'Show landlords where you manage properties and what your team handles. Give owner inquiries their own path alongside tenant calls.',
    alt: 'A property management professional at work'
  },
  'industries/general-contractors': {
    headline: 'Put your past builds', accent: 'to work.',
    intro: 'Help owners see the projects you build best. Give them a clear way to share plans, budgets, and bid deadlines with your team.',
    alt: 'General contracting work on a construction site'
  },
  'chiropractor-marketing': {
    headline: 'Make the first visit', accent: 'easier to book.',
    intro: 'Help local patients find your practice, understand what to expect on their first visit, and reach your front desk.',
    alt: 'A chiropractic practice'
  }
};
