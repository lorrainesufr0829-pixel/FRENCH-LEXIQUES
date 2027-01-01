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

export function getHeaderTitleColor(key: string): Resource {
  if (key === 'theme2') return $r('app.color.header_title_2');
  if (key === 'theme3') return $r('app.color.header_title_3');
  if (key === 'theme4') return $r('app.color.header_title_4');
  if (key === 'theme5') return $r('app.color.header_title_5');
  return $r('app.color.header_title_1');
}

export function getHeaderLabelColor(key: string): Resource {
  if (key === 'theme2') return $r('app.color.header_label_2');
  if (key === 'theme3') return $r('app.color.header_label_3');
  if (key === 'theme4') return $r('app.color.header_label_4');
  if (key === 'theme5') return $r('app.color.header_label_5');
  return $r('app.color.header_label_1');
}

export function getHeaderMetaColor(key: string): Resource {
  if (key === 'theme2') return $r('app.color.header_meta_2');
  if (key === 'theme3') return $r('app.color.header_meta_3');
  if (key === 'theme4') return $r('app.color.header_meta_4');
  if (key === 'theme5') return $r('app.color.header_meta_5');
  return $r('app.color.header_meta_1');
}

export function getHeaderShadowColor(key: string): Resource {
  if (key === 'theme2') return $r('app.color.header_shadow_2');
  if (key === 'theme3') return $r('app.color.header_shadow_3');
  if (key === 'theme4') return $r('app.color.header_shadow_4');
  if (key === 'theme5') return $r('app.color.header_shadow_5');
  return $r('app.color.header_shadow_1');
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
