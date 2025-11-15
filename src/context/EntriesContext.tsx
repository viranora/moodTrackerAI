import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { getEntries, saveEntries } from '../services/StorageService';
import { analyzeSentiment } from '../api/HuggingFaceService';
import { Entry } from '../types';

interface EntriesContextProps {
  entries: Entry[];
  loading: boolean;
  error: string | null;
  addEntry: (text: string) => Promise<void>;
}

interface EntriesProviderProps {
  children: ReactNode;
}

const EntriesContext = createContext<EntriesContextProps | undefined>(undefined);

export const EntriesProvider = ({ children }: EntriesProviderProps) => {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const loadedEntries = await getEntries();
      setEntries(loadedEntries);
      setLoading(false);
    };
    loadData();
  }, []);

  const addEntry = async (text: string) => {
    setLoading(true);
    setError(null);
    try {
      const sentiment = await analyzeSentiment(text); 
      
      let summary: string = "";
      let suggestion: string = "";

      switch (sentiment) {
        case 'pozitif':
          summary = "Genel olarak olumlu hisler içindesin.";
          suggestion = "Harika bir gün! Enerjini koru.";
          break;
        case 'negatif':
          summary = "Bugün biraz olumsuz hissediyorsun.";
          suggestion = "Kendine 10 dakikalık bir mola vermeyi dene.";
          break;
        default:
          summary = "Bugün nötr bir gün geçirmişsin.";
          suggestion = "Her şey yolunda görünüyor.";
          break;
      }
      
      const newEntry: Entry = {
        id: Date.now().toString(),
        text: text,
        date: new Date().toISOString(),
        sentiment: sentiment,      
        summary: summary,          
        suggestion: suggestion,   
      };

      // State'i ve lokal depoyu güncelle
      const updatedEntries = [newEntry, ...entries];
      setEntries(updatedEntries);
      await saveEntries(updatedEntries);

    } catch (e: any) {
      setError(e.message || "Analiz başarısız oldu. Lütfen tekrar deneyin.");
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <EntriesContext.Provider value={{ entries, loading, error, addEntry }}>
      {children}
    </EntriesContext.Provider>
  );
};

export const useEntries = () => {
  const context = useContext(EntriesContext);
  if (context === undefined) {
    throw new Error('useEntries must be usxed within a EntriesProvider');
  }
  return context;
};