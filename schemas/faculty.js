export default {
    name: 'faculty',
    title: 'أعضاء هيئة التدريس',
    type: 'document',
    fields: [
        {
            name: 'name',
            title: 'الاسم',
            type: 'string',
        },
        {
            name: 'title',
            title: 'المسمى الوظيفي',
            type: 'string',
        },
        {
            name: 'department',
            title: 'القسم',
            type: 'string',
        },
        {
            name: 'image',
            title: 'الصورة الشخصية',
            type: 'image',
            options: {
                hotspot: true,
            },
        },
    ],
}
