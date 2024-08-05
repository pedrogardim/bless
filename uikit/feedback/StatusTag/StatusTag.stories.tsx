import React from 'react';
import { Story, Meta } from '@storybook/react';

import StatusTag, { StatusTagProps } from './StatusTag';

export default {
  title: 'Feedback',
  component: StatusTag
} as Meta;

const Template: Story<StatusTagProps> = () => {
  return (
    <>
      <StatusTag
        status="primary"
        iconName="set-center"
        size="medium"
        label="75"
        className="mb-4"
      />
      <StatusTag
        status="primary"
        iconName="map-marker"
        size="medium"
        label="100Km"
      />
      <StatusTag status="primary" size="small" label="Pentecostal" />
      <StatusTag status="neutral" size="small" label="Solteira" />
    </>
  );
};

export const StatusTagStory = Template.bind({});
StatusTagStory.storyName = 'StatusTag';
