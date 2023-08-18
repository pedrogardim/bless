import React, { useState, createContext, useContext } from 'react';

interface PortalContextType {
  mount: (children: React.ReactNode) => void;
  unmount: () => void;
}

const PortalContext = createContext<PortalContextType>({
  mount: () => {},
  unmount: () => {}
});

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [portalContent, setPortalContent] = useState<React.ReactNode | null>(
    null
  );

  const mount = (children: React.ReactNode) => {
    setPortalContent(children);
  };

  const unmount = () => {
    setPortalContent(null);
  };

  return (
    <PortalContext.Provider value={{ mount, unmount }}>
      {children}
      {portalContent}
    </PortalContext.Provider>
  );
};

export const usePortal = () => {
  return useContext(PortalContext);
};
