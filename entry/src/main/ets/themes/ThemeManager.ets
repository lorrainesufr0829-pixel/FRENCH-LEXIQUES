
import { RexiqueThemeConfig } from './ThemeConfig';
import { RoseGoldSilkTheme } from './presets/RoseGoldSilk';

/**
 * Rexique 主题管理器
 * 统一管理主题注册、查询和切换。
 */
export class ThemeManager {
  private static currentTheme: RexiqueThemeConfig = RoseGoldSilkTheme;

  /**
   * 获取当前主题
   */
  static getCurrentTheme(): RexiqueThemeConfig {
    return ThemeManager.currentTheme;
  }

  /**
   * 获取所有已注册主题
   */
  static getAvailableThemes(): RexiqueThemeConfig[] {
    return [
      RoseGoldSilkTheme
    ];
  }

  /**
   * 根据主题 ID 切换主题
   */
  static setTheme(themeId: string): RexiqueThemeConfig {
    const themes = ThemeManager.getAvailableThemes();

    for (let i = 0; i < themes.length; i++) {
      if (themes[i].id === themeId) {
        ThemeManager.currentTheme = themes[i];
        return ThemeManager.currentTheme;
      }
    }

    return ThemeManager.currentTheme;
  }
}

