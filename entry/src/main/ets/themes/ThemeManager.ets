import { common } from '@kit.AbilityKit';
import { PreferencesService } from '../services/PreferenceService';
import { RexiqueThemePreset, REXIQUE_THEMES } from './ThemeConfig';

export const THEME_KEY_STORAGE: string = 'currentThemeKey';
export const DEFAULT_THEME_KEY: string = 'theme1';

export function getThemePreset(key: string): RexiqueThemePreset {
  for (let i = 0; i < REXIQUE_THEMES.length; i++) {
    if (REXIQUE_THEMES[i].key === key) {
      return REXIQUE_THEMES[i];
    }
  }
  return REXIQUE_THEMES[0];
}

/**
 * 全局主题切换入口：背景图与品牌色参与 300ms 过渡。
 */
export function setTheme(key: string): void {
  const currentKey: string | undefined = AppStorage.get<string>(THEME_KEY_STORAGE);
  const resolvedCurrent: string = currentKey === undefined ? DEFAULT_THEME_KEY : currentKey;
  if (resolvedCurrent === key) {
    return;
  }

  animateTo({ duration: 300, curve: Curve.EaseInOut }, () => {
    AppStorage.setOrCreate(THEME_KEY_STORAGE, key);
  });
}

/**
 * Rexique 多主题管理器
 * 统一管理主题初始化与恢复。
 */
export class ThemeManager {
  /**
   * 初始化主题并恢复上次保存的选择。
   */
  static async initialize(context: common.UIAbilityContext): Promise<void> {
    await PreferencesService.initialize(context);

    const savedThemeKey = await PreferencesService.getThemeMode();
    let resolvedKey: string = DEFAULT_THEME_KEY;
    for (let i = 0; i < REXIQUE_THEMES.length; i++) {
      if (REXIQUE_THEMES[i].key === savedThemeKey) {
        resolvedKey = savedThemeKey;
        break;
      }
    }
    AppStorage.setOrCreate(THEME_KEY_STORAGE, resolvedKey);
  }
}
