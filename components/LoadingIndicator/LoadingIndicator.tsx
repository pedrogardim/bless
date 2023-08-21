import React, { useEffect } from 'react';
import { usePortal } from 'context/portal';
import Spinner, { SpinnerProps } from 'uikit/feedback/Spinner/Spinner';

//Wrapper of the UIKit Spinner that implements portal for fixed position

const LoadingIndicator = (props: SpinnerProps) => {
  const { mount, unmount } = usePortal();

  useEffect(() => {
    mount(<Spinner {...props} />);
    return unmount;
  }, []);

  return null;
};

export default LoadingIndicator;
