import React, { useEffect } from 'react';
import { CustomizeDashboard } from './components/CustomizeDashboard';
import { CustomizeStudios } from './components/CustomizeStudios';
import { HomeScreen } from './components/HomeScreen';
import { PrivateVaultModal } from './components/PrivateVaultModal';
import { LauncherProvider, useLauncher } from './context/LauncherContext';
import { preloadCoreFonts } from './utils/fonts';

const AppShell: React.FC = () => {
  const { route, customizeSection, toast } = useLauncher();

  useEffect(() => {
    preloadCoreFonts();
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#090A0D]">
      {route === 'home' ? (
        <HomeScreen />
      ) : customizeSection ? (
        <CustomizeStudios />
      ) : (
        <CustomizeDashboard />
      )}

      <PrivateVaultModal />

      {toast && (
        <div className="pointer-events-none fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-full border border-white/15 bg-black/82 px-4 py-2 text-xs font-medium text-white shadow-2xl backdrop-blur-xl">
          {toast}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <LauncherProvider>
      <AppShell />
    </LauncherProvider>
  );
}
