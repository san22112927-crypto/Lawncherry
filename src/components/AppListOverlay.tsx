import React, { useMemo, useRef, useState } from 'react';
import {
  Bell,
  EyeOff,
  Lock,
  MoreHorizontal,
  Moon,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useLauncher } from '../context/LauncherContext';
import {
  AppListOrder,
  AppRowOrientation,
  InstalledApp,
  LauncherUiSurface,
  ListAlignment,
  NotificationPrivacyDefault,
} from '../types/launcher';
import { argbToHex, argbToRgba } from '../utils/color';
import { getFontFamilyCss } from '../utils/fonts';
import { AlphabetIndexBar } from './AlphabetIndexBar';
import { AppIcon } from './DoodleIcon';

interface Entry {
  kind: 'app' | 'safety' | 'settings';
  label: string;
  letter: string;
  app?: InstalledApp;
}

export const AppListOverlay: React.FC = () => {
  const {
    settings,
    apps,
    notifications,
    appListOpen,
    setAppListOpen,
    launchApp,
    updateApp,
    openCustomize,
    replyNotification,
    dismissNotification,
  } = useLauncher();

  const [query, setQuery] = useState('');
  const [editingApp, setEditingApp] = useState<InstalledApp | null>(null);
  const [renameVal, setRenameVal] = useState('');
  const [replyDraft, setReplyDraft] = useState<Record<string, string>>({});
  const [expandedNotif, setExpandedNotif] = useState<string | null>(null);
  const listContainerRef = useRef<HTMLDivElement | null>(null);

  const isAlt = settings.uiSurface === LauncherUiSurface.ALTERNATIVE_UI;
  const accent = isAlt ? '#C5F135' : argbToHex(settings.clock.accentColorArgb);
  const textColor = argbToHex(settings.appList.textColorArgb);
  const listFont = getFontFamilyCss(settings.appList.font);

  const visibleEntries = useMemo<Entry[]>(() => {
    const q = query.trim().toLowerCase();
    const baseApps: Entry[] = apps
      .filter((a) => !a.isHidden)
      .map((a) => {
        const label = a.customLabel || a.label;
        const first = label.trim().charAt(0).toUpperCase();
        return {
          kind: 'app' as const,
          label,
          letter: /[A-Z]/.test(first) ? first : '#',
          app: a,
        };
      });

    // Built-in entries natively grouped inside S block
    const systemEntries: Entry[] = [
      { kind: 'safety', label: 'Safety & Wellbeing', letter: 'S' },
      { kind: 'settings', label: 'Settings & Customize', letter: 'S' },
    ];

    let all = [...baseApps, ...systemEntries];
    if (q) {
      all = all.filter((e) => e.label.toLowerCase().includes(q));
    }

    all.sort((a, b) => a.label.localeCompare(b.label));
    if (
      settings.appList.listOrder === AppListOrder.REVERSE_ALPHABETICAL ||
      settings.appList.listOrder === AppListOrder.BOTTOM_UP
    ) {
      all.reverse();
    }
    return all;
  }, [apps, query, settings.appList.listOrder]);

  const availableLetters = useMemo(() => new Set(visibleEntries.map((e) => e.letter)), [visibleEntries]);

  const grouped = useMemo(() => {
    const groups: { letter: string; items: Entry[] }[] = [];
    for (const item of visibleEntries) {
      const last = groups[groups.length - 1];
      if (!last || last.letter !== item.letter) {
        groups.push({ letter: item.letter, items: [item] });
      } else {
        last.items.push(item);
      }
    }
    return groups;
  }, [visibleEntries]);

  if (!appListOpen) return null;

  const scrollToLetter = (letter: string) => {
    const el = listContainerRef.current?.querySelector(`[data-letter="${letter}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const alignClass =
    settings.appList.alignment === ListAlignment.CENTER
      ? 'justify-center text-center'
      : settings.appList.alignment === ListAlignment.END
        ? 'justify-end text-right'
        : 'justify-start text-left';

  const rowDir =
    settings.appList.rowOrientation === AppRowOrientation.ICON_END
      ? 'flex-row-reverse'
      : settings.appList.rowOrientation === AppRowOrientation.ICON_TOP
        ? 'flex-col items-center text-center'
        : 'flex-row';

  const gridCols = Math.max(1, Math.min(3, settings.appList.gridColumns));

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col overflow-hidden transition-opacity"
      style={{
        backgroundColor: argbToRgba(settings.appList.backgroundColorArgb, Math.max(0.58, settings.appList.backgroundAlpha)),
        backdropFilter: 'blur(24px)',
      }}
    >
      {/* Top Search Bar */}
      <div className="mx-auto flex w-full max-w-xl items-center gap-2 px-5 pb-3 pt-5">
        <div className="flex flex-1 items-center gap-2.5 rounded-full border border-white/14 bg-white/[0.08] px-4 py-2.5 backdrop-blur-xl">
          <Search size={16} className="shrink-0 text-white/55" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps, settings & focus..."
            className="w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="text-white/55 hover:text-white">
              <X size={14} />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => openCustomize('applist')}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/[0.08] text-white/80 hover:bg-white/15"
          title="App List Studio"
        >
          <SlidersHorizontal size={16} />
        </button>
        <button
          type="button"
          onClick={() => setAppListOpen(false)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/[0.08] text-white/80 hover:bg-white/15"
          aria-label="Close App List"
        >
          <X size={18} />
        </button>
      </div>

      {/* Scrollable List */}
      <div
        ref={listContainerRef}
        className={`no-scrollbar mx-auto w-full max-w-xl flex-1 overflow-y-auto pb-16 pt-2 ${
          settings.alphabetNav.position === 'LEFT' ? 'pl-14 pr-5' : 'pl-5 pr-14'
        }`}
      >
        {grouped.map((group) => (
          <div key={group.letter} data-letter={group.letter} className="mb-3">
            {settings.appList.showSectionHeaders && (
              <div
                className="mb-1.5 px-2 text-xs font-bold uppercase tracking-[0.16em]"
                style={{ color: accent, fontFamily: listFont }}
              >
                {group.letter}
              </div>
            )}
            <div
              className="grid gap-1.5"
              style={{
                gridTemplateColumns: gridCols === 1 ? 'minmax(0, 1fr)' : `repeat(${gridCols}, minmax(0, 1fr))`,
              }}
            >
              {group.items.map((entry) => {
                if (entry.kind === 'safety' || entry.kind === 'settings') {
                  const isSafety = entry.kind === 'safety';
                  return (
                    <button
                      key={entry.kind}
                      type="button"
                      onClick={() => openCustomize(isSafety ? 'usage' : null)}
                      className={`flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-left transition hover:bg-white/12 active:scale-[0.99] ${alignClass}`}
                    >
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                        style={{
                          backgroundColor: isSafety ? 'rgba(191,232,196,0.2)' : `${accent}26`,
                          color: isSafety ? '#BFE8C4' : accent,
                        }}
                      >
                        {isSafety ? <ShieldCheck size={18} /> : <SlidersHorizontal size={18} />}
                      </div>
                      <span
                        className="truncate font-medium text-white"
                        style={{ fontFamily: listFont, fontSize: settings.appList.textSizeSp }}
                      >
                        {entry.label}
                      </span>
                    </button>
                  );
                }

                const app = entry.app!;
                const notif = settings.notifications.showSummariesInAppList
                  ? notifications.find((n) => n.packageName === app.packageName)
                  : undefined;
                const hidePreview =
                  app.hideNotificationPreview ??
                  settings.notifications.defaultPrivacy !== NotificationPrivacyDefault.SHOW_PREVIEW;
                const isExpanded = expandedNotif === app.packageName;

                return (
                  <div key={app.packageName} className="group">
                    <div
                      className={`flex items-center gap-3 rounded-2xl px-2.5 py-2 transition hover:bg-white/[0.08] ${rowDir} ${alignClass}`}
                      style={{ minHeight: gridCols === 1 ? settings.appList.rowHeightDp : undefined }}
                    >
                      <button
                        type="button"
                        onClick={() => launchApp(app)}
                        className={`flex min-w-0 flex-1 items-center gap-3 active:scale-[0.99] ${rowDir} ${alignClass}`}
                      >
                        <AppIcon
                          app={app}
                          style={settings.appList.iconStyle}
                          size={settings.appList.iconSizeDp}
                          cornerRadius={settings.appList.iconCornerRadiusDp}
                          accentColor={textColor}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="truncate"
                              style={{
                                color: textColor,
                                fontFamily: listFont,
                                fontSize: gridCols > 1 ? Math.max(12, settings.appList.textSizeSp - 3) : settings.appList.textSizeSp,
                                fontWeight: settings.appList.fontWeight,
                                letterSpacing: `${settings.appList.letterSpacingSp}em`,
                                opacity: settings.appList.textAlpha,
                              }}
                            >
                              {entry.label}
                            </span>
                            {app.isLocked && <Lock size={12} className="shrink-0 text-amber-300/80" />}
                            {app.isZenRestricted && settings.zenMode.active && (
                              <Moon size={12} className="shrink-0 text-[#BFE8C4]" />
                            )}
                          </div>
                          {notif && gridCols === 1 && (
                            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/60">
                              <Bell size={10} style={{ color: accent }} />
                              <span className="truncate">
                                {hidePreview
                                  ? `${notif.messageCount} unread`
                                  : `${notif.senderOrTitle}: ${notif.previewText}`}
                              </span>
                            </div>
                          )}
                        </div>
                      </button>

                      {notif && gridCols === 1 && (
                        <button
                          type="button"
                          onClick={() => setExpandedNotif(isExpanded ? null : app.packageName)}
                          className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-white/80 hover:bg-white/20"
                        >
                          {notif.messageCount}
                        </button>
                      )}

                      {gridCols === 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingApp(app);
                            setRenameVal(app.customLabel || app.label);
                          }}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/35 opacity-60 transition hover:bg-white/12 hover:text-white group-hover:opacity-100"
                          title="App options"
                        >
                          <MoreHorizontal size={16} />
                        </button>
                      )}
                    </div>

                    {notif && isExpanded && gridCols === 1 && (
                      <div className="mb-2 ml-12 mr-3 rounded-2xl border border-white/12 bg-black/45 p-3 text-xs backdrop-blur-md">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-semibold text-white">{notif.senderOrTitle}</div>
                            <div className="mt-0.5 text-white/70">{hidePreview ? 'Preview hidden for privacy' : notif.previewText}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => dismissNotification(app.packageName)}
                            className="text-[11px] text-white/45 hover:text-white"
                          >
                            Clear
                          </button>
                        </div>
                        {notif.hasReplyAction && settings.notifications.inlineReplyEnabled && (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              replyNotification(app.packageName, replyDraft[app.packageName] ?? '');
                              setReplyDraft((prev) => ({ ...prev, [app.packageName]: '' }));
                              setExpandedNotif(null);
                            }}
                            className="mt-2.5 flex items-center gap-2"
                          >
                            <input
                              type="text"
                              value={replyDraft[app.packageName] ?? ''}
                              onChange={(e) =>
                                setReplyDraft((prev) => ({ ...prev, [app.packageName]: e.target.value }))
                              }
                              placeholder="Quick reply..."
                              className="flex-1 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs text-white placeholder-white/35 focus:outline-none"
                            />
                            <button
                              type="submit"
                              className="flex h-7 w-7 items-center justify-center rounded-full"
                              style={{ backgroundColor: accent, color: isAlt ? '#101214' : '#FFFFFF' }}
                              aria-label="Send reply"
                            >
                              <Send size={12} />
                            </button>
                          </form>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        {visibleEntries.length === 0 && (
          <div className="py-16 text-center text-sm text-white/45">No matching apps found.</div>
        )}
      </div>

      {/* Edge Alphabet Scrubber */}
      <AlphabetIndexBar
        settings={settings.alphabetNav}
        availableLetters={availableLetters}
        onSelectLetter={scrollToLetter}
        compact
      />

      {/* App Edit Modal */}
      {editingApp && (
        <div
          className="absolute inset-0 z-50 flex items-end justify-center bg-black/65 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setEditingApp(null)}
        >
          <div
            className={`w-full max-w-sm rounded-[28px] border border-white/15 p-5 shadow-2xl ${
              isAlt ? 'bg-[#1C1F22]' : 'bg-[#14161A]/95 backdrop-blur-2xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AppIcon app={editingApp} style={settings.appList.iconStyle} size={38} />
                <div>
                  <div className="text-sm font-bold text-white">{editingApp.label}</div>
                  <div className="text-[11px] text-white/50">{editingApp.category}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingApp(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80"
              >
                <X size={15} />
              </button>
            </div>

            <label className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">
              Custom Label
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                type="text"
                value={renameVal}
                onChange={(e) => setRenameVal(e.target.value)}
                className="flex-1 rounded-xl border border-white/14 bg-black/35 px-3 py-2 text-xs text-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  updateApp(editingApp.packageName, { customLabel: renameVal.trim() || null });
                  setEditingApp(null);
                }}
                className="rounded-xl px-3.5 text-xs font-semibold"
                style={{ backgroundColor: accent, color: isAlt ? '#101214' : '#FFFFFF' }}
              >
                Save
              </button>
            </div>

            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => {
                  updateApp(editingApp.packageName, { isLocked: !editingApp.isLocked });
                  setEditingApp({ ...editingApp, isLocked: !editingApp.isLocked });
                }}
                className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-xs text-white"
              >
                <span className="flex items-center gap-2">
                  <Lock size={14} className="text-amber-300" />
                  Require App Lock
                </span>
                <span className="font-semibold opacity-80">{editingApp.isLocked ? 'On' : 'Off'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  updateApp(editingApp.packageName, { isZenRestricted: !editingApp.isZenRestricted });
                  setEditingApp({ ...editingApp, isZenRestricted: !editingApp.isZenRestricted });
                }}
                className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-xs text-white"
              >
                <span className="flex items-center gap-2">
                  <Moon size={14} className="text-[#BFE8C4]" />
                  Restrict in Zen Mode
                </span>
                <span className="font-semibold opacity-80">{editingApp.isZenRestricted ? 'On' : 'Off'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  updateApp(editingApp.packageName, { isHidden: true });
                  setEditingApp(null);
                }}
                className="flex w-full items-center gap-2 rounded-2xl border border-red-400/25 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-300 hover:bg-red-500/20"
              >
                <EyeOff size={14} />
                Hide to Private Vault
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
