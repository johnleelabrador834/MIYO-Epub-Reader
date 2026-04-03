export interface Theme {
  id: string;
  name: string;
  background: string;
  text: string;
  accent: string;
  secondaryText: string;
  cardBackground: string;
  isDark: boolean;
  isCustom?: boolean;
}

export interface TypographySettings {
  fontFamily: string;
  fontSize: number; // 12-28
  lineHeight: number; // 1.2-2.0
  letterSpacing: number; // -0.05 to 0.2
  paragraphSpacing: number;
  textAlign: 'left' | 'justify';
}

export interface ReadingSettings {
  pageAnimation: 'slide' | 'fade' | 'curl';
  tapZonesEnabled: boolean;
  volumeButtonPageTurn: boolean;
  autoScrollSpeed: number;
  immersiveMode: boolean;
  brightnessOverride: number | null;
  blueLightFilter: boolean;
  reducedMotion: boolean;
}

export const defaultThemes: Theme[] = [
  {
    id: 'sepia-classic',
    name: 'Sepia Classic',
    background: '#F4EFE8',
    text: '#3A3228',
    accent: '#8B6F47',
    secondaryText: '#6B5D4D',
    cardBackground: '#FFFBF5',
    isDark: false,
  },
  {
    id: 'night-mode',
    name: 'Night Mode',
    background: '#1A1A1A',
    text: '#E8E6E3',
    accent: '#A78BFA',
    secondaryText: '#9CA3AF',
    cardBackground: '#242424',
    isDark: true,
  },
  {
    id: 'forest-green',
    name: 'Forest Green',
    background: '#E8F0E8',
    text: '#2D3E2D',
    accent: '#4A7C59',
    secondaryText: '#4D6B4D',
    cardBackground: '#F0F5F0',
    isDark: false,
  },
  {
    id: 'lavender-dream',
    name: 'Lavender Dream',
    background: '#F0EBF4',
    text: '#3E3548',
    accent: '#9B7EBD',
    secondaryText: '#6B5E78',
    cardBackground: '#F8F4FB',
    isDark: false,
  },
  {
    id: 'midnight-oled',
    name: 'Midnight OLED',
    background: '#000000',
    text: '#CCCCCC',
    accent: '#00D9FF',
    secondaryText: '#888888',
    cardBackground: '#0A0A0A',
    isDark: true,
  },
  {
    id: 'parchment',
    name: 'Parchment',
    background: '#FFFBF5',
    text: '#2C2416',
    accent: '#9D7651',
    secondaryText: '#5C4D3A',
    cardBackground: '#FFF8F0',
    isDark: false,
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    background: '#F5F5F5',
    text: '#1A1A1A',
    accent: '#666666',
    secondaryText: '#4A4A4A',
    cardBackground: '#FFFFFF',
    isDark: false,
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    background: '#E8F1F5',
    text: '#1E3A4C',
    accent: '#2D7D9A',
    secondaryText: '#4A6B7C',
    cardBackground: '#F0F7FA',
    isDark: false,
  },
  {
    id: 'warm-sunset',
    name: 'Warm Sunset',
    background: '#FFF5ED',
    text: '#4A2C1A',
    accent: '#D97706',
    secondaryText: '#7A5C4A',
    cardBackground: '#FFFAF5',
    isDark: false,
  },
  {
    id: 'nordic-night',
    name: 'Nordic Night',
    background: '#1E2430',
    text: '#D8DEE9',
    accent: '#88C0D0',
    secondaryText: '#8FBCBB',
    cardBackground: '#2E3440',
    isDark: true,
  },
  {
    id: 'rose-garden',
    name: 'Rose Garden',
    background: '#FDF2F4',
    text: '#4A2832',
    accent: '#D4687A',
    secondaryText: '#7A4A58',
    cardBackground: '#FFF8F9',
    isDark: false,
  },
  {
    id: 'dark-coffee',
    name: 'Dark Coffee',
    background: '#1C1816',
    text: '#E5DDD5',
    accent: '#C4A77D',
    secondaryText: '#A89888',
    cardBackground: '#2A2420',
    isDark: true,
  },
];

export const defaultTypography: TypographySettings = {
  fontFamily: 'System',
  fontSize: 18,
  lineHeight: 1.6,
  letterSpacing: 0,
  paragraphSpacing: 16,
  textAlign: 'left',
};

export const defaultReadingSettings: ReadingSettings = {
  pageAnimation: 'slide',
  tapZonesEnabled: true,
  volumeButtonPageTurn: false,
  autoScrollSpeed: 0,
  immersiveMode: true,
  brightnessOverride: null,
  blueLightFilter: false,
  reducedMotion: false,
};

export const fontOptions = [
  { label: 'System Default', value: 'System' },
  { label: 'Newsreader', value: 'Newsreader' },
  { label: 'Crimson Pro', value: 'Crimson Pro' },
  { label: 'Lora', value: 'Lora' },
  { label: 'IBM Plex Sans', value: 'IBM Plex Sans' },
  { label: 'JetBrains Mono', value: 'JetBrains Mono' },
];
