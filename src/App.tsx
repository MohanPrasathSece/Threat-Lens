import { Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardPage } from './pages/Dashboard';
import { VulnerabilityExplorer } from './pages/VulnerabilityExplorer';
import { SettingsPage } from './pages/Settings';
import { ChatPage } from './pages/Chat';
import { LandingPage } from './pages/LandingPage';

function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-cyber-bg">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden relative">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/explorer" element={<VulnerabilityExplorer />} />
            <Route path="/remediation" element={<div className="p-8 text-white/50 uppercase tracking-widest text-xs font-bold">Remediation Board Offline</div>} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
