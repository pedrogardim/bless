import React, { useState } from 'react';
import { Story, Meta } from '@storybook/react';

import OTPInput, { OTPInputProps } from './OTPInput';

export default {
  title: 'Forms',
  component: OTPInput,
  argTypes: {
    length: {
      control: { type: 'number' }
    },
    label: {
      control: { type: 'text' }
    },
    disabled: {
      control: { type: 'boolean' }
    },
    error: {
      control: { type: 'boolean' }
    }
  }
} as Meta;

const DemoComponent = (args: OTPInputProps) => {
  const [value, setValue] = useState('');
  const [modified, setModified] = useState(false);

  const handleChange = (text: string) => {
    setModified(true);
    setValue(text);
  };

  return (
    <>
      <OTPInput
        {...args}
        onChange={handleChange}
        value={value}
        error={value.length === 0 && modified}
        helperText={
          value.length === 0 && modified ? "Can't be empty" : null
        }
        className="mb-4"
      />
      <OTPInput
        {...args}
        disabled
        value="123456"
        label="Disabled"
        helperText="This field is disabled"
        className="mb-4"
      />
      <OTPInput
        {...args}
        value="12"
        label="Error"
        error
        helperText="Invalid code"
      />
    </>
  );
};

const Template: Story<OTPInputProps> = args => <DemoComponent {...args} />;

export const OTPInputStory = Template.bind({});
OTPInputStory.args = {
  label: 'Verification code',
  length: 6,
  disabled: false,
  error: undefined
};
OTPInputStory.storyName = 'OTPInput';
