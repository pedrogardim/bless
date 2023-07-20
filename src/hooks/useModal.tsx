import React, { useState, useCallback, ReactNode } from 'react';
import { Modal } from 'uikit';
import { ModalProps } from 'uikit/feedback/Modal/Modal';

const useModal = () => {
  const [modalProps, setModalProps] = useState<ModalProps>({
    show: false,
    title: '',
    ctaPrimary: { label: '', onPress: () => {} },
  });

  const showModal = useCallback((props: ModalProps) => {
    setModalProps({
      ...props,
      show: true,
    });
  }, []);

  const hideModal = useCallback(() => {
    setModalProps(prev => ({ ...prev, show: false }));
  }, []);

  const ModalComponent = () => (
    <Modal
      show={modalProps.show}
      title={modalProps.title}
      text={modalProps.title}
      onClose={modalProps.onClose}
      variant={modalProps.variant}
      ctaPrimary={{
        label: modalProps.ctaPrimary.label,
        onPress: () => {
          modalProps.ctaPrimary.onPress();
          hideModal();
        },
      }}
      ctaSecondary={
        modalProps.ctaSecondary && {
          label: modalProps.ctaSecondary.label,
          onPress: () => {
            modalProps.ctaSecondary.onPress();
            hideModal();
          },
        }
      }
    />
  );

  return [ModalComponent, showModal] as const;
};

export default useModal;
