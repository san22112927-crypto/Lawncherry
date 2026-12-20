import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  AMBIENT_TRACKS,
  DEFAULT_APPS,
  DEFAULT_FOLDERS,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_USAGE_MINUTES,
  DEFAULT_USAGE_RULES,
  DEFAULT_WIDGETS,
} from '../data/defaultData';
import { DEFAULT_STUDIO_CONFIG, getDesignSystemById, sanitizeStudioConfig } from '../data/designSystems';
import { BUILT_IN_THEMES, createDefaultSettings, settingsToTheme } from '../data/themes';
import { SavedStudioPreset, StudioConfig } from '../types/studio';
import {
  AppFolder,
  AppNotificationSummary,
  AppUsageRule,
  CustomizeSectionId,
  FloatingActionType,
  FloatingGestureSlot,
  InstalledApp,
  LauncherSettings,
  LauncherUiSurface,
  MediaPlaybackState,
  ModularTheme,
  PlacedWidget,
  ThemeModuleType,
  WidgetOrientation,
  WidgetPlacementArea,
  WidgetShape,
  WidgetType,
} from '../types/launcher';
import { playWelcomeChime, setAmbientPlayback, triggerHaptic } from '../utils/audio';
import { GesturePoint, hashPinSecure, matchGestureScore, normalizeGesture, verifyPin } from '../utils/unistroke';

export type ActiveRoute = 'home' | 'customize';

export interface ActiveGate {
  kind: 'mindful_pause' | 'limit_reached' | 'zen_blocked' | 'app_lock' | 'global_break' | 'pin_prompt';
  app?: InstalledApp;
  countdownSec?: number;
  purpose?: 'unlock_app' | 'open_vault';
}

interface LauncherContextValue {
  settings: LauncherSettings;
  updateSettings: (updater: (prev: LauncherSettings) => LauncherSettings) => void;
  themes: ModularTheme[];
  customThemes: ModularTheme[];
  activeTheme: ModularTheme;
  apps: InstalledApp[];
  folders: AppFolder[];
  widgets: PlacedWidget[];
  notifications: AppNotificationSummary[];
  usageMinutes: Record<string, number>;
  usageRules: AppUsageRule[];
  quickNote: string;
  setQuickNote: (val: string) => void;
  media: MediaPlaybackState;
  route: ActiveRoute;
  customizeSection: CustomizeSectionId | null;
  openCustomize: (section?: CustomizeSectionId | null) => void;
  closeCustomize: () => void;
  appListOpen: boolean;
  setAppListOpen: (open: boolean) => void;
  foldersDrawerOpen: boolean;
  setFoldersDrawerOpen: (open: boolean) => void;
  arrangeMode: boolean;
  setArrangeMode: (enabled: boolean) => void;
  vaultOpen: boolean;
  setVaultOpen: (open: boolean) => void;
  quickPanelOpen: boolean;
  setQuickPanelOpen: (open: boolean) => void;
  activeGate: ActiveGate | null;
  dismissGate: () => void;
  confirmGateLaunch: (grantPass?: boolean) => void;
  verifyGatePin: (pin: string) => Promise<boolean>;
  toast: string | null;
  showToast: (msg: string) => void;
  // Theme actions
  setUiSurface: (surface: LauncherUiSurface) => void;
  applyTheme: (theme: ModularTheme) => void;
  applyThemeModule: (theme: ModularTheme, mod: ThemeModuleType) => void;
  remixVibe: () => void;
  saveCurrentAsTheme: (name: string) => ModularTheme;
  importCustomTheme: (theme: ModularTheme) => void;
  deleteCustomTheme: (id: string) => void;
  // App actions
  launchApp: (app: InstalledApp, bypassGates?: boolean) => void;
  updateApp: (packageName: string, patch: Partial<InstalledApp>) => void;
  addCustomApp: (app: InstalledApp) => void;
  removeApp: (packageName: string) => void;
  // Folder & Widget actions
  addFolder: (name: string, packages: string[]) => void;
  updateFolder: (id: number, patch: Partial<AppFolder>) => void;
  deleteFolder: (id: number) => void;
  moveFolder: (id: number, delta: -1 | 1) => void;
  addWidget: (type: WidgetType, label: string, area: WidgetPlacementArea, linkedFolderId?: number) => void;
  updateWidget: (id: number, patch: Partial<PlacedWidget>) => void;
  deleteWidget: (id: number) => void;
  moveWidgetOrder: (id: number, delta: -1 | 1) => void;
  copyWidgetToHome: (id: number) => void;
  cycleWidgetShape: (id: number) => void;
  cycleWidgetOrientation: (id: number) => void;
  // Notifications
  replyNotification: (packageName: string, text: string) => void;
  dismissNotification: (packageName: string) => void;
  // Usage & Zen
  updateUsageRule: (rule: AppUsageRule) => void;
  removeUsageRule: (packageName: string) => void;
  startZenMode: (minutes?: number) => void;
  stopZenMode: () => void;
  startGlobalBreak: (minutes: number) => void;
  // Secret gesture & PIN
  saveSecretGesture: (points: GesturePoint[]) => boolean;
  clearSecretGesture: () => void;
  evaluateSecretGesture: (points: GesturePoint[]) => boolean;
  saveRecoveryPin: (pin: string) => Promise<void>;
  clearRecoveryPin: () => void;
  // Music
  toggleMusic: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seekTrack: (posMs: number) => void;
  // Floating shortcut dispatch
  dispatchFloatingSlot: (slot: FloatingGestureSlot) => void;
  dispatchFloatingAction: (action: FloatingActionType, targetPackage?: string | null) => void;
  // Focus timer (Pomodoro widget)
  timerSecondsLeft: number;
  timerRunning: boolean;
  toggleTimer: () => void;
  resetTimer: (minutes?: number) => void;
  // Modular Studio Engine (Left Wing & Customization Studio)
  studioConfig: StudioConfig;
  previousStudioConfig: StudioConfig | null;
  savedPresets: SavedStudioPreset[];
  applyStudioConfig: (config: StudioConfig, toastMsg?: string) => void;
  restorePreviousStudioConfig: () => void;
  resetStudioConfig: () => void;
  saveStudioPreset: (name: string, description: string, config?: StudioConfig) => SavedStudioPreset;
  renameStudioPreset: (id: string, name: string, description?: string) => void;
  duplicateStudioPreset: (id: string) => SavedStudioPreset | null;
  deleteStudioPreset: (id: string) => void;
  // Reset all
  resetAllData: () => void;
}

