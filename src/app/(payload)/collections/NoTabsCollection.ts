import { CollectionConfig, RowField, SelectField, TextField } from 'payload'

export const NoTabsCollection: CollectionConfig = {
  slug: 'no_tabs',
  labels: { singular: 'No Tabs Collection', plural: 'No Tabs Collection' },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          required: false,
          admin: {
            width: '50%',
          },
        } satisfies TextField,
        {
          name: 'status',
          type: 'select',
          hasMany: false,
          options: [
            {
              label: 'Published',
              value: 'published',
            },
            {
              label: 'Draft',
              value: 'draft',
            },
          ],
          defaultValue: 'draft',
          required: false,
          admin: {
            width: '50%',
          },
        } satisfies SelectField,
      ],
    } satisfies RowField,
  ],
}
