import React, { createContext, useContext, useState } from 'react';

const SiteConfigContext = createContext(null);

export function SiteConfigProvider({ children, initialConfig = null }) {
  const [config, setConfig] = useState(initialConfig);
  return (
    <SiteConfigContext.Provider value={{ config, setConfig }}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) throw new Error('useSiteConfig must be used within SiteConfigProvider');
  return ctx;
}
