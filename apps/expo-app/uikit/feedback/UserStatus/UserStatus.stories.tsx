import React, { useState } from 'react';
import { View } from 'react-native';
import { Story, Meta } from '@storybook/react';

import UserStatus, { UserStatusProps } from './UserStatus';

export default {
  title: 'Feedback',
  component: UserStatus
} as Meta;

const Template: Story<UserStatusProps> = args => {
  const [isChecked, setIsChecked] = useState(false);
  const [isChecked1, setIsChecked1] = useState(false);

  return (
    <View className="flex flex-row gap-x-2">
      <UserStatus isOnline={true} showLabel={true} />
      <UserStatus isOnline={false} showLabel={true} />
      <UserStatus isOnline={true} />
      <UserStatus isOnline={false} />
    </View>
  );
};

export const UserStatusStory = Template.bind({});
UserStatusStory.storyName = 'UserStatus';
