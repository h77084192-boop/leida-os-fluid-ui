import React from 'react';
import { OSProvider, useOS } from './context/OSContext';
import { SmartphoneShell } from './components/shell/SmartphoneShell';
import { AlwaysOnDisplay, LockScreen, PinScreen } from './components/layers/Layer1Security';
import {
  AppDrawerOverlay,
  HomeScreen,
  ProductivityFolderOverlay,
} from './components/layers/Layer2Home';
import { ShadeControlOverlay } from './components/layers/Layer3ShadeControl';
import { MultitaskingLayer, WindowManagerOverlays } from './components/layers/Layer4Multitasking';
import { HardwareOverlays } from './components/layers/Layer5HardwareOverlays';
import { SystemModalsAndKeyboard } from './components/layers/Layer6SystemUI';
import { SettingsApp } from './components/apps/SettingsApp';
import { PhoneApp } from './components/apps/PhoneApp';
import { CameraApp } from './components/apps/CameraApp';
import { CalcNotesApp } from './components/apps/CalcNotesApp';
import {
  AcousticsMusicApp,
  ArrowBrowserApp,
  CalendarApp,
  DesignApp,
  LeidaHubApp,
  MessagesApp,
  VaultApp,
  WeatherApp,
  WorkspaceApp,
} from './components/apps/OtherApps';

const ActiveAppRouter: React.FC = () => {
  const { activeApp } = useOS();
  switch (activeApp) {
    case 'settings':
      return <SettingsApp />;
    case 'phone':
      return <PhoneApp />;
    case 'optic-cam':
      return <CameraApp />;
    case 'calculator':
      return <CalcNotesApp initialFocus="calc" />;
    case 'notes':
      return <CalcNotesApp initialFocus="notes" />;
    case 'messages':
      return <MessagesApp />;
    case 'leida-hub':
      return <LeidaHubApp />;
    case 'arrow-browser':
      return <ArrowBrowserApp />;
    case 'workspace':
      return <WorkspaceApp />;
    case 'design':
      return <DesignApp />;
    case 'acoustics':
    case 'music':
      return <AcousticsMusicApp />;
    case 'vault':
      return <VaultApp />;
    case 'weather':
      return <WeatherApp />;
    case 'calendar':
      return <CalendarApp />;
    default:
      return <HomeScreen />;
  }
};

const OSViewport: React.FC = () => {
  const {
    screen,
    launchOrigin,
    appExiting,
    productivityFolderOpen,
    appDrawerOpen,
    shadeOpen,
    shadeDragProgress,
    recentsOpen,
    hardwareOverlay,
    permissionDialog,
    shareSheetOpen,
  } = useOS();

  const overlayRecedes =
    productivityFolderOpen ||
    appDrawerOpen ||
    shadeOpen ||
    (shadeDragProgress !== null && shadeDragProgress > 0.1) ||
    recentsOpen ||
    hardwareOverlay !== 'none' ||
    Boolean(permissionDialog) ||
    shareSheetOpen;

  return (
    <SmartphoneShell>
      {/* Base Layer with Layered Depth Receding Effect */}
      <div
        className={`flex-1 flex flex-col overflow-hidden leida-depth-backdrop ${
          overlayRecedes ? 'leida-depth-receded' : ''
        }`}
      >
        {screen === 'aod' && (
          <div key="aod" className="flex-1 flex flex-col overflow-hidden leida-transition-fluid">
            <AlwaysOnDisplay />
          </div>
        )}
        {screen === 'lock' && (
          <div key="lock" className="flex-1 flex flex-col overflow-hidden leida-transition-fluid">
            <LockScreen />
          </div>
        )}
        {screen === 'pin' && (
          <div key="pin" className="flex-1 flex flex-col overflow-hidden leida-transition-fluid">
            <PinScreen />
          </div>
        )}
        {screen === 'home' && (
          <div key="home" className="flex-1 flex flex-col overflow-hidden leida-transition-fluid">
            <HomeScreen />
          </div>
        )}
        {screen === 'app' && (
          <div
            key="app"
            className={`flex-1 flex flex-col overflow-hidden ${
              appExiting ? 'leida-morph-exit' : 'leida-morph-enter'
            }`}
            style={{ transformOrigin: launchOrigin }}
          >
            <ActiveAppRouter />
          </div>
        )}
      </div>

      {/* Layered OS Overlays (always razor-sharp above receded backdrop) */}
      <ProductivityFolderOverlay />
      <AppDrawerOverlay />
      <WindowManagerOverlays />
      <MultitaskingLayer />
      <ShadeControlOverlay />
      <HardwareOverlays />
      <SystemModalsAndKeyboard />
    </SmartphoneShell>
  );
};

export const App: React.FC = () => {
  return (
    <OSProvider>
      <OSViewport />
    </OSProvider>
  );
};

export default App;
