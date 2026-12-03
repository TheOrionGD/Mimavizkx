import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Share } from '@capacitor/share';
import { Clipboard } from '@capacitor/clipboard';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

/**
 * Utility check if application is running in a Capacitor Native Container
 */
export const isNativePlatform = (): boolean => {
  return Capacitor.isNativePlatform();
};

/**
 * Trigger native haptic vibration feedback for mobile interactions
 */
export const triggerNativeHaptic = async (
  style: 'light' | 'medium' | 'heavy' | 'selection' = 'light'
): Promise<void> => {
  try {
    if (Capacitor.isPluginAvailable('Haptics')) {
      if (style === 'selection') {
        await Haptics.selectionStart();
      } else {
        const impactStyle =
          style === 'heavy'
            ? ImpactStyle.Heavy
            : style === 'medium'
            ? ImpactStyle.Medium
            : ImpactStyle.Light;
        await Haptics.impact({ style: impactStyle });
      }
    } else if ('vibrate' in navigator) {
      navigator.vibrate(style === 'heavy' ? 30 : style === 'medium' ? 20 : 10);
    }
  } catch (err) {
    // Ignore haptic errors on unsupported web environments
  }
};

/**
 * Open native mobile share dialog for sharing meme images & links
 */
export const shareNativeMeme = async (
  title: string,
  text: string,
  urlOrDataUrl?: string
): Promise<boolean> => {
  try {
    if (Capacitor.isPluginAvailable('Share')) {
      await Share.share({
        title,
        text,
        url: urlOrDataUrl,
        dialogTitle: 'Share Meme via Vis Mimavizkx',
      });
      return true;
    } else if (navigator.share) {
      await navigator.share({
        title,
        text,
        url: urlOrDataUrl,
      });
      return true;
    }
  } catch (err) {
    console.warn('Native share dismissed or unavailable:', err);
  }
  return false;
};

/**
 * Copy text or data to native clipboard
 */
export const copyNativeClipboard = async (content: string): Promise<boolean> => {
  try {
    if (Capacitor.isPluginAvailable('Clipboard')) {
      await Clipboard.write({ string: content });
      return true;
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(content);
      return true;
    }
  } catch (err) {
    console.error('Clipboard error:', err);
  }
  return false;
};

/**
 * Sync native mobile status bar color style with active theme ('dark' | 'light')
 */
export const syncNativeStatusBar = async (theme: 'dark' | 'light'): Promise<void> => {
  try {
    if (Capacitor.isPluginAvailable('StatusBar')) {
      if (theme === 'light') {
        await StatusBar.setStyle({ style: Style.Light });
        await StatusBar.setBackgroundColor({ color: '#FFFFFF' });
      } else {
        await StatusBar.setStyle({ style: Style.Dark });
        await StatusBar.setBackgroundColor({ color: '#111111' });
      }
    }
  } catch (err) {
    // Ignore status bar errors on web platforms
  }
};

/**
 * Hide native mobile app splash screen when app is fully mounted
 */
export const hideNativeSplashScreen = async (): Promise<void> => {
  try {
    if (Capacitor.isPluginAvailable('SplashScreen')) {
      await SplashScreen.hide();
    }
  } catch (err) {
    // Ignore splash screen errors on web platforms
  }
};
