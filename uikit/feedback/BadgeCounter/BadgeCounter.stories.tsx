import React, { useState } from 'react';
import { View } from 'react-native';
import { Story, Meta } from '@storybook/react';

import BadgeCounter, { BadgeCounterProps } from './BadgeCounter';

export default {
  title: 'Feedback',
  component: BadgeCounter
} as Meta;

const Template: Story<BadgeCounterProps> = args => {
  const [isChecked, setIsChecked] = useState(false);
  const [isChecked1, setIsChecked1] = useState(false);

  return (
    <>
      <BadgeCounter variant="success" label="1" className="mb-4" />
      <BadgeCounter variant="warning" label="2" className="mb-4" />
      <BadgeCounter variant="danger" label="3" className="mb-4" />
    </>
  );
};

export const BadgeCounterStory = Template.bind({});
BadgeCounterStory.storyName = 'BadgeCounter';
