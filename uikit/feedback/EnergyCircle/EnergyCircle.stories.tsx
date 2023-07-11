import React, { useState } from 'react';
import { View } from 'react-native';
import { Story, Meta } from '@storybook/react';
import Button from '../../actions/Button/Button';

import EnergyCircle, { EnergyCircleProps } from './EnergyCircle';

export default {
  title: 'Feedback',
  component: EnergyCircle,
} as Meta;

const Template: Story<EnergyCircleProps> = args => {
  const [value, setValue] = useState(100);

  return (
    <View>
      <EnergyCircle value={value} className="w-48" />
      <Button
        className="mt-6"
        label={'Random'}
        onPress={() => setValue(Math.floor(Math.random() * 100))}
      />
    </View>
  );
};

export const EnergyCircleStory = Template.bind({});
EnergyCircleStory.storyName = 'EnergyCircle';
