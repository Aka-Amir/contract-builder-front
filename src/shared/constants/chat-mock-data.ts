export type ChatRole = 'user' | 'assistant'

export type ChatMessage = {
  id: string
  role: ChatRole
  content: string
}

export type Conversation = {
  id: string
  title: string
  messages: ChatMessage[]
}

export const chatContent = {
  pageTitle: 'دستیار هوش مصنوعی',
  sidebarTitle: 'گفتگوهای پیشین',
  newChatLabel: 'گفتگوی جدید',
  composerPlaceholder: 'پیام خود را بنویسید…',
  sendLabel: 'ارسال',
  emptyTitle: 'گفتگو را آغاز کنید',
  emptyDescription: 'یک پیام بنویسید تا دستیار هوش مصنوعی پاسخ دهد.',
  assistantName: 'دستیار',
  userName: 'شما',
} as const

export const cannedAssistantReply =
  'ممنون از پیام شما! این یک پاسخ نمونه است. اتصال به مدل هوش مصنوعی به‌زودی اضافه خواهد شد.'

export const mockConversations: Conversation[] = [
  {
    id: 'conv-rental',
    title: 'سوال درباره قرارداد اجاره',
    messages: [
      {
        id: 'm-1',
        role: 'user',
        content: 'برای قرارداد اجاره چه بندهایی لازم است؟',
      },
      {
        id: 'm-2',
        role: 'assistant',
        content:
          'برای یک قرارداد اجاره معمولا به مشخصات طرفین، مدت اجاره، مبلغ اجاره و شرایط تمدید نیاز دارید.',
      },
    ],
  },
  {
    id: 'conv-nda',
    title: 'تنظیم توافق‌نامه محرمانگی',
    messages: [
      {
        id: 'm-3',
        role: 'user',
        content: 'یک NDA ساده برای همکاری کوتاه‌مدت می‌خواهم.',
      },
      {
        id: 'm-4',
        role: 'assistant',
        content:
          'می‌توانیم با تعریف اطلاعات محرمانه، تعهدات طرفین و مدت اعتبار شروع کنیم.',
      },
    ],
  },
  {
    id: 'conv-employment',
    title: 'بازبینی قرارداد کار',
    messages: [
      {
        id: 'm-5',
        role: 'user',
        content: 'بندهای مهم در قرارداد کار کدام‌اند؟',
      },
    ],
  },
]
