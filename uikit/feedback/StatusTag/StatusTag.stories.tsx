import React, { useState } from 'react';
import { View } from 'react-native';
import { Story, Meta } from '@storybook/react';

import StatusTag, { StatusTagProps } from './StatusTag';

export default {
  title: 'Feedback',
  component: StatusTag
} as Meta;

const Template: Story<StatusTagProps> = args => {
  const [isChecked, setIsChecked] = useState(false);
  const [isChecked1, setIsChecked1] = useState(false);

  return (
    <>
      <StatusTag variant="affinity" label="75" className="mb-4" />
      <StatusTag variant="distance" label="100Km" />
    </>
  );
};

export const StatusTagStory = Template.bind({});
StatusTagStory.storyName = 'StatusTag';
