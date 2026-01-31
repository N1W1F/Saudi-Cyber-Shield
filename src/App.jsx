import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SimulationProvider } from './context/SimulationContext';
import ShellLayout from './layouts/ShellLayout';
import BootLoader from './components/BootLoader';

// Pages
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import AiCore from './pages/AiCore';
import DarkWebMonitor from './pages/DarkWebMonitor';
import ForensicsLab from './pages/ForensicsLab';
import InfrastructureGrid from './pages/InfrastructureGrid';
import SatelliteCommand from './pages/SatelliteCommand';
import OperatorsRoster from './pages/OperatorsRoster';
import SystemConfig from './pages/SystemConfig';

export default function App() {
  const [bootComplete, setBootComplete] = useState(false);

  return (
    <SimulationProvider>
      {!bootComplete && <BootLoader onComplete={() => setBootComplete(true)} />}

      {bootComplete && (
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<ShellLayout />}>
              <Route index element={<Login />} />
              <Route path="dashboard" element={<Dashboard />} />

              <Route path="ai-core" element={<AiCore />} />
              <Route path="dark-web" element={<DarkWebMonitor />} />
              <Route path="forensics" element={<ForensicsLab />} />
              <Route path="infrastructure" element={<InfrastructureGrid />} />
              <Route path="satellite" element={<SatelliteCommand />} />
              <Route path="operators" element={<OperatorsRoster />} />
              <Route path="config" element={<SystemConfig />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      )}
    </SimulationProvider>
  );
}
