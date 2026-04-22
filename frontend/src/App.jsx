import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SidebarProvider } from './context/SidebarContext';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import MissionControl from './pages/MissionControl';
import ArchivePage from './pages/ArchivePage';
import NodeDetailPage from './pages/NodeDetailPage';
import ProtectedRoute from './components/ProtectedRoute';
import SecurityLogsPage from './pages/SecurityLogsPage';
import EntityRegistry from './pages/EntityRegistry';
import DiagnosticPage from './pages/DiagnosticPage';
import TelemetryPage from './pages/TelemetryPage';
import { NotificationProvider } from './context/NotificationContext';
import SettingsPage from './pages/SettingsPage';
import TerminalPage from './pages/TerminalPage';


function App() {
  return (
    <BrowserRouter>
      <SidebarProvider>
         <NotificationProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<MissionControl />} />
            <Route path="archive" element={<ArchivePage />} />
            <Route path="nodes" element={<NodeDetailPage />} />
            <Route path="securitylogs" element={<SecurityLogsPage />} />
            <Route path="networknodes" element={<EntityRegistry />} />
            <Route path="diagnostic" element={<DiagnosticPage />} />
            <Route path="telemetry" element={<TelemetryPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="terminal" element={<TerminalPage />} />
          </Route>
        </Routes>
        </NotificationProvider>
      </SidebarProvider>
    </BrowserRouter>
  );
}

export default App;