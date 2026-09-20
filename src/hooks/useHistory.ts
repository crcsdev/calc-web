import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';

export type HistoryEntry = { expression: string; result: string };

export function useHistory() {
  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>([]);

  const addToHistory = (expression: string, result: string) => {
    setHistoryEntries(prev => {
      const next = [...prev, { expression, result }];
      AsyncStorage.setItem('historyEntries', JSON.stringify(next));
      return next;
    });
  };

  const clearHistory = () => {
    setHistoryEntries([]);
    AsyncStorage.removeItem('historyEntries');
  };

  const loadHistory = async () => {
    const saved = await AsyncStorage.getItem('historyEntries');
    if (saved) setHistoryEntries(JSON.parse(saved));
  };

  return { historyEntries, addToHistory, clearHistory, loadHistory };
}