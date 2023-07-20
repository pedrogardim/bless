import React from 'react';
import { Story, Meta } from '@storybook/react';

import UserBadge, { UserBadgeProps } from './UserBadge';

export default {
  title: 'Feedback',
  component: UserBadge
} as Meta;

const Template: Story<UserBadgeProps> = args => (
  <UserBadge width={22} height={28} />
);

export const UserBadgeStory = Template.bind({});
UserBadgeStory.storyName = 'UserBadge';
