export default {
  name: 'news',
  title: 'الأخبار',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'عنوان الخبر',
      type: 'string',
    },
    {
      name: 'content',
      title: 'محتوى الخبر',
      type: 'text',
    },
    {
      name: 'image',
      title: 'صورة الخبر',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'category',
      title: 'التصنيف',
      type: 'string',
      options: {
        list: [
          {title: 'أخبار أكاديمية', value: 'academic'},
          {title: 'فعاليات وأنشطة', value: 'events'},
          {title: 'إعلانات هامة', value: 'announcements'},
        ],
        layout: 'radio',
      }
    },
  ],
}
