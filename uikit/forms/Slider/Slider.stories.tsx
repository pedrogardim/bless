import React, { useState } from 'react';
import { Story, Meta } from '@storybook/react';

import Slider, { SliderProps } from './Slider';

export default {
  title: 'Forms',
  component: Slider,
  argTypes: {
    onPress: { action: 'onPress' },
  },
} as Meta;

const TestComponent = () => {
  const [value, setValue] = useState<number>(10);
  const [value2, setValue2] = useState<number[]>([25, 90]);

  return (
    <>
      <Slider
        label="Distância"
        labelFormat={t => (t === 99999 ? 'Ilimitada' : `${t}km`)}
        valuesMap={[1, 5, 10, 25, 50, 100, 200, 500, 99999]}
        value={value}
        min={0}
        max={8}
        step={1}
        onChange={setValue}
        className="mb-3"
      />
      <Slider
        label="Idade"
        labelFormat={t => `${t[0]} - ${t[1]} anos`}
        value={value2}
        min={18}
        max={100}
        step={1}
        onChange={setValue2}
      /> 
    </>
  );
};

const Template: Story<SliderProps> = args => <TestComponent />;

export const SliderStory = Template.bind({});
SliderStory.args = {
  style: [{ margin: 4 }],
};
SliderStory.storyName = 'Slider';
