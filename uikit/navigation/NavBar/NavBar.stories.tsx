import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react';

import NavBar, { NavBarProps } from './NavBar';

export default {
  title: 'Navigation',
  component: NavBar,
  argTypes: {
    bold: {
      control: { type: 'boolean' },
    },
    onChange: { action: 'onChange' },
  },
} as Meta;

const Template: StoryFn<NavBarProps> = () => {
  const [valueTop, setValueTop] = useState('Ativas');
  const [valueBottom, setValueBottom] = useState('Explorar');

  const optionsTop = [
    { label: 'Ativas', value: 'Ativas', icon: 'set-center' },
    { label: 'Me Curtiram', value: 'Me Curtiram', icon: 'bullseye-arrow' },
    { label: 'Eu Curti', value: 'Eu Curti', icon: 'heart' },
    { label: 'Eu Passei', value: 'Eu Passei', icon: 'close' },
  ];

  const optionsBottom = [
    { label: 'Explorar', value: 'Explorar', icon: 'chart-bubble' },
    { label: 'Conexões', value: 'Conexões', icon: 'heart' },
    { label: 'Chat', value: 'Chat', icon: 'message' },
    { label: 'Perfil', value: 'Perfil', icon: 'account' },
  ];

  return (
    <>
      <NavBar
        variant="top"
        value={valueTop}
        options={optionsTop}
        onChange={value => setValueTop(value)}
        className="mb-10"
      />
      <NavBar
        variant="bottom"
        value={valueBottom}
        options={optionsBottom}
        onChange={value => setValueBottom(value)}
        className="mb-4"
      />
    </>
  );
};

export const NavBarStory = Template.bind({});
NavBarStory.storyName = 'NavBar';
