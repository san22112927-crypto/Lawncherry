import React, { useEffect, useRef, useState } from 'react';
import {
  Battery,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  Moon,
  Move,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { useLauncher } from '../context/LauncherContext';
import {
  FloatingActionLabel,
  LauncherUiSurface,
  WallpaperTapAction,
} from '../types/launcher';
import { playWelcomeChime } from '../utils/audio';
import { argbToHex } from '../utils/color';
import { AlphabetIndexBar } from './AlphabetIndexBar';
import { AppListOverlay } from './AppListOverlay';
import { FloatingShortcutButton } from './FloatingShortcutButton';
import { HomeClockView } from './HomeClockView';
import { LeftFoldersDrawer } from './LeftFoldersDrawer';
import { MusicPlayerCard } from './MusicPlayerCard';
import { SecretGesturePad } from './SecretGestureOverlay';
import { WallpaperCanvas } from './WallpaperCanvas';
import { WidgetLayer } from './WidgetLayer';

export const HomeScreen: React.FC = () => {
  const {
    settings,
    updateSettings,
    media,
    arrangeMode,
    setArrangeMode,
    appListOpen,
    setAppListOpen,
    foldersDrawerOpen,
    setFoldersDrawerOpen,
    openCustomize,
    quickPanelOpen,
    setQuickPanelOpen,
    activeGate,
    dismissGate,
    confirmGateLaunch,
    verifyGatePin,
    dispatchFloatingSlot,
    dispatchFloatingAction,
    toggleMusic,
    nextTrack,
    prevTrack,
    seekTrack,
    startZenMode,
    stopZenMode,
    evaluateSecretGesture,
    setVaultOpen,
  } = useLauncher();

  const [batteryPct, setBatteryPct] = useState<number | null>(null);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [secretPadOpen, setSecretPadOpen] = useState(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const isAlt = settings.uiSurface === LauncherUiSurface.ALTERNATIVE_UI;
  const accent = isAlt ? '#C5F135' : argbToHex(settings.clock.accentColorArgb);

  useEffect(() => {
    const nav = navigator as Navigator & { getBattery?: () => Promise<{ level: number }> };
    if (typeof nav.getBattery === 'function') {
      nav
        .getBattery()
        .then((b) => setBatteryPct(Math.round(b.level * 100)))
        .catch(() => setBatteryPct(null));
    }
  }, []);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (arrangeMode || appListOpen || foldersDrawerOpen) return;
    swipeStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = swipeStart.current;
    swipeStart.current = null;
    if (!s || arrangeMode || appListOpen || foldersDrawerOpen) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (absX > 64 && absX > absY * 1.2) {
      if (dx < 0) {
        setAppListOpen(true);
      } else {
        setFoldersDrawerOpen(true);
      }
      return;
    }

    if (absY > 74 && absY > absX * 1.2) {
      if (dy < 0) {
        setAppListOpen(true);
      } else if (settings.secretGesture.enabled && settings.secretGesture.hasRecordedGesture) {
        setSecretPadOpen(true);
      }
      return;
    }

    if (absX < 8 && absY < 8 && settings.general.wallpaperTapAction !== WallpaperTapAction.NONE) {
      if (settings.general.wallpaperTapAction === WallpaperTapAction.OPEN_APP_LIST) setAppListOpen(true);
      if (settings.general.wallpaperTapAction === WallpaperTapAction.OPEN_CUSTOMIZE) openCustomize(null);
    }
  };

  const todayChip = new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <div
      className="relative h-full w-full overflow-hidden select-none"
      onPointerDown={handleStagePointerDown}
      onPointerUp={handleStagePointerUp}
      onContextMenu={(e) => {
        e.preventDefault();
        if (!appListOpen && !foldersDrawerOpen) setArrangeMode(!arrangeMode);
      }}
    >
      {/* Wallpaper Layer */}
      <WallpaperCanvas settings={settings.wallpaper} layer="background" />
      <WallpaperCanvas settings={settings.wallpaper} layer="particles" />

      {/* Top Status Chips */}
      {settings.general.showHomeStatusChips && !appListOpen && !foldersDrawerOpen && (
        <div className="pointer-events-none absolute left-4 right-4 top-4 z-20 flex items-center justify-between gap-2">
          <div className="pointer-events-auto flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-full border border-white/14 bg-black/32 px-3 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur-xl">
              <span>{todayChip}</span>
              {batteryPct !== null && (
                <>
                  <span className="h-3 w-px bg-white/20" />
                  <span className="flex items-center gap-1 tabular-nums">
                    <Battery size={12} style={{ color: accent }} />
                    {batteryPct}%
                  </span>
                </>
              )}
            </div>
            {settings.zenMode.active && (
              <button
                type="button"
                onClick={stopZenMode}
                className="flex items-center gap-1.5 rounded-full bg-[#BFE8C4] px-3 py-1.5 text-[11px] font-semibold text-[#101214]"
              >
                <Moon size={12} />
                Zen On
              </button>
            )}
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setArrangeMode(!arrangeMode)}
              className={`flex h-8 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold backdrop-blur-xl transition ${
                arrangeMode
                  ? 'border-[#C5F135] bg-[#C5F135] text-[#101214]'
                  : 'border-white/14 bg-black/32 text-white/85 hover:bg-black/50'
              }`}
              title="Arrange Mode (or right-click wallpaper)"
            >
              {arrangeMode ? <Check size={12} /> : <Move size={12} />}
              {arrangeMode ? 'Done' : 'Arrange'}
            </button>
            <button
              type="button"
              onClick={() => openCustomize(null)}
              className="flex h-8 items-center gap-1.5 rounded-full border border-white/14 bg-black/32 px-3 text-[11px] font-semibold text-white/90 backdrop-blur-xl transition hover:bg-black/50"
            >
              <SlidersHorizontal size={12} style={{ color: accent }} />
              Studio
            </button>
          </div>
        </div>
      )}

      {/* Draggable Home Clock */}
      {!appListOpen && !foldersDrawerOpen && (
        <HomeClockView
          clock={settings.clock}
          arrangeMode={arrangeMode}
          onMove={(xFraction, yFraction) =>
            updateSettings((prev) => ({ ...prev, clock: { ...prev.clock, xFraction, yFraction } }))
          }
          onTap={() => openCustomize('clock')}
        />
      )}

      {/* Home Pinned Widgets */}
      {!appListOpen && !foldersDrawerOpen && <WidgetLayer />}

      {/* Floating Music Player */}
      {!appListOpen && !foldersDrawerOpen && (
        <MusicPlayerCard
          settings={settings.musicPlayer}
          media={media}
          surface={settings.uiSurface}
          arrangeMode={arrangeMode}
          onTogglePlay={toggleMusic}
          onPrev={prevTrack}
          onNext={nextTrack}
          onSeek={seekTrack}
          onMove={(xFraction, yFraction) =>
            updateSettings((prev) => ({ ...prev, musicPlayer: { ...prev.musicPlayer, xFraction, yFraction } }))
          }
        />
      )}

      {/* Edge Alphabet Rail on Home Screen */}
      {!appListOpen && !foldersDrawerOpen && !arrangeMode && (
        <AlphabetIndexBar
          settings={settings.alphabetNav}
          onSelectLetter={() => setAppListOpen(true)}
        />
      )}

      {/* Floating Quick-Launch + Button */}
      {!appListOpen && !foldersDrawerOpen && (
        <FloatingShortcutButton
          settings={settings.floatingButton}
          arrangeMode={arrangeMode}
          onMove={(xFraction, yFraction) =>
            updateSettings((prev) => ({ ...prev, floatingButton: { ...prev.floatingButton, xFraction, yFraction } }))
          }
          onTriggerSlot={dispatchFloatingSlot}
        />
      )}

      {/* Subtle Bottom Navigation Hints for Effortless Web/Desktop Use */}
      {!appListOpen && !foldersDrawerOpen && !arrangeMode && (
        <div className="pointer-events-none absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          <button
            type="button"
            onClick={() => setFoldersDrawerOpen(true)}
            className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/14 bg-black/38 px-3.5 py-2 text-xs font-medium text-white/90 backdrop-blur-xl transition hover:bg-black/55 active:scale-95"
          >
            <ChevronLeft size={14} style={{ color: accent }} />
            Widgets
          </button>
          <button
            type="button"
            onClick={() => setAppListOpen(true)}
            className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/14 bg-black/38 px-3.5 py-2 text-xs font-medium text-white/90 backdrop-blur-xl transition hover:bg-black/55 active:scale-95"
          >
            Apps
            <ChevronRight size={14} style={{ color: accent }} />
          </button>
          {settings.secretGesture.enabled && (
            <button
              type="button"
              onClick={() => setSecretPadOpen(true)}
              className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/14 bg-black/38 px-3 py-2 text-xs font-medium text-white/80 backdrop-blur-xl transition hover:bg-black/55"
              title="Unlock Private Vault"
            >
              <Lock size={12} />
            </button>
          )}
        </div>
      )}

      {/* Arrange Mode Guidance Banner */}
      {arrangeMode && (
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-full border border-[#C5F135]/40 bg-black/80 px-4 py-2 text-xs font-medium text-white shadow-xl backdrop-blur-xl">
          Drag the clock, widgets, player, or + button to reposition
        </div>
      )}

      {/* Quick Access Panel (from Floating + long press) */}
      {quickPanelOpen && (
        <div
          className="absolute inset-0 z-40 flex items-center justify-center bg-black/45 p-5 backdrop-blur-sm"
          onClick={() => setQuickPanelOpen(false)}
        >
          <div
            className={`w-full max-w-xs rounded-[28px] border border-white/15 p-4 shadow-2xl ${
              isAlt ? 'bg-[#1C1F22]' : 'bg-[#14161A]/92 backdrop-blur-2xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-white/65">Quick Panel</span>
              <button
                type="button"
                onClick={() => setQuickPanelOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/75"
              >
                <X size={14} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {settings.floatingButton.quickShortcuts.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setQuickPanelOpen(false);
                    dispatchFloatingAction(s.actionType, s.targetPackage);
                  }}
                  className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-3 text-left text-xs font-semibold text-white hover:bg-white/14"
                >
                  <Sparkles size={14} style={{ color: accent }} />
                  <span className="truncate">{s.customLabel || FloatingActionLabel[s.actionType]}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setQuickPanelOpen(false);
                  playWelcomeChime(settings.general.welcomeSound);
                }}
                className="col-span-2 flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] py-2.5 text-xs font-medium text-white/80 hover:bg-white/12"
              >
                <Volume2 size={14} />
                Play Welcome Chime
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Left Widget Closet & Folders Drawer */}
      <LeftFoldersDrawer />

      {/* Right A-Z App List Overlay */}
      <AppListOverlay />

      {/* Secret Gesture Pad */}
      {secretPadOpen && (
        <SecretGesturePad
          title="Secret Gesture Vault"
          subtitle="Draw your saved symbol to unlock hidden apps"
          accentColor={accent}
          showTrail={settings.secretGesture.visualTrailFeedback}
          onComplete={(pts) => {
            const ok = evaluateSecretGesture(pts);
            if (ok) setSecretPadOpen(false);
            return ok;
          }}
          onCancel={() => setSecretPadOpen(false)}
          onUsePin={
            settings.secretGesture.hasRecoveryPin
              ? () => {
                  setSecretPadOpen(false);
                  setVaultOpen(true);
                }
              : undefined
          }
        />
      )}

      {/* Usage Breaker / Zen Mode / App Lock Gates */}
      {activeGate && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/75 p-5 backdrop-blur-xl">
          <div className="w-full max-w-sm rounded-[28px] border border-white/15 bg-[#16181C] p-6 text-center shadow-2xl">
            <div
              className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl"
              style={{
                backgroundColor:
                  activeGate.kind === 'zen_blocked'
                    ? 'rgba(191,232,196,0.2)'
                    : activeGate.kind === 'limit_reached' || activeGate.kind === 'global_break'
                      ? 'rgba(244,101,93,0.2)'
                      : 'rgba(247,197,43,0.2)',
                color:
                  activeGate.kind === 'zen_blocked'
                    ? '#BFE8C4'
                    : activeGate.kind === 'limit_reached' || activeGate.kind === 'global_break'
                      ? '#F4655D'
                      : '#F7C52B',
              }}
            >
              {activeGate.kind === 'app_lock' || activeGate.kind === 'pin_prompt' ? (
                <Lock size={22} />
              ) : activeGate.kind === 'zen_blocked' ? (
                <Moon size={22} />
              ) : (
                <ShieldAlert size={22} />
              )}
            </div>

            {activeGate.kind === 'mindful_pause' && (
              <>
                <h3 className="text-lg font-bold text-white">Take a breath</h3>
                <p className="mt-1.5 text-xs text-white/60">
                  Do you intend to open {activeGate.app?.label} right now?
                </p>
                <div className="my-5 text-4xl font-bold tabular-nums" style={{ color: accent }}>
                  {activeGate.countdownSec ?? 0}s
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={dismissGate}
                    className="flex-1 rounded-full bg-white/10 py-2.5 text-xs font-semibold text-white"
                  >
                    Stay focused
                  </button>
                  <button
                    type="button"
                    disabled={(activeGate.countdownSec ?? 0) > 0}
                    onClick={() => confirmGateLaunch(false)}
                    className="flex-1 rounded-full py-2.5 text-xs font-semibold transition disabled:opacity-35"
                    style={{ backgroundColor: accent, color: isAlt ? '#101214' : '#FFFFFF' }}
                  >
                    Continue
                  </button>
                </div>
              </>
            )}

            {activeGate.kind === 'limit_reached' && (
              <>
                <h3 className="text-lg font-bold text-white">Daily limit reached</h3>
                <p className="mt-1.5 text-xs text-white/60">
                  You reached your calm budget for {activeGate.app?.label} today.
                </p>
                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    onClick={dismissGate}
                    className="flex-1 rounded-full bg-white/10 py-2.5 text-xs font-semibold text-white"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => confirmGateLaunch(true)}
                    className="flex-1 rounded-full bg-[#F7C52B] py-2.5 text-xs font-semibold text-[#101214]"
                  >
                    5m pass
                  </button>
                </div>
              </>
            )}

            {activeGate.kind === 'zen_blocked' && (
              <>
                <h3 className="text-lg font-bold text-white">Paused for Zen Mode</h3>
                <p className="mt-1.5 text-xs text-white/60">
                  {activeGate.app?.label} is tucked away while your focus session runs.
                </p>
                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    onClick={dismissGate}
                    className="flex-1 rounded-full bg-[#BFE8C4] py-2.5 text-xs font-semibold text-[#101214]"
                  >
                    Back to calm
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      stopZenMode();
                      confirmGateLaunch(false);
                    }}
                    className="flex-1 rounded-full bg-white/10 py-2.5 text-xs font-semibold text-white"
                  >
                    End Zen
                  </button>
                </div>
              </>
            )}

            {activeGate.kind === 'global_break' && (
              <>
                <h3 className="text-lg font-bold text-white">Mindful break active</h3>
                <p className="mt-1.5 text-xs text-white/60">
                  Apps are resting until your break ends.
                </p>
                <button
                  type="button"
                  onClick={dismissGate}
                  className="mt-5 w-full rounded-full bg-white/12 py-2.5 text-xs font-semibold text-white"
                >
                  Back to wallpaper
                </button>
              </>
            )}

            {(activeGate.kind === 'app_lock' || activeGate.kind === 'pin_prompt') && (
              <>
                <h3 className="text-lg font-bold text-white">
                  {activeGate.purpose === 'open_vault' ? 'Unlock Private Vault' : `Unlock ${activeGate.app?.label}`}
                </h3>
                <p className="mt-1 text-xs text-white/55">Enter your security PIN to continue</p>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const ok = await verifyGatePin(pinInput);
                    if (!ok) {
                      setPinError(true);
                      setPinInput('');
                    } else {
                      setPinError(false);
                      setPinInput('');
                    }
                  }}
                  className="mt-4"
                >
                  <input
                    type="password"
                    inputMode="numeric"
                    value={pinInput}
                    onChange={(e) => {
                      setPinInput(e.target.value);
                      setPinError(false);
                    }}
                    placeholder="••••"
                    className="w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-center text-lg tracking-[0.4em] text-white focus:outline-none"
                    autoFocus
                  />
                  {pinError && <div className="mt-2 text-xs text-red-400">Incorrect PIN</div>}
                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPinInput('');
                        setPinError(false);
                        dismissGate();
                      }}
                      className="flex-1 rounded-full bg-white/10 py-2.5 text-xs font-semibold text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 rounded-full py-2.5 text-xs font-semibold"
                      style={{ backgroundColor: accent, color: isAlt ? '#101214' : '#FFFFFF' }}
                    >
                      Unlock
                    </button>
                  </div>
                </form>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => startZenMode(15)}
                    className="text-[11px] text-white/40 hover:text-white/70"
                  >
                    Or start a 15m Zen session
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
