// ── Question Engine OS — Root Application ──
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CommandPalette, ShortcutsModal, useGlobalKeyboard } from './components/CommandPalette';
import { ToastContainer } from './components/primitives';
import Dashboard from './screens/Dashboard';
import Goals from './screens/Goals';
import Chat from './screens/Chat';
import Knowledge from './screens/Knowledge';
import Memory from './screens/Memory';
import Events from './screens/Events';
import Scout from './screens/Scout';
import Harvest from './screens/Harvest';
import Arena from './screens/Arena';
import Settings from './screens/Settings';
import Setup from './screens/Setup';

function AppContent() {
  useGlobalKeyboard();
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/knowledge" element={<Knowledge />} />
          <Route path="/memory" element={<Memory />} />
          <Route path="/events" element={<Events />} />
          <Route path="/scout" element={<Scout />} />
          <Route path="/harvest" element={<Harvest />} />
          <Route path="/arena" element={<Arena />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
      <CommandPalette />
      <ShortcutsModal />
      <ToastContainer />
    </>
  );
}

export default function App() {
  const [setupComplete, setSetupComplete] = useState(() => {
    return localStorage.getItem('qe_setup_complete') === 'true';
  });

  const handleSetupComplete = () => {
    localStorage.setItem('qe_setup_complete', 'true');
    setSetupComplete(true);
  };

  if (!setupComplete) {
    return <Setup onComplete={handleSetupComplete} />;
  }

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
