import React from 'react';
import { StoryFn, Meta } from '@storybook/react';

import BubbleView, { Props as BubbleViewProps } from './BubbleView';

const MOCK_USERS = [
  ...Array(20).fill({
    profile: {
      images: [
        'https://images.pexels.com/photos/785667/pexels-photo-785667.jpeg?auto=compress&cs=tinysrgb&w=1600',
      ],
    },
    affinity: Math.random(),
    distance_in_meters: Math.random() * 24000,
  }),
];

export default {
  title: 'Structure',
  component: BubbleView,
} as Meta;

const Template: StoryFn<BubbleViewProps<any>> = () => (
  <BubbleView
    data={MOCK_USERS}
    onItemPress={(item, index) => console.log(item, index)}
    className="border"
  />
);

export const BubbleViewStory = Template.bind({});
BubbleViewStory.storyName = 'BubbleView';
