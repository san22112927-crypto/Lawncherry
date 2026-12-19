import React, { useRef } from 'react';
import { Shapes, Trash2 } from 'lucide-react';
import { useLauncher } from '../context/LauncherContext';
import { LauncherUiSurface, WidgetPlacementArea, WidgetShape } from '../types/launcher';
import { WidgetCardContent } from './WidgetCardContent';

function widgetBorderRadius(shape: WidgetShape, fallback: number): string {
  switch (shape) {
    case WidgetShape.PILL:
      return '44px';
    case WidgetShape.SQUIRCLE:
      return '32px';
    case WidgetShape.SQUARE:
      return '6px';
    case WidgetShape.CUT_CORNER:
      return '10px';
    case WidgetShape.CIRCLE:
      return '9999px';
    default:
      return `${fallback}px`;
  }
}

export const WidgetLayer: React.FC = () => {
  const { settings, widgets, arrangeMode, updateWidget, deleteWidget, cycleWidgetShape } = useLauncher();
  const dragRef = useRef<{ id: number; sx: number; sy: number; ox: number; oy: number } | null>(null);
  const homeWidgets = widgets.filter((w) => w.showOnHome || w.placementArea === WidgetPlacementArea.HOME_SCREEN);
  const isAlt = settings.uiSurface === LauncherUiSurface.ALTERNATIVE_UI;

  if (homeWidgets.length === 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {homeWidgets.map((w) => (
        <div
          key={w.id}
          onPointerDown={(e) => {
            if (!arrangeMode) return;
            e.stopPropagation();
            e.currentTarget.setPointerCapture(e.pointerId);
            dragRef.current = { id: w.id, sx: e.clientX, sy: e.clientY, ox: w.xFraction, oy: w.yFraction };
          }}
          onPointerMove={(e) => {
            if (!arrangeMode || !dragRef.current || dragRef.current.id !== w.id) return;
            const parent = e.currentTarget.parentElement;
            if (!parent) return;
            updateWidget(w.id, {
              xFraction: Math.max(0.02, Math.min(0.6, dragRef.current.ox + (e.clientX - dragRef.current.sx) / parent.clientWidth)),
              yFraction: Math.max(0.08, Math.min(0.84, dragRef.current.oy + (e.clientY - dragRef.current.sy) / parent.clientHeight)),
            });
          }}
          onPointerUp={() => {
            dragRef.current = null;
          }}
          className={`pointer-events-auto absolute overflow-hidden shadow-2xl transition-shadow ${
            arrangeMode ? 'cursor-grab ring-2 ring-dashed ring-[#C5F135]' : ''
          }`}
          style={{
            left: `${w.xFraction * 100}%`,
            top: `${w.yFraction * 100}%`,
            width: `${Math.min(92, Math.max(42, w.widthFraction * 100))}%`,
            maxWidth: 420,
            height: w.heightDp,
            borderRadius: widgetBorderRadius(w.widgetShape, w.cornerRadiusDp),
            backgroundColor: w.showCardBackground
              ? isAlt
                ? `rgba(28, 31, 34, ${Math.max(0.65, w.alpha)})`
                : `rgba(18, 20, 24, ${Math.max(0.32, w.alpha * 0.72)})`
              : 'transparent',
            border: settings.widgetDashboard.showCardBorders ? '1px solid rgba(255,255,255,0.14)' : 'none',
            backdropFilter: isAlt ? undefined : 'blur(20px)',
          }}
        >
          <WidgetCardContent widget={w} />
          {arrangeMode && (
            <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-black/75 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  cycleWidgetShape(w.id);
                }}
                className="flex h-7 w-7 items-center justify-center rounded-full text-white/85 hover:bg-white/15"
                title="Cycle shape"
              >
                <Shapes size={13} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteWidget(w.id);
                }}
                className="flex h-7 w-7 items-center justify-center rounded-full text-red-400 hover:bg-red-500/20"
                title="Remove from Home"
              >
                <Trash2 size={13} />
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
