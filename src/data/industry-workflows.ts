type Step = [label: string, title: string, detail: string, status: string];
interface Workflow {steps: [Step,Step,Step]; question:string; answer:string}
export const workflows:Record<string,Workflow>={
 'industries/restaurant':{
  steps:[['Discover','Dinner near me','Guests see your hours, menu, and reservation link in one place.','Local search'],['Choose a table','Dinner for two','Friday evening · 7:30 pm · Indoor seating','Table request'],['Confirmation','Table for two confirmed','Your guest has the time, address, and reservation details on their phone.','Guest confirmation']],
  question:'What happens when a guest finds us after closing?',answer:'A guest can view the menu and request a reservation online. During the walkthrough, we review how those requests should reach your host or booking system.'},
 'industries/earthwork':{
  steps:[['Find a crew','Site grading near me','A builder finds the grading and excavation services you offer.','Local search'],['Scope the job','Grading estimate request','Site address · Lot size · Target start date','Estimator intake'],['Next step','Arrange a site walk','The estimator has a project brief before contacting the builder.','Estimator follow-up']],
  question:'Can we screen projects before sending someone to the site?',answer:'Use the inquiry to ask for scope, access, and timing. Your estimator can decide which requests warrant a site walk.'},
 'industries/demolition':{
  steps:[['Find a contractor','Commercial interior demolition','A property owner finds your service area and project portfolio.','Project search'],['Collect scope','Interior strip-out','Location · Occupied building · Access hours','Site brief'],['Arrange visit','Site visit requested','The estimator reviews access constraints before offering a time.','Estimator follow-up']],
  question:'Can an inquiry distinguish interior work from a full teardown?',answer:'Collect the structure type, demolition scope, and occupancy up front so the right person can review the request.'},
 'industries/asbestos':{
  steps:[['Find testing','Asbestos testing before renovation','An owner checks your coverage area and inspection credentials.','Local search'],['Request inspection','Pre-renovation inspection','Property type · Site address · Renovation date','Inspection intake'],['Return the call','Inspector callback requested','The office has the property details and the caller’s deadline.','Office follow-up']],
  question:'Who answers technical questions about the site?',answer:'The inquiry gathers project details for your qualified staff. Your inspector handles site-specific advice, testing, and interpretation.'},
 'industries/survey':{
  steps:[['Find a surveyor','Boundary survey near me','An owner sees the survey types and counties you cover.','Local search'],['Identify parcel','Boundary survey request','Parcel address · Survey purpose · Closing date','Parcel intake'],['Review request','Ready for surveyor review','Your office can ask for the deed or plat before preparing a quote.','Quote follow-up']],
  question:'What if the owner does not know which survey they need?',answer:'Ask what they plan to do with the property and when they need the work. Your team can advise on the appropriate survey.'},
 'industries/property-management':{
  steps:[['Find a manager','Rental management in my area','A landlord sees the properties and neighborhoods you serve.','Owner search'],['Identify owner','Management proposal request','Property address · Unit count · Occupancy','Owner inquiry'],['Arrange call','Owner consultation requested','Leasing inquiries and tenant requests can take separate paths.','Management follow-up']],
  question:'Will resident calls get mixed in with owner leads?',answer:'Give residents and prospective owners distinct contact choices. The walkthrough maps each type of request to the right team.'},
 'industries/general-contractors':{
  steps:[['Review work','Contractor for a retail build-out','An owner reviews comparable work in your portfolio.','Project search'],['Share plans','Invitation to bid','Project type · Drawing availability · Bid deadline','Bid intake'],['Qualify bid','Preconstruction review','Your team checks project fit before committing estimating time.','Bid follow-up']],
  question:'Can we qualify the job before pricing it?',answer:'Ask for project type, budget range, and the bid deadline. Those details help the preconstruction team choose its next conversation.'},
 'chiropractor-marketing':{
  steps:[['Find a practice','Chiropractor accepting new patients','A patient checks your location, hours, and first-visit information.','Practice search'],['Choose a visit','New patient appointment','Preferred day · Contact details · Office location','Visit request'],['Follow up','Front desk confirmation','The front desk can confirm the appointment and send arrival instructions.','Patient follow-up']],
  question:'Does the online form need a patient’s medical history?',answer:'A booking inquiry can start with contact details and a preferred time. Your practice handles clinical intake through its usual patient process.'}
};
