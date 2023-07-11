import React from 'react';
import { StoryFn, Meta } from '@storybook/react';

import ButtonBar, { ButtonBarProps } from './ButtonBar';

export default {
  title: 'Actions',
  component: ButtonBar,
  argTypes: {
    bold: {
      control: { type: 'boolean' },
    },
    onChange: { action: 'onChange' },
  },
} as Meta;

const Template: StoryFn<ButtonBarProps> = args => (
  <>
    <ButtonBar {...args} value={'lrn'} />
    <ButtonBar
      {...args}
      options={[
        { label: 'Lorem', value: 'lrn' },
        { label: 'Ipsum', value: 'ips' },
        { label: 'Dorum', value: 'drm' },
        { label: 'Daemon', value: 'dem' },
      ]}
      value={'ips'}
    />
    <ButtonBar
      {...args}
      options={[
        { label: 'Lorem', value: 'lrn' },
        { label: 'Ipsum', value: 'ips' },
      ]}
      label={undefined}
      value={'ips'}
    />
  </>
);

export const ButtonBarStory = Template.bind({});
ButtonBarStory.args = {
  options: [
    { label: 'Lorem', value: 'lrn' },
    { label: 'Ipsum', value: 'ips' },
    { label: 'Dorum', value: 'drm' },
  ],
  label: 'Label',
};
ButtonBarStory.storyName = 'Button Bar';
