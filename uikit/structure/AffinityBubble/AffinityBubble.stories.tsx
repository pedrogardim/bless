import React from 'react';
import { StoryFn, Meta } from '@storybook/react';

import ScrollContainer from '../../structure/ScrollContainer/ScrollContainer';
import AffinityBubble, { AffinityBubbleProps } from './AffinityBubble';

export default {
  title: 'Structure',
  component: AffinityBubble,
  argTypes: {},
} as Meta;

const Template: StoryFn<AffinityBubbleProps> = args => (
  <ScrollContainer>
    <AffinityBubble
      item={{
        imageUrl:
          'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1600',
        affinity: 0.9,
        distance: 24,
      }}
      className="h-[200] w-[200]"
    />
  </ScrollContainer>
);

export const AffinityBubbleStory = Template.bind({});
AffinityBubbleStory.storyName = 'AffinityBubble';
