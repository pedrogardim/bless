import React, { useState } from 'react';
import { Story, Meta } from '@storybook/react';

import Input, { InputProps } from './Input';

export default {
  title: 'Forms',
  component: Input,
  argTypes: {
    variant: {
      options: ['primary', 'secondary', 'success', 'warning', 'danger'],
      control: { type: 'radio' },
    },
    type: {
      options: ['text', 'textarea'],
      control: { type: 'radio' },
    },
    size: {
      options: ['small', 'medium'],
      control: { type: 'radio' },
    },
    label: {
      control: { type: 'text' },
    },
    disabled: {
      control: { type: 'boolean' },
    },
    block: {
      control: { type: 'boolean' },
    },
  },
} as Meta;

const DemoComponent = (args: InputProps) => {
  const [value, setValue] = useState('');
  const [modified, setModified] = useState(false);

  const handleChange = (text: string) => {
    setModified(true);
    setValue(text);
  };

  return (
    <>
      <Input
        {...args}
        onChange={handleChange}
        value={value}
        error={value.length === 0 && modified}
        helperText={value.length === 0 && modified ? "Can't be empty" : null}
        className="mb-2"
      />
      <Input
        {...args}
        disabled
        value="me@andersonmiranda.com"
        label="Email"
        helperText="This field is disabled. Your email cannot be changed once your accounted is created"
        className="mb-2"
      />
      <Input
        {...args}
        inputMode="numeric"
        label="Pin"
        value="1234"
        error
        className="mb-2"
      />
      <Input
        {...args}
        label="Bio"
        type={'textarea'}
        value="Bacharel em viagens, mestre em sorrisos | Nas horas vagas, super-heroína 🦸‍♀️ | Vida sem limites ✈️"
      />
    </>
  );
};

const Template: Story<InputProps> = args => <DemoComponent {...args} />;

export const InputStory = Template.bind({});
InputStory.args = {
  label: 'Cidade',
  onChange: () => {},
  placeholder: 'Cidade, Estado...',
  inputMode: undefined,
  keyboardType: undefined,
  disabled: false,
  error: undefined,
};
InputStory.storyName = 'Input';
