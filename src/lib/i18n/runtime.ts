import checks from '../../components/audit/pagelyt/checks.json';

// Only these strings are needed after the initial static render.
export function interactiveCopy(path: string) {
  const common = ['Open menu','Close menu'];
  if (path === '/') return [...common,'Previous success story','Next success story','Close testimonial','Read the testimonial on BMON'];
  if (path === '/welcome/') return [...common,'Choose a time for your BMON call'];
  if (path.startsWith('/guides/')) return [...common,'Copied','Select Copy to copy the prompt.'];
  if (path === '/audit/') return [...common,'Reset','Mark fixed','{count} to fix','More on {name}','Sample {name} result',
    ...Object.values(checks).flatMap(check=>[check.lead,...check.checks,check.stat,check.finding])];
  if (path === '/results/') return ['September 2025','of AI answers','the May average','the week the first page went live',"the program\'s first week",'the December average','the week of 7 June','the week the work began','AI visibility'];
  return common;
}
