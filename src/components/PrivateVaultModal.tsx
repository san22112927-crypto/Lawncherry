import React from 'react';
import { Eye, Lock, X } from 'lucide-react';
import { useLauncher } from '../context/LauncherContext';
import { LauncherUiSurface } from '../types/launcher';
import { argbToHex } from '../utils/color';
import { AppIcon } from './DoodleIcon';

export const PrivateVaultModal: React.FC = () => {
  const { settings, apps, vaultOpen, setVaultOpen, launchApp, updateApp } = useLauncher();

  if (!vaultOpen) return null;

  const isAlt = settings.uiSurface === LauncherUiSurface.ALTERNATIVE_UI;
  const accent = isAlt ? '#C5F135' : argbToHex(settings.clock.accentColorArgb);
  const hiddenApps = apps.filter((a) => a.isHidden);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-5 backdrop-blur-xl"
      onClick={() => setVaultOpen(false)}
    >
      <div
        className={`w-full max-w-md rounded-[28px] border border-white/15 p-5 shadow-2xl ${
          isAlt ? 'bg-[#1C1F22]' : 'bg-[#14161A]/95'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl"
              style={{ backgroundColor: `${accent}24`, color: accent }}
            >
              <Lock size={17} />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Private Vault</h3>
              <p className="text-xs text-white/50">{hiddenApps.length} hidden app{hiddenApps.length === 1 ? '' : 's'}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setVaultOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80"
          >
            <X size={16} />
          </button>
        </div>

        {hiddenApps.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 py-10 text-center text-xs text-white/50">
            No hidden apps yet. Hide any app from the A–Z list menu.
          </div>
        ) : (
          <div className="space-y-2">
            {hiddenApps.map((app) => (
              <div
                key={app.packageName}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2.5"
              >
                <button
                  type="button"
                  onClick={() => {
                    setVaultOpen(false);
                    launchApp(app, true);
                  }}
                  className="flex flex-1 items-center gap-3 text-left"
                >
                  <AppIcon app={app} style={settings.appList.iconStyle} size={36} />
                  <div>
                    <div className="text-sm font-medium text-white">{app.customLabel || app.label}</div>
                    <div className="text-[11px] text-white/45">{app.category}</div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => updateApp(app.packageName, { isHidden: false })}
                  className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/80 hover:bg-white/20"
                >
                  <Eye size={12} />
                  Unhide
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
