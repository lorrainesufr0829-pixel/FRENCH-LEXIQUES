
import { common } from '@kit.AbilityKit';
import { PreferencesService } from '../services/PreferenceService';
import { RexiqueThemeConfig } from './ThemeConfig';
import { RoseGoldSilkTheme } from './presets/RoseGoldSilk';

/**
 * Rexique 多主题管理器
 * 统一管理主题注册、查询、切换和持久化。
 */
export class ThemeManager {
  private static currentTheme: RexiqueThemeConfig = RoseGoldSilkTheme;

  static getCurrentTheme(): RexiqueThemeConfig {
    return ThemeManager.currentTheme;
  }

  static getAvailableThemes(): RexiqueThemeConfig[] {
    return [
      RoseGoldSilkTheme
    ];
  }

  static setTheme(themeId: string): RexiqueThemeConfig {
    const themes = ThemeManager.getAvailableThemes();

    for (let i = 0; i < themes.length; i++) {
      if (themes[i].id === themeId) {
        ThemeManager.currentTheme = themes[i];
        break;
      }
    }

    return ThemeManager.currentTheme;
  }

  /**
   * 初始化主题并恢复上次保存的选择。
   */
  static async initialize(context: common.UIAbilityContext): Promise<void> {
    await PreferencesService.initialize(context);

    const savedThemeId = await PreferencesService.getThemeMode();
    ThemeManager.setTheme(savedThemeId);
  }

  /**
   * 切换主题并保存选择。
   */
  static async applyTheme(themeId: string): Promise<RexiqueThemeConfig> {
    const theme = ThemeManager.setTheme(themeId);
    await PreferencesService.setThemeMode(theme.id);
    return theme;
  }
}
