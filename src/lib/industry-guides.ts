export interface IndustryGuide {
  id: string;
  title: string;
  intro: string;
  example: string;
  image?: string;
  steps: [string, string][];
}

export function industryGuideSlug(industry: string, id: string) {
  return `${industry}-${id}`;
}