const STORAGE_KEY = 'lawncher_web_state_v1';

interface PersistedState {
  settings: LauncherSettings;
  customThemes: ModularTheme[];
  apps: InstalledApp[];
  folders: AppFolder[];
  widgets: PlacedWidget[];
  usageMinutes: Record<string, number>;
  usageRules: AppUsageRule[];
  quickNote: string;
  secretTemplate: GesturePoint[] | null;
  pinHash: string | null;
  studioConfig?: StudioConfig;
  previousStudioConfig?: StudioConfig | null;
  savedPresets?: SavedStudioPreset[];
}

function loadState(): Partial<PersistedState> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<PersistedState>;
  } catch {
    return {};
  }
}

const SHAPE_CYCLE: WidgetShape[] = [
  WidgetShape.ROUNDED,
  WidgetShape.SQUIRCLE,
  WidgetShape.PILL,
  WidgetShape.CUT_CORNER,
  WidgetShape.SQUARE,
];

const ORIENTATION_CYCLE: WidgetOrientation[] = [
  WidgetOrientation.HORIZONTAL,
  WidgetOrientation.VERTICAL,
  WidgetOrientation.SQUARE,
];

const LauncherContext = createContext<LauncherContextValue | null>(null);

export const LauncherProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => loadState(), []);

  const [settings, setSettings] = useState<LauncherSettings>(() => {
    const def = createDefaultSettings();
    if (!initial.settings) return def;
    return {
      ...def,
      ...initial.settings,
      clock: { ...def.clock, ...(initial.settings.clock ?? {}) },
      appList: { ...def.appList, ...(initial.settings.appList ?? {}) },
      alphabetNav: { ...def.alphabetNav, ...(initial.settings.alphabetNav ?? {}) },
      floatingButton: {
        ...def.floatingButton,
        ...(initial.settings.floatingButton ?? {}),
        bindings: { ...def.floatingButton.bindings, ...(initial.settings.floatingButton?.bindings ?? {}) },
      },
      wallpaper: { ...def.wallpaper, ...(initial.settings.wallpaper ?? {}) },
      musicPlayer: { ...def.musicPlayer, ...(initial.settings.musicPlayer ?? {}) },
      widgetDashboard: { ...def.widgetDashboard, ...(initial.settings.widgetDashboard ?? {}) },
      secretGesture: { ...def.secretGesture, ...(initial.settings.secretGesture ?? {}) },
      notifications: { ...def.notifications, ...(initial.settings.notifications ?? {}) },
      appLock: { ...def.appLock, ...(initial.settings.appLock ?? {}) },
      zenMode: { ...def.zenMode, ...(initial.settings.zenMode ?? {}) },
      usageBreaker: { ...def.usageBreaker, ...(initial.settings.usageBreaker ?? {}) },
      general: { ...def.general, ...(initial.settings.general ?? {}) },
    };
  });

  const [customThemes, setCustomThemes] = useState<ModularTheme[]>(initial.customThemes ?? []);
  const [apps, setApps] = useState<InstalledApp[]>(initial.apps ?? DEFAULT_APPS);
  const [folders, setFolders] = useState<AppFolder[]>(initial.folders ?? DEFAULT_FOLDERS);
  const [widgets, setWidgets] = useState<PlacedWidget[]>(initial.widgets ?? DEFAULT_WIDGETS);
  const [notifications, setNotifications] = useState<AppNotificationSummary[]>(DEFAULT_NOTIFICATIONS);
  const [usageMinutes, setUsageMinutes] = useState<Record<string, number>>(initial.usageMinutes ?? DEFAULT_USAGE_MINUTES);
  const [usageRules, setUsageRules] = useState<AppUsageRule[]>(initial.usageRules ?? DEFAULT_USAGE_RULES);
  const [quickNote, setQuickNote] = useState<string>(
    initial.quickNote ?? 'Ship calm interfaces. Protect deep focus blocks before noon.',
  );
  const [secretTemplate, setSecretTemplate] = useState<GesturePoint[] | null>(initial.secretTemplate ?? null);
  const [pinHash, setPinHash] = useState<string | null>(initial.pinHash ?? null);
  const [studioConfig, setStudioConfig] = useState<StudioConfig>(() =>
    initial.studioConfig ? sanitizeStudioConfig(initial.studioConfig) : structuredClone(DEFAULT_STUDIO_CONFIG),
  );
  const [previousStudioConfig, setPreviousStudioConfig] = useState<StudioConfig | null>(() =>
    initial.previousStudioConfig ? sanitizeStudioConfig(initial.previousStudioConfig) : null,
  );
  const [savedPresets, setSavedPresets] = useState<SavedStudioPreset[]>(() => initial.savedPresets ?? []);

  const [route, setRoute] = useState<ActiveRoute>('home');
  const [customizeSection, setCustomizeSection] = useState<CustomizeSectionId | null>(null);
  const [appListOpen, setAppListOpen] = useState(false);
  const [foldersDrawerOpen, setFoldersDrawerOpen] = useState(false);
  const [arrangeMode, setArrangeMode] = useState(false);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [quickPanelOpen, setQuickPanelOpen] = useState(false);
  const [activeGate, setActiveGate] = useState<ActiveGate | null>(null);
  const [unlockedApps, setUnlockedApps] = useState<Record<string, number>>({});
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const [media, setMedia] = useState<MediaPlaybackState>({
    isActive: false,
    trackIndex: 0,
    title: AMBIENT_TRACKS[0].title,
    artist: AMBIENT_TRACKS[0].artist,
    album: AMBIENT_TRACKS[0].album,
    isPlaying: false,
    durationMs: AMBIENT_TRACKS[0].durationMs,
    positionMs: 42000,
    outputDeviceName: 'Web Audio Synth',
  });

  const [timerSecondsLeft, setTimerSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    try {
      const payload: PersistedState = {
        settings,
        customThemes,
        apps,
        folders,
        widgets,
        usageMinutes,
        usageRules,
        quickNote,
        secretTemplate,
        pinHash,
        studioConfig,
        previousStudioConfig,
        savedPresets,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // storage quota exceeded, ignore gracefully
    }
  }, [settings, customThemes, apps, folders, widgets, usageMinutes, usageRules, quickNote, secretTemplate, pinHash, studioConfig, previousStudioConfig, savedPresets]);

  // Ambient music playback timer
  useEffect(() => {
    if (!media.isPlaying) {
      setAmbientPlayback(false);
      return;
    }
    const track = AMBIENT_TRACKS[media.trackIndex] ?? AMBIENT_TRACKS[0];
    setAmbientPlayback(true, track.baseHz);
    const id = window.setInterval(() => {
      setMedia((prev) => {
        if (!prev.isPlaying) return prev;
        const nextPos = prev.positionMs + 500;
        if (nextPos >= prev.durationMs) {
          const nextIdx = (prev.trackIndex + 1) % AMBIENT_TRACKS.length;
          const t = AMBIENT_TRACKS[nextIdx];
          return {
            ...prev,
            trackIndex: nextIdx,
            title: t.title,
            artist: t.artist,
            album: t.album,
            durationMs: t.durationMs,
            positionMs: 0,
          };
        }
        return { ...prev, positionMs: nextPos };
      });
    }, 500);
    return () => window.clearInterval(id);
  }, [media.isPlaying, media.trackIndex]);

  // Stop ambient audio on unmount
  useEffect(() => () => setAmbientPlayback(false), []);

  // Pomodoro focus timer
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSecondsLeft((s) => {
        if (s <= 1) {
          setTimerRunning(false);
          playWelcomeChime(settings.general.welcomeSound);
          showToast('Focus session complete');
          return 25 * 60;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, settings.general.welcomeSound, showToast]);

  // Mindful pause countdown
  useEffect(() => {
    if (!activeGate || activeGate.kind !== 'mindful_pause' || !activeGate.countdownSec || activeGate.countdownSec <= 0) {
      return;
    }
    const id = window.setTimeout(() => {
      setActiveGate((g) => (g && g.kind === 'mindful_pause' ? { ...g, countdownSec: Math.max(0, (g.countdownSec ?? 0) - 1) } : g));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [activeGate]);

  // Auto-expire Zen mode
  useEffect(() => {
    if (!settings.zenMode.active || settings.zenMode.endsAtEpochMillis <= 0) return;
    const remaining = settings.zenMode.endsAtEpochMillis - Date.now();
    if (remaining <= 0) {
      setSettings((s) => ({ ...s, zenMode: { ...s.zenMode, active: false, endsAtEpochMillis: 0 } }));
      return;
    }
    const id = window.setTimeout(() => {
      setSettings((s) => ({ ...s, zenMode: { ...s.zenMode, active: false, endsAtEpochMillis: 0 } }));
      showToast('Zen Mode ended');
    }, Math.min(remaining, 2147483000));
    return () => window.clearTimeout(id);
  }, [settings.zenMode.active, settings.zenMode.endsAtEpochMillis, showToast]);

  const updateSettings = useCallback((updater: (prev: LauncherSettings) => LauncherSettings) => {
    setSettings((prev) => updater(prev));
  }, []);

  const themes = useMemo(() => [...BUILT_IN_THEMES, ...customThemes], [customThemes]);
  const activeTheme = useMemo(
    () => themes.find((t) => t.id === settings.activeThemeId) ?? BUILT_IN_THEMES[0],
    [themes, settings.activeThemeId],
  );

  const openCustomize = useCallback((section: CustomizeSectionId | null = null) => {
    setAppListOpen(false);
    setFoldersDrawerOpen(false);
    setQuickPanelOpen(false);
    setArrangeMode(false);
    setCustomizeSection(section);
    setRoute('customize');
  }, []);

  const closeCustomize = useCallback(() => {
    if (customizeSection) {
      setCustomizeSection(null);
    } else {
      setRoute('home');
    }
  }, [customizeSection]);

  const setUiSurface = useCallback(
    (surface: LauncherUiSurface) => {
      setSettings((prev) => ({
        ...prev,
        uiSurface: surface,
        activeThemeId: surface === LauncherUiSurface.ALTERNATIVE_UI ? 'theme_lc_studio' : 'theme_ember_glass',
        clock: {
          ...prev.clock,
          accentColorArgb: surface === LauncherUiSurface.ALTERNATIVE_UI ? 0xffc5f135 : 0xffff5a14,
        },
        alphabetNav: {
          ...prev.alphabetNav,
          activeColorArgb: surface === LauncherUiSurface.ALTERNATIVE_UI ? 0xffc5f135 : 0xffff5a14,
        },
        floatingButton: {
          ...prev.floatingButton,
          colorArgb: surface === LauncherUiSurface.ALTERNATIVE_UI ? 0xffc5f135 : 0xffff5a14,
          iconColorArgb: surface === LauncherUiSurface.ALTERNATIVE_UI ? 0xff101214 : 0xffffffff,
        },
      }));
      triggerHaptic(settings.general.hapticFeedback, 10);
      showToast(surface === LauncherUiSurface.ALTERNATIVE_UI ? 'Switched to Alternative UI (Lc Studio)' : 'Switched to Glass UI (Ember Glass)');
    },
    [settings.general.hapticFeedback, showToast],
  );

  const applyTheme = useCallback(
    (theme: ModularTheme) => {
      setSettings((prev) => ({
        ...prev,
        activeThemeId: theme.id,
        uiSurface: theme.uiSurface,
        clock: { ...theme.clock, xFraction: prev.clock.xFraction, yFraction: prev.clock.yFraction },
        appList: { ...theme.appList },
        widgetDashboard: { ...theme.widgetDashboard },
        alphabetNav: { ...theme.alphabetNav },
        wallpaper: { ...theme.wallpaper, customUri: prev.wallpaper.customUri },
        floatingButton: {
          ...theme.floatingButton,
          xFraction: prev.floatingButton.xFraction,
          yFraction: prev.floatingButton.yFraction,
          bindings: prev.floatingButton.bindings,
          quickShortcuts: prev.floatingButton.quickShortcuts,
        },
        musicPlayer: {
          ...theme.musicPlayer,
          enabled: prev.musicPlayer.enabled,
          alwaysShowWhenIdle: prev.musicPlayer.alwaysShowWhenIdle,
        },
      }));
      triggerHaptic(settings.general.hapticFeedback, 15);
      showToast(`Applied ${theme.name}`);
    },
    [settings.general.hapticFeedback, showToast],
  );

  const applyThemeModule = useCallback(
    (theme: ModularTheme, mod: ThemeModuleType) => {
      setSettings((prev) => {
        switch (mod) {
          case ThemeModuleType.UI_SURFACE:
            return { ...prev, uiSurface: theme.uiSurface };
          case ThemeModuleType.CLOCK:
            return { ...prev, clock: { ...theme.clock, xFraction: prev.clock.xFraction, yFraction: prev.clock.yFraction } };
          case ThemeModuleType.FONT:
            return {
              ...prev,
              clock: { ...prev.clock, font: theme.clock.font },
              appList: { ...prev.appList, font: theme.appList.font },
              alphabetNav: { ...prev.alphabetNav, font: theme.alphabetNav.font },
            };
          case ThemeModuleType.ICONS:
            return { ...prev, appList: { ...theme.appList } };
          case ThemeModuleType.WIDGET_GRID:
            return { ...prev, widgetDashboard: { ...theme.widgetDashboard } };
          case ThemeModuleType.ALPHABET:
            return { ...prev, alphabetNav: { ...theme.alphabetNav } };
          case ThemeModuleType.WALLPAPER_EFFECTS:
            return { ...prev, wallpaper: { ...theme.wallpaper, customUri: prev.wallpaper.customUri } };
          case ThemeModuleType.FLOATING_BUTTON:
            return {
              ...prev,
              floatingButton: {
                ...theme.floatingButton,
                xFraction: prev.floatingButton.xFraction,
                yFraction: prev.floatingButton.yFraction,
                bindings: prev.floatingButton.bindings,
                quickShortcuts: prev.floatingButton.quickShortcuts,
              },
            };
          case ThemeModuleType.MUSIC_PLAYER:
            return { ...prev, musicPlayer: { ...theme.musicPlayer, enabled: prev.musicPlayer.enabled, alwaysShowWhenIdle: prev.musicPlayer.alwaysShowWhenIdle } };
          default:
            return prev;
        }
      });
      showToast(`Updated module from ${theme.name}`);
    },
    [showToast],
  );

  const remixVibe = useCallback(() => {
    const pool = BUILT_IN_THEMES.filter((t) => t.id !== settings.activeThemeId);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? BUILT_IN_THEMES[0];
    applyTheme(pick);
  }, [applyTheme, settings.activeThemeId]);

  const saveCurrentAsTheme = useCallback(
    (name: string) => {
      const created = settingsToTheme(settings, name);
      setCustomThemes((prev) => [created, ...prev]);
      setSettings((prev) => ({ ...prev, activeThemeId: created.id }));
      showToast(`Saved "${created.name}"`);
      return created;
    },
    [settings, showToast],
  );

  const importCustomTheme = useCallback(
    (theme: ModularTheme) => {
      setCustomThemes((prev) => [theme, ...prev]);
      applyTheme(theme);
    },
    [applyTheme],
  );

  const deleteCustomTheme = useCallback(
    (id: string) => {
      setCustomThemes((prev) => prev.filter((t) => t.id !== id));
      showToast('Deleted custom theme');
    },
    [showToast],
  );

  const performDirectAppLaunch = useCallback(
    (app: InstalledApp) => {
      setUsageMinutes((prev) => ({ ...prev, [app.packageName]: (prev[app.packageName] ?? 0) + 1 }));
      triggerHaptic(settings.general.hapticFeedback, 10);

      if (app.packageName === 'app.music') {
        setMedia((prev) => ({ ...prev, isActive: true, isPlaying: true }));
        setAppListOpen(false);
        setFoldersDrawerOpen(false);
        showToast('Playing ambient queue');
        return;
      }
      if (app.packageName === 'app.clock') {
        openCustomize('clock');
        return;
      }
      if (app.packageName === 'app.focus') {
        setTimerRunning(true);
        setFoldersDrawerOpen(true);
        setAppListOpen(false);
        showToast('Focus timer running in Widget Closet');
        return;
      }
      if (app.packageName === 'app.notes') {
        setFoldersDrawerOpen(true);
        setAppListOpen(false);
        showToast('Quick Note opened');
        return;
      }
      if (app.url) {
        showToast(`Ready to open ${app.label}`);
      } else {
        showToast(`Launched ${app.customLabel || app.label}`);
      }
      setAppListOpen(false);
    },
    [openCustomize, settings.general.hapticFeedback, showToast],
  );

  const launchApp = useCallback(
    (app: InstalledApp, bypassGates = false) => {
      if (!bypassGates) {
        const now = Date.now();
        if (settings.usageBreaker.globalBreakUntilMillis > now) {
          setActiveGate({ kind: 'global_break', app });
          return;
        }
        if (settings.zenMode.active && app.isZenRestricted) {
          setActiveGate({ kind: 'zen_blocked', app });
          return;
        }
        const unlockedUntil = unlockedApps[app.packageName] ?? 0;
        if (app.isLocked && settings.appLock.enabled && unlockedUntil < now) {
          setActiveGate({ kind: 'app_lock', app, purpose: 'unlock_app' });
          return;
        }
        if (settings.usageBreaker.enabled) {
          const rule = usageRules.find((r) => r.packageName === app.packageName);
          if (rule && rule.allowPassUntilMillis < now) {
            const used = usageMinutes[app.packageName] ?? 0;
            if (used >= rule.dailyLimitMinutes) {
              setActiveGate({ kind: 'limit_reached', app });
              return;
            }
            if (rule.mindfulPauseEnabled) {
              setActiveGate({ kind: 'mindful_pause', app, countdownSec: settings.usageBreaker.pauseDelaySeconds });
              return;
            }
          }
        }
      }
      performDirectAppLaunch(app);
    },
    [performDirectAppLaunch, settings, unlockedApps, usageMinutes, usageRules],
  );

  const dismissGate = useCallback(() => setActiveGate(null), []);

  const confirmGateLaunch = useCallback(
    (grantPass = false) => {
      if (!activeGate?.app) {
        setActiveGate(null);
        return;
      }
      const target = activeGate.app;
      if (grantPass) {
        setUsageRules((prev) =>
          prev.map((r) =>
            r.packageName === target.packageName ? { ...r, allowPassUntilMillis: Date.now() + 5 * 60 * 1000 } : r,
          ),
        );
        showToast(`5m pass granted for ${target.label}`);
      }
      setActiveGate(null);
      performDirectAppLaunch(target);
    },
    [activeGate, performDirectAppLaunch, showToast],
  );

  const verifyGatePin = useCallback(
    async (pin: string) => {
      if (!pinHash) return true;
      const ok = await verifyPin(pin, pinHash);
      if (!ok) return false;
      if (activeGate?.purpose === 'unlock_app' && activeGate.app) {
        const app = activeGate.app;
        setUnlockedApps((prev) => ({
          ...prev,
          [app.packageName]: Date.now() + settings.appLock.graceTimeoutSeconds * 1000,
        }));
        setActiveGate(null);
        performDirectAppLaunch(app);
      } else if (activeGate?.purpose === 'open_vault') {
        setActiveGate(null);
        setVaultOpen(true);
      }
      return true;
    },
    [activeGate, performDirectAppLaunch, pinHash, settings.appLock.graceTimeoutSeconds],
  );

  const updateApp = useCallback((packageName: string, patch: Partial<InstalledApp>) => {
    setApps((prev) => prev.map((a) => (a.packageName === packageName ? { ...a, ...patch } : a)));
  }, []);

  const addCustomApp = useCallback(
    (app: InstalledApp) => {
      setApps((prev) => [...prev, app]);
      showToast(`Added ${app.label}`);
    },
    [showToast],
  );

  const removeApp = useCallback(
    (packageName: string) => {
      setApps((prev) => prev.filter((a) => a.packageName !== packageName));
      showToast('Removed app shortcut');
    },
    [showToast],
  );

  const addFolder = useCallback(
    (name: string, packages: string[]) => {
      setFolders((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: name.trim() || 'App Cluster',
          packages,
          columns: 2,
          showLabels: true,
          accentColorArgb: settings.clock.accentColorArgb,
          bgAlpha: 0.86,
          sortOrder: prev.length,
          showInCloset: true,
          showOnHome: false,
        },
      ]);
      showToast(`Created folder "${name.trim() || 'App Cluster'}"`);
    },
    [settings.clock.accentColorArgb, showToast],
  );

  const updateFolder = useCallback((id: number, patch: Partial<AppFolder>) => {
    setFolders((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  }, []);

  const deleteFolder = useCallback(
    (id: number) => {
      setFolders((prev) => prev.filter((f) => f.id !== id));
      showToast('Folder deleted');
    },
    [showToast],
  );

  const moveFolder = useCallback((id: number, delta: -1 | 1) => {
    setFolders((prev) => {
      const idx = prev.findIndex((f) => f.id === id);
      if (idx < 0) return prev;
      const target = idx + delta;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return next.map((f, i) => ({ ...f, sortOrder: i }));
    });
  }, []);

  const addWidget = useCallback(
    (type: WidgetType, label: string, area: WidgetPlacementArea, linkedFolderId = 0) => {
      setWidgets((prev) => {
        const id = Date.now() + Math.floor(Math.random() * 100);
        const onHome = area === WidgetPlacementArea.HOME_SCREEN;
        return [
          ...prev,
          {
            id,
            widgetType: type,
            label,
            xFraction: 0.06,
            yFraction: onHome ? 0.56 : 0.64,
            widthFraction: 0.88,
            heightDp: type === WidgetType.BUILTIN_QUICK_TOGGLES ? 132 : type === WidgetType.BUILTIN_QUOTES_MANTRA ? 118 : 162,
            alpha: settings.widgetDashboard.cardAlpha,
            cornerRadiusDp: settings.widgetDashboard.cardCornerRadiusDp,
            showCardBackground: true,
            stackGroupId: null,
            stackOrder: 0,
            linkedFolderId,
            showOnHome: onHome,
            leftOrder: prev.length,
            widgetShape: WidgetShape.ROUNDED,
            orientation: WidgetOrientation.HORIZONTAL,
            placementArea: area,
          },
        ];
      });
      showToast(`Added ${label}`);
    },
    [settings.widgetDashboard.cardAlpha, settings.widgetDashboard.cardCornerRadiusDp, showToast],
  );

  const updateWidget = useCallback((id: number, patch: Partial<PlacedWidget>) => {
    setWidgets((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  }, []);

  const deleteWidget = useCallback(
    (id: number) => {
      setWidgets((prev) => prev.filter((w) => w.id !== id));
      showToast('Removed widget');
    },
    [showToast],
  );

  const moveWidgetOrder = useCallback((id: number, delta: -1 | 1) => {
    setWidgets((prev) => {
      const sorted = [...prev].sort((a, b) => a.leftOrder - b.leftOrder);
      const idx = sorted.findIndex((w) => w.id === id);
      if (idx < 0) return prev;
      const target = idx + delta;
      if (target < 0 || target >= sorted.length) return prev;
      const [item] = sorted.splice(idx, 1);
      sorted.splice(target, 0, item);
      return sorted.map((w, i) => ({ ...w, leftOrder: i }));
    });
  }, []);

  const copyWidgetToHome = useCallback(
    (id: number) => {
      setWidgets((prev) => {
        const src = prev.find((w) => w.id === id);
        if (!src) return prev;
        return [
          ...prev,
          {
            ...src,
            id: Date.now() + Math.floor(Math.random() * 100),
            showOnHome: true,
            placementArea: WidgetPlacementArea.HOME_SCREEN,
            yFraction: 0.56,
          },
        ];
      });
      showToast('Copied widget to Home Screen');
    },
    [showToast],
  );

  const cycleWidgetShape = useCallback((id: number) => {
    setWidgets((prev) =>
      prev.map((w) => {
        if (w.id !== id) return w;
        const i = SHAPE_CYCLE.indexOf(w.widgetShape);
        return { ...w, widgetShape: SHAPE_CYCLE[(i + 1) % SHAPE_CYCLE.length] };
      }),
    );
  }, []);

  const cycleWidgetOrientation = useCallback((id: number) => {
    setWidgets((prev) =>
      prev.map((w) => {
        if (w.id !== id) return w;
        const i = ORIENTATION_CYCLE.indexOf(w.orientation);
        return { ...w, orientation: ORIENTATION_CYCLE[(i + 1) % ORIENTATION_CYCLE.length] };
      }),
    );
  }, []);

  const replyNotification = useCallback(
    (packageName: string, text: string) => {
      if (!text.trim()) return;
      setNotifications((prev) => prev.filter((n) => n.packageName !== packageName));
      showToast(`Replied: "${text.trim()}"`);
    },
    [showToast],
  );

  const dismissNotification = useCallback((packageName: string) => {
    setNotifications((prev) => prev.filter((n) => n.packageName !== packageName));
  }, []);

  const updateUsageRule = useCallback(
    (rule: AppUsageRule) => {
      setUsageRules((prev) => {
        const idx = prev.findIndex((r) => r.packageName === rule.packageName);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = rule;
          return next;
        }
        return [...prev, rule];
      });
      showToast('Saved usage rule');
    },
    [showToast],
  );

  const removeUsageRule = useCallback(
    (packageName: string) => {
      setUsageRules((prev) => prev.filter((r) => r.packageName !== packageName));
      showToast('Removed usage rule');
    },
    [showToast],
  );

  const startZenMode = useCallback(
    (minutes?: number) => {
      const dur = minutes ?? settings.zenMode.defaultDurationMinutes;
      setSettings((prev) => ({
        ...prev,
        zenMode: { ...prev.zenMode, active: true, endsAtEpochMillis: Date.now() + dur * 60 * 1000 },
      }));
      showToast(`Zen Mode active for ${dur}m`);
    },
    [settings.zenMode.defaultDurationMinutes, showToast],
  );

  const stopZenMode = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      zenMode: { ...prev.zenMode, active: false, endsAtEpochMillis: 0 },
    }));
    showToast('Zen Mode paused');
  }, [showToast]);

  const startGlobalBreak = useCallback(
    (minutes: number) => {
      setSettings((prev) => ({
        ...prev,
        usageBreaker: { ...prev.usageBreaker, globalBreakUntilMillis: Date.now() + minutes * 60 * 1000 },
      }));
      showToast(`Mindful break started (${minutes}m)`);
    },
    [showToast],
  );

  const saveSecretGesture = useCallback(
    (points: GesturePoint[]) => {
      const norm = normalizeGesture(points);
      if (norm.length === 0) return false;
      setSecretTemplate(norm);
      setSettings((prev) => ({
        ...prev,
        secretGesture: { ...prev.secretGesture, enabled: true, hasRecordedGesture: true },
      }));
      showToast('Secret gesture saved');
      return true;
    },
    [showToast],
  );

  const clearSecretGesture = useCallback(() => {
    setSecretTemplate(null);
    setSettings((prev) => ({
      ...prev,
      secretGesture: { ...prev.secretGesture, enabled: false, hasRecordedGesture: false },
    }));
    showToast('Secret gesture cleared');
  }, [showToast]);

  const evaluateSecretGesture = useCallback(
    (points: GesturePoint[]) => {
      if (!secretTemplate || secretTemplate.length === 0) return false;
      const score = matchGestureScore(points, secretTemplate);
      if (score >= 0.72) {
        triggerHaptic(settings.secretGesture.hapticFeedback, [14, 40, 14]);
        setVaultOpen(true);
        showToast(`Vault unlocked (${Math.round(score * 100)}% match)`);
        return true;
      }
      return false;
    },
    [secretTemplate, settings.secretGesture.hapticFeedback, showToast],
  );

  const saveRecoveryPin = useCallback(
    async (pin: string) => {
      const hashed = await hashPinSecure(pin);
      setPinHash(hashed);
      setSettings((prev) => ({
        ...prev,
        secretGesture: { ...prev.secretGesture, hasRecoveryPin: true },
        appLock: { ...prev.appLock, enabled: true },
      }));
      showToast('Security PIN saved');
    },
    [showToast],
  );

  const clearRecoveryPin = useCallback(() => {
    setPinHash(null);
    setSettings((prev) => ({
      ...prev,
      secretGesture: { ...prev.secretGesture, hasRecoveryPin: false },
      appLock: { ...prev.appLock, enabled: false },
    }));
    showToast('Security PIN removed');
  }, [showToast]);

  const toggleMusic = useCallback(() => {
    setMedia((prev) => ({ ...prev, isActive: true, isPlaying: !prev.isPlaying }));
  }, []);

  const nextTrack = useCallback(() => {
    setMedia((prev) => {
      const nextIdx = (prev.trackIndex + 1) % AMBIENT_TRACKS.length;
      const t = AMBIENT_TRACKS[nextIdx];
      return {
        ...prev,
        isActive: true,
        trackIndex: nextIdx,
        title: t.title,
        artist: t.artist,
        album: t.album,
        durationMs: t.durationMs,
        positionMs: 0,
      };
    });
  }, []);

  const prevTrack = useCallback(() => {
    setMedia((prev) => {
      const nextIdx = (prev.trackIndex - 1 + AMBIENT_TRACKS.length) % AMBIENT_TRACKS.length;
      const t = AMBIENT_TRACKS[nextIdx];
      return {
        ...prev,
        isActive: true,
        trackIndex: nextIdx,
        title: t.title,
        artist: t.artist,
        album: t.album,
        durationMs: t.durationMs,
        positionMs: 0,
      };
    });
  }, []);

  const seekTrack = useCallback((posMs: number) => {
    setMedia((prev) => ({ ...prev, positionMs: Math.max(0, Math.min(prev.durationMs, posMs)) }));
  }, []);

  const dispatchFloatingAction = useCallback(
    (action: FloatingActionType, targetPackage?: string | null) => {
      switch (action) {
        case FloatingActionType.OPEN_APP_LIST:
          setFoldersDrawerOpen(false);
          setAppListOpen(true);
          break;
        case FloatingActionType.OPEN_WIDGET_FOLDERS:
          setAppListOpen(false);
          setFoldersDrawerOpen(true);
          break;
        case FloatingActionType.OPEN_CUSTOMIZE:
          openCustomize(null);
          break;
        case FloatingActionType.OPEN_USAGE_BREAKER:
          openCustomize('usage');
          break;
        case FloatingActionType.OPEN_SYSTEM_SETTINGS:
        case FloatingActionType.OPEN_WIFI_SETTINGS:
          openCustomize('general');
          break;
        case FloatingActionType.TOGGLE_MUSIC:
          toggleMusic();
          break;
        case FloatingActionType.TOGGLE_ZEN_MODE:
          if (settings.zenMode.active) stopZenMode();
          else startZenMode();
          break;
        case FloatingActionType.PLAY_WELCOME_CHIME:
          playWelcomeChime(settings.general.welcomeSound);
          showToast('Played welcome chime');
          break;
        case FloatingActionType.REVEAL_HIDDEN_APPS:
          if (settings.secretGesture.hasRecoveryPin) {
            setActiveGate({ kind: 'pin_prompt', purpose: 'open_vault' });
          } else {
            setVaultOpen(true);
          }
          break;
        case FloatingActionType.OPEN_QUICK_PANEL:
          setQuickPanelOpen((v) => !v);
          break;
        case FloatingActionType.LAUNCH_APP: {
          const target = apps.find((a) => a.packageName === targetPackage) ?? apps[0];
          if (target) launchApp(target);
          break;
        }
        default:
          break;
      }
    },
    [apps, launchApp, openCustomize, settings.general.welcomeSound, settings.secretGesture.hasRecoveryPin, settings.zenMode.active, showToast, startZenMode, stopZenMode, toggleMusic],
  );

  const dispatchFloatingSlot = useCallback(
    (slot: FloatingGestureSlot) => {
      const binding = settings.floatingButton.bindings[slot];
      if (!binding || binding.actionType === FloatingActionType.NONE) return;
      dispatchFloatingAction(binding.actionType, binding.targetPackage);
    },
    [dispatchFloatingAction, settings.floatingButton.bindings],
  );

  const toggleTimer = useCallback(() => setTimerRunning((v) => !v), []);
  const resetTimer = useCallback((minutes = 25) => {
    setTimerRunning(false);
    setTimerSecondsLeft(minutes * 60);
  }, []);

  const applyStudioConfig = useCallback(
    (next: StudioConfig, toastMsg?: string) => {
      const sanitized = sanitizeStudioConfig(next);
      setPreviousStudioConfig(structuredClone(studioConfig));
      setStudioConfig(sanitized);
      triggerHaptic(settings.general.hapticFeedback, 12);
      showToast(toastMsg ?? `Applied ${getDesignSystemById(sanitized.baseSystemId).name}`);
    },
    [settings.general.hapticFeedback, showToast, studioConfig],
  );

  const restorePreviousStudioConfig = useCallback(() => {
    if (!previousStudioConfig) {
      showToast('No previous design to restore');
      return;
    }
    const current = structuredClone(studioConfig);
    setStudioConfig(structuredClone(previousStudioConfig));
    setPreviousStudioConfig(current);
    showToast('Restored previous design');
  }, [previousStudioConfig, showToast, studioConfig]);

  const resetStudioConfig = useCallback(() => {
    setPreviousStudioConfig(structuredClone(studioConfig));
    setStudioConfig(structuredClone(DEFAULT_STUDIO_CONFIG));
    showToast('Reset design engine to Obsidian Glass');
  }, [showToast, studioConfig]);

  const saveStudioPreset = useCallback(
    (name: string, description: string, config?: StudioConfig): SavedStudioPreset => {
      const target = sanitizeStudioConfig(config ?? studioConfig);
      const now = Date.now();
      const preset: SavedStudioPreset = {
        id: `preset_${now}_${Math.floor(Math.random() * 1000)}`,
        name: name.trim() || 'Custom Preset',
        description: description.trim() || `Based on ${getDesignSystemById(target.baseSystemId).name}`,
        createdAt: now,
        updatedAt: now,
        config: structuredClone(target),
      };
      setSavedPresets((prev) => [preset, ...prev]);
      showToast(`Saved preset "${preset.name}"`);
      return preset;
    },
    [showToast, studioConfig],
  );

  const renameStudioPreset = useCallback(
    (id: string, name: string, description?: string) => {
      setSavedPresets((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                name: name.trim() || p.name,
                description: description !== undefined ? description.trim() : p.description,
                updatedAt: Date.now(),
              }
            : p,
        ),
      );
      showToast('Updated preset');
    },
    [showToast],
  );

  const duplicateStudioPreset = useCallback(
    (id: string): SavedStudioPreset | null => {
      const source = savedPresets.find((p) => p.id === id);
      if (!source) return null;
      const now = Date.now();
      const copy: SavedStudioPreset = {
        ...structuredClone(source),
        id: `preset_${now}_${Math.floor(Math.random() * 1000)}`,
        name: `${source.name} Copy`,
        createdAt: now,
        updatedAt: now,
      };
      setSavedPresets((prev) => [copy, ...prev]);
      showToast(`Duplicated "${source.name}"`);
      return copy;
    },
    [savedPresets, showToast],
  );

  const deleteStudioPreset = useCallback(
    (id: string) => {
      setSavedPresets((prev) => prev.filter((p) => p.id !== id));
      showToast('Deleted preset');
    },
    [showToast],
  );

  const resetAllData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setSettings(createDefaultSettings());
    setCustomThemes([]);
    setApps(DEFAULT_APPS);
    setFolders(DEFAULT_FOLDERS);
    setWidgets(DEFAULT_WIDGETS);
    setUsageMinutes(DEFAULT_USAGE_MINUTES);
    setUsageRules(DEFAULT_USAGE_RULES);
    setQuickNote('Ship calm interfaces. Protect deep focus blocks before noon.');
    setSecretTemplate(null);
    setPinHash(null);
    setStudioConfig(structuredClone(DEFAULT_STUDIO_CONFIG));
    setPreviousStudioConfig(null);
    setSavedPresets([]);
    showToast('Reset LAWNCHER to defaults');
  }, [showToast]);

  const value: LauncherContextValue = {
    settings,
    updateSettings,
    themes,
    customThemes,
    activeTheme,
    apps,
    folders,
    widgets,
    notifications,
    usageMinutes,
    usageRules,
    quickNote,
    setQuickNote,
    media,
    route,
    customizeSection,
    openCustomize,
    closeCustomize,
    appListOpen,
    setAppListOpen,
    foldersDrawerOpen,
    setFoldersDrawerOpen,
    arrangeMode,
    setArrangeMode,
    vaultOpen,
    setVaultOpen,
    quickPanelOpen,
    setQuickPanelOpen,
    activeGate,
    dismissGate,
    confirmGateLaunch,
    verifyGatePin,
    toast,
    showToast,
    setUiSurface,
    applyTheme,
    applyThemeModule,
    remixVibe,
    saveCurrentAsTheme,
    importCustomTheme,
    deleteCustomTheme,
    launchApp,
    updateApp,
    addCustomApp,
    removeApp,
    addFolder,
    updateFolder,
    deleteFolder,
    moveFolder,
    addWidget,
    updateWidget,
    deleteWidget,
    moveWidgetOrder,
    copyWidgetToHome,
    cycleWidgetShape,
    cycleWidgetOrientation,
    replyNotification,
    dismissNotification,
    updateUsageRule,
    removeUsageRule,
    startZenMode,
    stopZenMode,
    startGlobalBreak,
    saveSecretGesture,
    clearSecretGesture,
    evaluateSecretGesture,
    saveRecoveryPin,
    clearRecoveryPin,
    toggleMusic,
    nextTrack,
    prevTrack,
    seekTrack,
    dispatchFloatingSlot,
    dispatchFloatingAction,
    timerSecondsLeft,
    timerRunning,
    toggleTimer,
    resetTimer,
    studioConfig,
    previousStudioConfig,
    savedPresets,
    applyStudioConfig,
    restorePreviousStudioConfig,
    resetStudioConfig,
    saveStudioPreset,
    renameStudioPreset,
    duplicateStudioPreset,
    deleteStudioPreset,
    resetAllData,
  };

  return <LauncherContext.Provider value={value}>{children}</LauncherContext.Provider>;
};

export function useLauncher(): LauncherContextValue {
  const ctx = useContext(LauncherContext);
  if (!ctx) throw new Error('useLauncher must be used within LauncherProvider');
  return ctx;
}
