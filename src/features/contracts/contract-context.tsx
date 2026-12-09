import { createContext, useContext, useState, type ReactNode } from 'react';
const ContractContext = createContext<{ text: string; setText: (text: string) => void; demoAnalysed: boolean; setDemoAnalysed: (value: boolean) => void } | null>(null);
export function ContractProvider({ children }: { children: ReactNode }) {
  const [text, setText] = useState('');
  const [demoAnalysed, setDemoAnalysed] = useState(false);
  return <ContractContext.Provider value={{ text, setText, demoAnalysed, setDemoAnalysed }}>{children}</ContractContext.Provider>;
}
export function useContract() { const context = useContext(ContractContext); if (!context) throw new Error('ContractProvider is required.'); return context; }
