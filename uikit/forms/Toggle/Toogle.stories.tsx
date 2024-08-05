import React, { useState } from 'react';
import { View } from 'react-native';
import { Story, Meta } from '@storybook/react';

import Toogle, { ToggleProps } from './Toggle';

export default {
  title: 'Forms',
  component: Toogle
} as Meta;

const Template: Story<ToggleProps> = args => {
  const [isChecked, setIsChecked] = useState(false);
  const [isChecked1, setIsChecked1] = useState(false);

  return (
    <>
      <Toogle
        checked={isChecked}
        onPress={() => setIsChecked(!isChecked)}
        className="mb-4"
      />
      <Toogle
        label="Label"
        checked={isChecked1}
        onPress={() => setIsChecked1(!isChecked1)}
        className="mb-4"
      />
      <Toogle label="Disabled" disabled />
    </>
  );
};

export const ToggleStory = Template.bind({});
ToggleStory.storyName = 'Toggle';
