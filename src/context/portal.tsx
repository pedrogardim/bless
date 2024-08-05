import React, { useState, createContext, useContext } from 'react';

type PortalContentType = 'modal' | 'loadingIndicator';
interface PortalContextType {
  mount: (type: PortalContentType, children: React.ReactNode) => void;
  unmount: (type: PortalContentType) => void;
}

const PortalContext = createContext<PortalContextType>({
  mount: () => {},
  unmount: () => {}
});

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [portalContent, setPortalContent] = useState<{
    [key: string]: React.ReactNode;
  }>({});

  const mount = (type: PortalContentType, children: React.ReactNode) => {
    setPortalContent(c => ({ ...c, [type]: children }));
  };

  const unmount = (type: PortalContentType) => {
    setPortalContent(c => {
      let newObj = { ...c };
      delete newObj[type];
      return newObj;
    });
  };

  return (
    <PortalContext.Provider value={{ mount, unmount }}>
      {children}
      {Object.values(portalContent)}
    </PortalContext.Provider>
  );
};

export const usePortal = () => {
  return useContext(PortalContext);
};
