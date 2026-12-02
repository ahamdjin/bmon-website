import capture from '../../highlevel/industries/restaurant/owner-original.html?raw';

// Keep the original motion artwork and its local asset paths usable at any industry URL.
export const industryCapture = capture
  .replaceAll('./The AI Platform for Restaurants _ Owner_files/', '/industries/restaurant/The AI Platform for Restaurants _ Owner_files/')
  .replace(/(<img\b[^>]*?)\s+srcset="[^"]*"/gi, '$1');

export function capturedSection(className: string) {
  const marker = industryCapture.indexOf(`class="${className}"`);
  const start = industryCapture.lastIndexOf('<section ', marker);
  const end = industryCapture.indexOf('</section>', marker);
  if (marker < 0 || start < 0 || end < marker) throw new Error(`Missing industry artwork: ${className}`);
  return industryCapture.slice(start, end + '</section>'.length);
}
