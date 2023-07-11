import React from 'react';
import { StoryFn, Meta } from '@storybook/react';

import PhotoSelector, { PhotoSelectorProps } from './PhotoSelector';
import { ScrollView } from 'react-native';

export default {
  title: 'Forms',
  component: PhotoSelector,
  argTypes: {
    onItemSelect: { action: 'onItemSelect' },
    onItemDelete: { action: 'onItemDelete' },
  },
} as Meta;

const Template: StoryFn<PhotoSelectorProps> = args => (
  <ScrollView>
    <PhotoSelector {...args} images={[]} className="mb-8" />
    <PhotoSelector
      {...args}
      images={[]}
      error
      helperText="Escolha ao menos uma foto"
      className="mb-8"
    />
    <PhotoSelector
      {...args}
      images={[
        'https://images.pexels.com/photos/428328/pexels-photo-428328.jpeg?auto=compress&cs=tinysrgb&w=1600',
        'https://images.pexels.com/photos/3754285/pexels-photo-3754285.jpeg?auto=compress&cs=tinysrgb&w=1600',
      ]}
    />
  </ScrollView>
);

export const PhotoSelectorStory = Template.bind({});
PhotoSelectorStory.args = {};
PhotoSelectorStory.storyName = 'PhotoSelector';
