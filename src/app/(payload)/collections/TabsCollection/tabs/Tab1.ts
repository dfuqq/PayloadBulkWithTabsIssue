import { RowField, SelectField, TabAsField, TextField } from 'payload'

type TTab = TabAsField & { fields: [RowField] }

export const Tab1: TTab = {
  name: 'tab_1',
  label: 'Tab 1',
  type: 'tab',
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
