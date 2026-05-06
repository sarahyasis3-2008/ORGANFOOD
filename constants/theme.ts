/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  light: {
    text: '#3D3450',
    background: '#FDFAF5', // cream
    tint: '#6DCCA0', // mint-dark
    icon: '#6B5F80',
    tabIconDefault: '#9E93B0',
    tabIconSelected: '#6DCCA0',
    
    // OrganFood Palette
    mint: '#C8F0DC',
    mintDark: '#6DCCA0',
    peach: '#FFD6C0',
    peachDark: '#FF9E76',
    lavender: '#E2D4F5',
    lavenderDark: '#B08FE0',
    lemon: '#FFF0C0',
    lemonDark: '#F5CC5A',
    sky: '#C6E8FF',
    skyDark: '#7DC6F5',
    rose: '#FFD6E0',
    roseDark: '#F5879E',
    cream: '#FDFAF5',
    textDark: '#3D3450',
    textMid: '#6B5F80',
    textLight: '#9E93B0',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: '#6DCCA0',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#6DCCA0',

    // Note: Dark mode palette can be adjusted later if needed
    mint: '#1E3A2E',
    mintDark: '#6DCCA0',
    peach: '#3D2A1E',
    peachDark: '#FF9E76',
    lavender: '#2A1E3D',
    lavenderDark: '#B08FE0',
    lemon: '#3D3A1E',
    lemonDark: '#F5CC5A',
    sky: '#1E2D3D',
    skyDark: '#7DC6F5',
    rose: '#3D1E2A',
    roseDark: '#F5879E',
    cream: '#151718',
    textDark: '#ECEDEE',
    textMid: '#9BA1A6',
    textLight: '#687076',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
