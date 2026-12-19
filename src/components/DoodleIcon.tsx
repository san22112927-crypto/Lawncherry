import React from 'react';
import {
  Book,
  BookOpen,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  Cloud,
  Code2,
  Folder,
  Globe,
  Image as ImageIcon,
  Mail,
  MapPin,
  MessageSquare,
  Music2,
  PenTool,
  Phone,
  Play,
  Radio,
  StickyNote,
  Terminal,
  Timer,
  User,
} from 'lucide-react';
import { AppIconStyle, InstalledApp, WidgetShape } from '../types/launcher';

interface AppIconProps {
  app: InstalledApp;
  style: AppIconStyle;
  size?: number;
  cornerRadius?: number;
  accentColor?: string;
}

const GLYPH_MAP: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  map: MapPin,
  globe: Globe,
  calendar: Calendar,
  camera: Camera,
  clock: Clock,
  user: User,
  folder: Folder,
  timer: Timer,
  image: ImageIcon,
  code: Code2,
  book: Book,
  mail: Mail,
  message: MessageSquare,
  music: Music2,
  note: StickyNote,
  phone: Phone,
  radio: Radio,
  'book-open': BookOpen,
  check: CheckCircle2,
  play: Play,
  pen: PenTool,
  terminal: Terminal,
  cloud: Cloud,
};

function shapeRadius(shape: WidgetShape | null | undefined, fallback: number, size: number): string | undefined {
  if (!shape) return `${fallback}px`;
  switch (shape) {
    case WidgetShape.CIRCLE:
    case WidgetShape.PILL:
      return '9999px';
    case WidgetShape.SQUARE:
      return '4px';
    case WidgetShape.CUT_CORNER:
      return '6px';
    case WidgetShape.SQUIRCLE:
      return `${Math.round(size * 0.34)}px`;
    default:
      return `${fallback}px`;
  }
}

export const AppIcon: React.FC<AppIconProps> = ({
  app,
  style,
  size = 38,
  cornerRadius = 12,
  accentColor = '#F5F5F4',
}) => {
  if (style === AppIconStyle.TEXT_ONLY) return null;

  const Icon = GLYPH_MAP[app.customIconKey || app.glyph] ?? Globe;
  const radius = shapeRadius(app.customIconShape, cornerRadius, size);

  if (app.customIconUri) {
    return (
      <div
        className="shrink-0 overflow-hidden bg-white/10"
        style={{ width: size, height: size, borderRadius: radius }}
      >
        <img src={app.customIconUri} alt={app.label} className="h-full w-full object-cover" draggable={false} />
      </div>
    );
  }

  if (style === AppIconStyle.DOODLED) {
    return (
      <div
        className="relative flex shrink-0 items-center justify-center border-[1.75px] border-dashed border-current/70 bg-white/[0.04]"
        style={{
          width: size,
          height: size,
          borderRadius: `${Math.round(size * 0.32)}px ${Math.round(size * 0.2)}px ${Math.round(size * 0.34)}px ${Math.round(size * 0.22)}px`,
          transform: 'rotate(-2deg)',
          color: accentColor,
        }}
      >
        <Icon size={Math.round(size * 0.5)} strokeWidth={1.7} />
      </div>
    );
  }

  if (style === AppIconStyle.OUTLINE_MONO) {
    return (
      <div
        className="flex shrink-0 items-center justify-center border border-white/25 bg-transparent"
        style={{ width: size, height: size, borderRadius: radius, color: accentColor }}
      >
        <Icon size={Math.round(size * 0.48)} strokeWidth={1.6} />
      </div>
    );
  }

  if (style === AppIconStyle.PIXEL_MONO) {
    return (
      <div
        className="flex shrink-0 items-center justify-center border border-white/30 bg-black/50"
        style={{ width: size, height: size, borderRadius: '3px', color: accentColor }}
      >
        <Icon size={Math.round(size * 0.5)} strokeWidth={2.2} />
      </div>
    );
  }

  if (style === AppIconStyle.MONOCHROME_TINT) {
    return (
      <div
        className="flex shrink-0 items-center justify-center bg-white/14 text-white"
        style={{ width: size, height: size, borderRadius: radius }}
      >
        <Icon size={Math.round(size * 0.5)} strokeWidth={1.9} />
      </div>
    );
  }

  if (style === AppIconStyle.MINIMAL_CIRCLE) {
    return (
      <div
        className="flex shrink-0 items-center justify-center rounded-full border border-white/20"
        style={{ width: size, height: size, backgroundColor: `${app.color}28`, color: app.color }}
      >
        <Icon size={Math.round(size * 0.46)} strokeWidth={1.9} />
      </div>
    );
  }

  // SYSTEM (default vibrant tile)
  return (
    <div
      className="flex shrink-0 items-center justify-center shadow-sm"
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: `linear-gradient(145deg, ${app.color}EE, ${app.color}AA)`,
        color: app.color === '#E4E4E7' || app.color === '#C5F135' || app.color === '#F7C52B' || app.color === '#FACC15' || app.color === '#FDBA74' || app.color === '#7DD3FC' ? '#101214' : '#FFFFFF',
      }}
    >
      <Icon size={Math.round(size * 0.5)} strokeWidth={2} />
    </div>
  );
};
