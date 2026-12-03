import {ownerGuides} from '../data/owner-guides';
import {publishedIndustryGuides} from './industry-pages';

export async function publishedGuides() {
  return [
    ...ownerGuides.map(guide => ({...guide, group:'website'})),
    ...(await publishedIndustryGuides()).map(guide => ({
      ...guide, group:guide.backHref, category:'Industry guides', summary:guide.intro,
    })),
  ];
}
