export type Locale = 'en' | 'ko' | 'zh';
export interface Review { name: string; role: string; quote: string; photo: string; rating?: number | null; }
export interface StorySection {
  title: string; lead: string[]; points: string[];
  cards: { title: string; text: string; points: string[] }[];
}
export interface Offer { title: string; text: string; price: string; features: string[]; }
export interface Landing {
  path: string; base: string; lang: Locale; title: string; intro: string;
  sections: StorySection[]; reviews: Review[]; offers: Offer[];
  reviewsTitle?: string; offersTitle?: string; legal?: string;
}
export const records = Object.values(import.meta.glob<Landing>(['../data/landing/*.json','!../data/landing/ko*.json','!../data/landing/zh*.json'], { eager: true, import: 'default' }));
export function localized(lang: Locale, base = '') {
  const parts = [lang === 'en' ? '' : lang, base].filter(Boolean);
  return parts.length ? '/' + parts.join('/') + '/' : '/';
}
export const labels = {
  en: {features:'Features',results:'Results',stories:'Success stories',pricing:'Pricing',contact:'Contact',book:'Book a walkthrough',trial:'Start 14-day free trial',audit:'Free website audit',industries:'Industries',about:'About BMON',data:'Data',privacy:'Privacy policy',terms:'Terms & conditions',menu:'Menu',close:'Close menu',more:'Explore',email:'Email',phone:'Phone',order:'Order now',skip:'Skip to content',home:'Home'},
  ko: {features:'기능',results:'성과',stories:'고객 사례',pricing:'요금제',contact:'문의',book:'상담 예약',trial:'14일 무료 체험',audit:'무료 웹사이트 진단',industries:'업종',about:'BMON 소개',data:'데이터',privacy:'개인정보 처리방침',terms:'이용약관',menu:'메뉴',close:'메뉴 닫기',more:'둘러보기',email:'이메일',phone:'전화',order:'주문하기',skip:'본문으로 이동',home:'홈'},
  zh: {features:'功能',results:'成效',stories:'客户案例',pricing:'价格方案',contact:'联系我们',book:'预约演示',trial:'开始14天免费试用',audit:'免费网站诊断',industries:'行业',about:'关于 BMON',data:'数据',privacy:'隐私政策',terms:'服务条款',menu:'菜单',close:'关闭菜单',more:'探索',email:'电子邮件',phone:'电话',order:'立即订购',skip:'跳至正文',home:'首页'}
};
export const industries = [
  ['industries/asbestos','Asbestos Testing','석면 검사','石棉检测'],
  ['industries/demolition','Demolition','철거','拆除工程'],
  ['industries/survey','Land Surveying','토지 측량','土地测量'],
  ['industries/earthwork','Earthwork','토공사','土方工程'],
  ['industries/property-management','Property Management','부동산 관리','物业管理'],
  ['industries/restaurant','Restaurants','레스토랑','餐厅'],
  ['chiropractor-marketing','Chiropractic Practices','카이로프랙틱','脊椎诊所'],
  ['industries/general-contractors','Contractors','종합 건설','总承包商']
];
export function industryName(row: string[], lang: Locale) { return row[{en:1,ko:2,zh:3}[lang]]; }
export const bookingWidget = 'https://link.bmon.ai/widget/booking/abCEzCXws4uOfmrSurol';
export const checkoutWidget = 'https://link.bmon.ai/preview/ICg0U4pA8TTwL94ZFN6Q';
export const aliases: Record<string,string> = {contact:'contactform',booking:'calendar'};
export function alternateBase(base:string) { return aliases[base] ?? base; }
