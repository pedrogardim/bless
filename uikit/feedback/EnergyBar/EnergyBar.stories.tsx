import React, { useState } from 'react';
import { View } from 'react-native';
import { Story, Meta } from '@storybook/react';
import Button from '../../actions/Button/Button';
import EnergyBar, { EnergyBarProps } from './EnergyBar';

export default {
  title: 'Feedback',
  component: EnergyBar,
} as Meta;

const Template: Story<EnergyBarProps> = args => {
  const [value, setValue] = useState(50);

  return (
    <>
      <EnergyBar value={100} className="mb-4" />
      <EnergyBar value={75} className="mb-4" />
      <EnergyBar value={50} className="mb-4" />
      <EnergyBar value={20} className="mb-4" />
      <EnergyBar value={5} className="mb-4" />
      <EnergyBar value={value} className="mt-10" />
      <View className="flex flex-row justify-between w-1/2 self-center mt-6">
        <Button
          size="medium"
          icon="minus"
          onPress={() => setValue(value - 10)}
        />
        <Button
          size="medium"
          icon="plus"
          onPress={() => setValue(value + 10)}
        />
      </View>
    </>
  );
};

export const EnergyBarStory = Template.bind({});
EnergyBarStory.storyName = 'EnergyBar';
