import { CollectionConfig, TabsField } from 'payload'
import { Tab1 } from './tabs/Tab1'

export const TabsCollection: CollectionConfig = {
  slug: 'tabs',
  labels: { singular: 'Tabs Collection', plural: 'Tabs Collection' },
  fields: [
    {
      type: 'tabs',
      tabs: [Tab1],
    } satisfies TabsField,
  ],
}
