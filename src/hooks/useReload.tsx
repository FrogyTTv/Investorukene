import React, { createContext, ReactNode, useContext, useState } from "react";

interface ReloadContextType {
  isReloading: boolean;
  setIsReloading: (value: boolean) => void;
}

const ReloadContext = createContext<ReloadContextType | undefined>(undefined);

interface ReloadProviderProps {
  children: ReactNode;
}

export const ReloadProvider: React.FC<ReloadProviderProps> = ({ children }) => {
  const [isReloading, setIsReloading] = useState(false);

  return (
    <ReloadContext.Provider value={{ isReloading, setIsReloading }}>
      {children}
    </ReloadContext.Provider>
  );
};

export const useReload = (): ReloadContextType => {
  const context = useContext(ReloadContext);

  if (!context) {
    throw new Error("useReload must be used within a ReloadProvider");
  }

  return context;
};
