import { DeletionStep } from './deletion-step';

const ICONS = '/icons/delete-account';

export const DELETION_STEPS: readonly DeletionStep[] = [
  {
    title: 'استلام الطلب',
    description: 'سيتم استلام طلب حذف الحساب والتحقق من ملكية الحساب.',
    iconUrl: `${ICONS}/step-received.svg`,
  },
  {
    title: 'معالجة الطلب',
    description: 'ستتم مراجعة الطلب وبدء إجراءات الحذف.',
    iconUrl: `${ICONS}/step-processing.svg`,
  },
  {
    title: 'حذف البيانات',
    description: 'سيتم حذف الحساب والبيانات الشخصية المرتبطة به وفق سياسة الاحتفاظ بالبيانات.',
    iconUrl: `${ICONS}/step-data-deleted.svg`,
  },
  {
    title: 'تأكيد الحذف',
    description: 'سيتم إعلام المستخدم عند اكتمال عملية الحذف.',
    iconUrl: `${ICONS}/step-confirmed.svg`,
  },
];
