export enum FontCategory {
  ALL = 'ALL',
  SANS_CLEAN = 'SANS_CLEAN',
  DISPLAY_GEO = 'DISPLAY_GEO',
  EDITORIAL_SERIF = 'EDITORIAL_SERIF',
  MONO_TECH = 'MONO_TECH',
  HANDWRITTEN_RETRO = 'HANDWRITTEN_RETRO',
}

export const FontCategoryLabel: Record<FontCategory, string> = {
  [FontCategory.ALL]: 'All',
  [FontCategory.SANS_CLEAN]: 'Clean Sans',
  [FontCategory.DISPLAY_GEO]: 'Display & Geometric',
  [FontCategory.EDITORIAL_SERIF]: 'Editorial Serif',
  [FontCategory.MONO_TECH]: 'Mono & Terminal',
  [FontCategory.HANDWRITTEN_RETRO]: 'Sketch & Retro',
};

export interface FontMeta {
  id: string;
  displayName: string;
  fileName: string | null;
  category: FontCategory;
}

export const LAUNCHER_FONTS: FontMeta[] = [
  // Clean Sans & Material You (30)
  { id: 'INTER', displayName: 'Inter', fileName: 'inter.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'DM_SANS', displayName: 'DM Sans', fileName: 'dm_sans.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'MANROPE', displayName: 'Manrope', fileName: 'manrope.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'PLUS_JAKARTA_SANS', displayName: 'Plus Jakarta', fileName: 'plus_jakarta_sans.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'OUTFIT', displayName: 'Outfit', fileName: 'outfit.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'SORA', displayName: 'Sora', fileName: 'sora.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'POPPINS', displayName: 'Poppins', fileName: 'poppins.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'RUBIK', displayName: 'Rubik', fileName: 'rubik.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'NUNITO', displayName: 'Nunito', fileName: 'nunito.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'ROBOTO', displayName: 'Roboto', fileName: 'roboto.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'OPEN_SANS', displayName: 'Open Sans', fileName: 'open_sans.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'LATO', displayName: 'Lato', fileName: 'lato.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'MONTSERRAT', displayName: 'Montserrat', fileName: 'montserrat.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'RALEWAY', displayName: 'Raleway', fileName: 'raleway.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'WORK_SANS', displayName: 'Work Sans', fileName: 'work_sans.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'QUICKSAND', displayName: 'Quicksand', fileName: 'quicksand.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'MULISH', displayName: 'Mulish', fileName: 'mulish.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'BARLOW', displayName: 'Barlow', fileName: 'barlow.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'KARLA', displayName: 'Karla', fileName: 'karla.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'FIGTREE', displayName: 'Figtree', fileName: 'figtree.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'URBANIST', displayName: 'Urbanist', fileName: 'urbanist.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'LEXEND', displayName: 'Lexend', fileName: 'lexend.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'JOST', displayName: 'Jost', fileName: 'jost.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'ONEST', displayName: 'Onest', fileName: 'onest.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'BRICOLAGE_GROTESQUE', displayName: 'Bricolage', fileName: 'bricolage_grotesque.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'INSTRUMENT_SANS', displayName: 'Instrument Sans', fileName: 'instrument_sans.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'GEIST', displayName: 'Geist', fileName: 'geist.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'ALBERT_SANS', displayName: 'Albert Sans', fileName: 'albert_sans.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'CABIN', displayName: 'Cabin', fileName: 'cabin.ttf', category: FontCategory.SANS_CLEAN },
  { id: 'COMFORTAA', displayName: 'Comfortaa', fileName: 'comfortaa.ttf', category: FontCategory.SANS_CLEAN },

  // Display, Geometric & Futuristic (25)
  { id: 'SPACE_GROTESK', displayName: 'Space Grotesk', fileName: 'space_grotesk.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'SYNE', displayName: 'Syne Display', fileName: 'syne.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'ARCHIVO_BLACK', displayName: 'Archivo Black', fileName: 'archivo_black.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'OSWALD', displayName: 'Oswald Tall', fileName: 'oswald.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'ANTON', displayName: 'Anton Bold', fileName: 'anton.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'BEBAS_NEUE', displayName: 'Bebas Display', fileName: 'bebas_neue.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'RIGHTEOUS', displayName: 'Righteous', fileName: 'righteous.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'JOSEFIN_SANS', displayName: 'Josefin Sans', fileName: 'josefin_sans.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'TEKO', displayName: 'Teko Condensed', fileName: 'teko.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'FJALLA_ONE', displayName: 'Fjalla One', fileName: 'fjalla_one.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'RUSSO_ONE', displayName: 'Russo One', fileName: 'russo_one.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'ORBITRON', displayName: 'Orbitron Sci-Fi', fileName: 'orbitron.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'AUDIOWIDE', displayName: 'Audiowide', fileName: 'audiowide.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'MICHROMA', displayName: 'Michroma Wide', fileName: 'michroma.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'EXO_2', displayName: 'Exo 2', fileName: 'exo_2.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'RAJDHANI', displayName: 'Rajdhani HUD', fileName: 'rajdhani.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'CHAKRA_PETCH', displayName: 'Chakra Petch', fileName: 'chakra_petch.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'UNBOUNDED', displayName: 'Unbounded', fileName: 'unbounded.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'KANIT', displayName: 'Kanit', fileName: 'kanit.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'PROMPT', displayName: 'Prompt', fileName: 'prompt.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'BUNGEE', displayName: 'Bungee Block', fileName: 'bungee.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'TITAN_ONE', displayName: 'Titan One', fileName: 'titan_one.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'LILITA_ONE', displayName: 'Lilita One', fileName: 'lilita_one.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'SYNCOPATE', displayName: 'Syncopate', fileName: 'syncopate.ttf', category: FontCategory.DISPLAY_GEO },
  { id: 'ZEN_DOTS', displayName: 'Zen Dots', fileName: 'zen_dots.ttf', category: FontCategory.DISPLAY_GEO },

  // Editorial Serif (23)
  { id: 'PLAYFAIR_DISPLAY', displayName: 'Playfair Serif', fileName: 'playfair_display.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'CORMORANT_GARAMOND', displayName: 'Cormorant Serif', fileName: 'cormorant_garamond.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'INSTRUMENT_SERIF', displayName: 'Instrument Serif', fileName: 'instrument_serif.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'FRAUNCES', displayName: 'Fraunces Soft', fileName: 'fraunces.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'BODONI_MODA', displayName: 'Bodoni Editorial', fileName: 'bodoni_moda.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'CINZEL', displayName: 'Cinzel Classic', fileName: 'cinzel.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'MERRIWEATHER', displayName: 'Merriweather', fileName: 'merriweather.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'LORA', displayName: 'Lora Serif', fileName: 'lora.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'PT_SERIF', displayName: 'PT Serif', fileName: 'pt_serif.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'EB_GARAMOND', displayName: 'EB Garamond', fileName: 'eb_garamond.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'LIBRE_BASKERVILLE', displayName: 'Baskerville', fileName: 'libre_baskerville.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'CRIMSON_PRO', displayName: 'Crimson Pro', fileName: 'crimson_pro.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'SOURCE_SERIF_4', displayName: 'Source Serif 4', fileName: 'source_serif_4.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'SPECTRAL', displayName: 'Spectral', fileName: 'spectral.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'DM_SERIF_DISPLAY', displayName: 'DM Serif Display', fileName: 'dm_serif_display.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'ABRIL_FATFACE', displayName: 'Abril Fatface', fileName: 'abril_fatface.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'YESEVA_ONE', displayName: 'Yeseva One', fileName: 'yeseva_one.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'PRATA', displayName: 'Prata Serif', fileName: 'prata.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'MARCELLUS', displayName: 'Marcellus', fileName: 'marcellus.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'BITTER', displayName: 'Bitter Slab', fileName: 'bitter.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'ARVO', displayName: 'Arvo Slab', fileName: 'arvo.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'GILDA_DISPLAY', displayName: 'Gilda Editorial', fileName: 'gilda_display.ttf', category: FontCategory.EDITORIAL_SERIF },
  { id: 'NEWSREADER', displayName: 'Newsreader', fileName: 'newsreader.ttf', category: FontCategory.EDITORIAL_SERIF },

  // Mono & Terminal (16)
  { id: 'JETBRAINS_MONO', displayName: 'JetBrains Mono', fileName: 'jetbrains_mono.ttf', category: FontCategory.MONO_TECH },
  { id: 'SPACE_MONO', displayName: 'Space Mono', fileName: 'space_mono.ttf', category: FontCategory.MONO_TECH },
  { id: 'IBM_PLEX_MONO', displayName: 'IBM Plex Mono', fileName: 'ibm_plex_mono.ttf', category: FontCategory.MONO_TECH },
  { id: 'FIRA_CODE', displayName: 'Fira Code', fileName: 'fira_code.ttf', category: FontCategory.MONO_TECH },
  { id: 'ROBOTO_MONO', displayName: 'Roboto Mono', fileName: 'roboto_mono.ttf', category: FontCategory.MONO_TECH },
  { id: 'SOURCE_CODE_PRO', displayName: 'Source Code Pro', fileName: 'source_code_pro.ttf', category: FontCategory.MONO_TECH },
  { id: 'INCONSOLATA', displayName: 'Inconsolata', fileName: 'inconsolata.ttf', category: FontCategory.MONO_TECH },
  { id: 'SHARE_TECH_MONO', displayName: 'Share Tech Mono', fileName: 'share_tech_mono.ttf', category: FontCategory.MONO_TECH },
  { id: 'COUSINE', displayName: 'Cousine Mono', fileName: 'cousine.ttf', category: FontCategory.MONO_TECH },
  { id: 'OVERPASS_MONO', displayName: 'Overpass Mono', fileName: 'overpass_mono.ttf', category: FontCategory.MONO_TECH },
  { id: 'VT323', displayName: 'VT323 Terminal', fileName: 'vt323.ttf', category: FontCategory.MONO_TECH },
  { id: 'PRESS_START_2P', displayName: 'Press Start 2P', fileName: 'press_start_2p.ttf', category: FontCategory.MONO_TECH },
  { id: 'SILKSCREEN', displayName: 'Silkscreen Dot', fileName: 'silkscreen.ttf', category: FontCategory.MONO_TECH },
  { id: 'DOT_GOTHIC_16', displayName: 'DotGothic16', fileName: 'dotgothic16.ttf', category: FontCategory.MONO_TECH },
  { id: 'DM_MONO', displayName: 'DM Mono', fileName: 'dm_mono.ttf', category: FontCategory.MONO_TECH },
  { id: 'MAJOR_MONO_DISPLAY', displayName: 'Major Mono', fileName: 'major_mono_display.ttf', category: FontCategory.MONO_TECH },

  // Handwritten & Retro (11)
  { id: 'CAVEAT', displayName: 'Caveat Sketch', fileName: 'caveat.ttf', category: FontCategory.HANDWRITTEN_RETRO },
  { id: 'PACIFICO', displayName: 'Pacifico Script', fileName: 'pacifico.ttf', category: FontCategory.HANDWRITTEN_RETRO },
  { id: 'PATRICK_HAND', displayName: 'Patrick Hand', fileName: 'patrick_hand.ttf', category: FontCategory.HANDWRITTEN_RETRO },
  { id: 'INDIE_FLOWER', displayName: 'Indie Flower', fileName: 'indie_flower.ttf', category: FontCategory.HANDWRITTEN_RETRO },
  { id: 'SHADOWS_INTO_LIGHT', displayName: 'Shadows Script', fileName: 'shadows_into_light.ttf', category: FontCategory.HANDWRITTEN_RETRO },
  { id: 'KALAM', displayName: 'Kalam Sketch', fileName: 'kalam.ttf', category: FontCategory.HANDWRITTEN_RETRO },
  { id: 'PERMANENT_MARKER', displayName: 'Permanent Marker', fileName: 'permanent_marker.ttf', category: FontCategory.HANDWRITTEN_RETRO },
  { id: 'ARCHITECTS_DAUGHTER', displayName: 'Architects Draft', fileName: 'architects_daughter.ttf', category: FontCategory.HANDWRITTEN_RETRO },
  { id: 'AMATIC_SC', displayName: 'Amatic Hand', fileName: 'amatic_sc.ttf', category: FontCategory.HANDWRITTEN_RETRO },
  { id: 'SATISFY', displayName: 'Satisfy Brush', fileName: 'satisfy.ttf', category: FontCategory.HANDWRITTEN_RETRO },
  { id: 'SPECIAL_ELITE', displayName: 'Special Elite', fileName: 'special_elite.ttf', category: FontCategory.HANDWRITTEN_RETRO },

  // System Fallback
  { id: 'SYSTEM_DEFAULT', displayName: 'System Default', fileName: null, category: FontCategory.SANS_CLEAN },
];

export const FONT_MAP: Record<string, FontMeta> = Object.fromEntries(
  LAUNCHER_FONTS.map((f) => [f.id, f]),
);

const loadedFonts = new Set<string>();

export function getFontFamilyCss(fontId: string): string {
  const meta = FONT_MAP[fontId];
  if (!meta || !meta.fileName) {
    return 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  }
  ensureFontLoaded(meta);
  const fallback =
    meta.category === FontCategory.EDITORIAL_SERIF
      ? 'Georgia, serif'
      : meta.category === FontCategory.MONO_TECH
        ? 'ui-monospace, monospace'
        : 'system-ui, sans-serif';
  return `"LF_${meta.id}", ${fallback}`;
}

export function ensureFontLoaded(meta: FontMeta): void {
  if (!meta.fileName || loadedFonts.has(meta.id) || typeof document === 'undefined') return;
  loadedFonts.add(meta.id);
  const familyName = `LF_${meta.id}`;
  const face = new FontFace(familyName, `url(/assets/fonts/${meta.fileName})`, {
    display: 'swap',
  });
  face
    .load()
    .then((loaded) => {
      document.fonts.add(loaded);
    })
    .catch(() => {
      // ignore missing font errors gracefully
    });
}

export function preloadCoreFonts(): void {
  ['INTER', 'DM_SANS', 'SPACE_GROTESK', 'PLAYFAIR_DISPLAY', 'JETBRAINS_MONO'].forEach((id) => {
    const meta = FONT_MAP[id];
    if (meta) ensureFontLoaded(meta);
  });
}
