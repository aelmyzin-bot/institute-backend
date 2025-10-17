import {defineConfig} from 'sanity'
import {deskTool} from 'sanity/desk'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas' // تأكد أن هذا السطر موجود

export default defineConfig({
  name: 'default',
  title: 'لوحة تحكم معهد التمريض', // يمكنك تغيير هذا الاسم ليظهر في لوحة التحكم

  projectId: 'gmjnvupa',  // لا تغير هذا، اتركه كما هو
  dataset: 'production',

  plugins: [deskTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
