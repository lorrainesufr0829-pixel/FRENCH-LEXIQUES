
import { preferences } from '@kit.ArkData';
import { common } from '@kit.AbilityKit';

export class PreferencesService {
  private static readonly STORE_NAME: string = 'rexique_preferences';
  private static readonly THEME_KEY: string = 'rexique.theme.mode';

  private static store: preferences.Preferences | undefined = undefined;

  static async initialize(context: common.UIAbilityContext): Promise<void> {
    if (PreferencesService.store) {
      return;
    }

    PreferencesService.store = await preferences.getPreferences(
      context,
      { name: PreferencesService.STORE_NAME }
    );
  }

  static async getThemeMode(): Promise<string> {
    if (!PreferencesService.store) {
      throw new Error('Preferences 尚未初始化。');
    }

    const value = await PreferencesService.store.get(
      PreferencesService.THEME_KEY,
      'system'
    );

    return typeof value === 'string' ? value : 'system';
  }

  static async setThemeMode(mode: string): Promise<void> {
    if (!PreferencesService.store) {
      throw new Error('Preferences 尚未初始化。');
    }

    await PreferencesService.store.put(
      PreferencesService.THEME_KEY,
      mode
    );

    await PreferencesService.store.flush();
  }
}

