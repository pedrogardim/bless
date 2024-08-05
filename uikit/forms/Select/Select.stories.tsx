import React, { useState } from 'react';
import { Story, Meta } from '@storybook/react';

import Select, { SelectProps } from './Select';

export default {
  title: 'Forms',
  component: Select
} as Meta;

const DemoComponent = args => {
  const [value, setValue] = useState();

  return (
    <Select
      {...args}
      value={value}
      onSelect={setValue}
      helperText={!value && 'Secione uma opção'}
      error={!value}
    />
  );
};

const Template: Story<SelectProps> = args => <DemoComponent {...args} />;

export const SelectoStory = Template.bind({});
SelectoStory.args = {
  options: [
    { label: 'Mulher', value: 'female' },
    { label: 'Homem', value: 'male' }
  ]
};

SelectoStory.argTypes = { onSelect: { action: 'onSelect' } };
SelectoStory.storyName = 'Selector';
