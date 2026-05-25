import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import SettingsModal from './components/SettingsModal';
import KeyboardShortcutsModal from './components/KeyboardShortcutsModal';
import { useModalShortcut } from './hooks/useModalShortcut';
import './i18n/i18n';
import Home from './pages/Home';
import CalculatorPage from './pages/CalculatorPage';
import ConverterPage from './pages/ConverterPage';
import ToolsPage from './pages/ToolsPage';
import HistoryPage from './pages/HistoryPage';

export default function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  useModalShortcut(() => setShortcutsOpen(true));

  return (
    <div className="min-h-screen bg-calc-bg">
      <main className="max-w-4xl mx-auto px-2 pt-2 pb-16 md:pb-4 md:pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/converter" element={<ConverterPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
      </main>
      <Navbar onSettings={() => setSettingsOpen(true)} onShortcuts={() => setShortcutsOpen(true)} />
      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
      <KeyboardShortcutsModal isOpen={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </div>
  );
}
