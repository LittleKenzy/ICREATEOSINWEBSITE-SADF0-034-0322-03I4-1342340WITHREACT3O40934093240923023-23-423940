import React from 'react';
import { OSProvider } from './context/OSContext';
import { Desktop } from './components/layout/Desktop';

export default function App() {
  return (
    <OSProvider>
      <Desktop />
    </OSProvider>
  );
}
