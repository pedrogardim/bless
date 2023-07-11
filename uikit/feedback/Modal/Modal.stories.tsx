import React, { useState } from 'react';
import { View } from 'react-native';
import { Story, Meta } from '@storybook/react';

import Button from '../../actions/Button/Button';
import Modal, { ModalProps } from './Modal';

export default {
  title: 'Feedback',
  component: Modal,
  argTypes: {
    onClose: { action: 'onClose' },
  },
} as Meta;

const Template: Story<ModalProps> = args => {
  const [showModal, setShowModal] = useState(false);

  const textDemo = 'Esta ação consome energia.\nDeseja continuar?';
  const ctaPrimary = { label: 'Ok', onPress: () => setShowModal(false) };
  const ctaSecondary = {
    label: 'Cancelar',
    onPress: () => setShowModal(false),
  };

  return (
    <>
      <Button
        variant="primary"
        size="medium"
        label="Abrir Modal"
        onPress={() => setShowModal(true)}
      />
      <Modal
        show={showModal}
        title="Ver detalhes do perfil"
        text={textDemo}
        ctaPrimary={ctaPrimary}
        ctaSecondary={ctaSecondary}
        // closeable
        // onClose={() => setShowModal(false)}
      />
    </>
  );
};

export const ModalStory = Template.bind({});
ModalStory.storyName = 'Modal';
