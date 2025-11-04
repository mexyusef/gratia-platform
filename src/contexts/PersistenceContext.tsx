
import React, { createContext, useContext, useEffect, useState } from 'react';

interface PersistenceContextType {
  saveData: (key: string, data: any) => void;
  loadData: (key: string) => any;
  clearData: (key: string) => void;
}

const PersistenceContext = createContext<PersistenceContextType | undefined>(undefined);

export const PersistenceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const saveData = (key: string, data: any) => {
    if (!isClient) return;
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error(`Failed to save data for key ${key}:`, error);
    }
  };

  const loadData = (key: string) => {
    if (!isClient) return null;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Failed to load data for key ${key}:`, error);
      return null;
    }
  };

  const clearData = (key: string) => {
    if (!isClient) return;
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Failed to clear data for key ${key}:`, error);
    }
  };

  return (
    <PersistenceContext.Provider value={{ saveData, loadData, clearData }}>
      {children}
    </PersistenceContext.Provider>
  );
};

export const usePersistence = () => {
  const context = useContext(PersistenceContext);
  if (!context) {
    throw new Error('usePersistence must be used within a PersistenceProvider');
  }
  return context;
};
