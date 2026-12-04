export interface WhyUsReason {
  readonly title: string;
  readonly description: string;
  readonly iconUrl: string;
}

export const WHY_US_REASONS: readonly WhyUsReason[] = [
  {
    title: 'كل الأماكن بمكان واحد',
    description: 'نعرض لك الأماكن القريبة لموقعك أو لأي عنوان تريده .',
    iconUrl: '/icons/reason-all-places.svg',
  },
  {
    title: 'عروض و خصومات',
    description: 'اكتشف أحدث العروض للمتاجر القريبة منك قبل أن تفوتك.',
    iconUrl: '/icons/reason-offers.svg',
  },
  {
    title: 'تقييمات المستخدمين',
    description: 'اختر بثقة بناء على تجارب الناس الحقيقية وشاركنا رأيك.',
    iconUrl: '/icons/reason-reviews.svg',
  },
];
