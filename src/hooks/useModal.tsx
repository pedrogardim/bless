import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Modal } from 'uikit';
import { ModalProps } from 'uikit/feedback/Modal/Modal';
import { usePortal } from 'context/portal';

const useModal = () => {
  const { mount, unmount } = usePortal();

  const [modalProps, setModalProps] = useState<ModalProps>({
    show: false,
    title: '',
    ctaPrimary: { label: '', onPress: () => {} }
  });

  const showModal = useCallback((props: ModalProps) => {
    setModalProps({
      ...props,
      show: true
    });
  }, []);

  const hideModal = useCallback(() => {
    setModalProps(prev => ({ ...prev, show: false }));
    unmount('modal');
  }, []);

  useEffect(() => {
    if (modalProps.show) {
      mount('modal', ModalComponent);
    }
  }, [modalProps]);

  const ModalComponent = useMemo(
    () => (
      <Modal
        key="modal"
        className="mx-4"
        show={modalProps.show}
        title={modalProps.title}
        text={modalProps.text}
        onClose={modalProps.onClose}
        variant={modalProps.variant}
        ctaPrimary={
          modalProps.ctaPrimary && {
            label: modalProps.ctaPrimary?.label,
            onPress: () => {
              modalProps.ctaPrimary?.onPress?.();
              hideModal();
            }
          }
        }
        ctaSecondary={
          modalProps.ctaSecondary && {
            label: modalProps.ctaSecondary?.label,
            onPress: () => {
              modalProps.ctaSecondary?.onPress?.();
              hideModal();
            }
          }
        }
      />
    ),
    [modalProps]
  );

  return { showModal };
};

export default useModal;
