import React, { useState } from 'react';
import { View } from 'react-native';
import { Story, Meta } from '@storybook/react';

import Banner, { BannerProps } from './Banner';

export default {
  title: 'Feedback',
  component: Banner,
  argTypes: {
    onClose: { action: 'onClose' }
  }
} as Meta;

const Template: Story<BannerProps> = args => {
  const textDemo1 =
    'Escolha com cuidado seus interesses, pois eles serão usados pelo Algorítimo Bless para sugerir suas conexões.';
  const textDemo2 =
    'Aproveite o chat do Bless para conversar e conhecer as pessoas antes de trocar contatos telefônicos. A sua segurança está nas suas mãos.';
  const textDemo3 =
    'Para que nosso algorítmo possa sugerir as melhores conexões para você.';

  return (
    <>
      <Banner
        variant="success"
        title="Uma dica"
        text={textDemo1}
        className="mb-4"
      />
      <Banner
        variant="warning"
        title="Cuidado! Pelo menos por 9 dias"
        text={textDemo2}
        closeable
        className="mb-4"
      />
      <Banner
        variant="danger"
        title="Escolha pelo menos 5 interesses"
        text={textDemo3}
        className="mb-4"
      />
    </>
  );
};

export const BannerStory = Template.bind({});
BannerStory.storyName = 'Banner';
