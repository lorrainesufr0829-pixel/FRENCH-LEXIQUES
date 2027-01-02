
import { preferences } from '@kit.ArkData';
import { common } from '@kit.AbilityKit';

export class PreferencesService {
  private static readonly STORE_NAME: string = 'rexique_preferences';
  private static readonly THEME_KEY: string = 'rexique.theme.mode';
  private static readonly GROUP_SIZE_KEY: string = 'rexique.study.group.size';
  private static readonly DAILY_GOAL_KEY: string = 'rexique.study.daily.goal';
  private static readonly MEMORY_CURVE_KEY: string = 'rexique.memory.curve.events';
  private static readonly DEFAULT_GROUP_SIZE: number = 20;
  private static readonly DEFAULT_DAILY_GOAL: number = 20;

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
      'theme1'
    );

    return typeof value === 'string' ? value : 'theme1';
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

  static async getGroupSize(): Promise<number> {
    if (!PreferencesService.store) {
      return PreferencesService.DEFAULT_GROUP_SIZE;
    }
    const value = await PreferencesService.store.get(
      PreferencesService.GROUP_SIZE_KEY,
      PreferencesService.DEFAULT_GROUP_SIZE
    );
    const size = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(size) || size <= 0) return PreferencesService.DEFAULT_GROUP_SIZE;
    return Math.max(1, Math.min(100, Math.round(size)));
  }

  static async setGroupSize(size: number): Promise<void> {
    if (!PreferencesService.store) {
      throw new Error('Preferences 尚未初始化。');
    }
    const normalized = Math.max(1, Math.min(100, Math.round(size)));
    await PreferencesService.store.put(PreferencesService.GROUP_SIZE_KEY, normalized);
    await PreferencesService.store.flush();
  }

  static async getDailyGoal(): Promise<number> {
    if (!PreferencesService.store) {
      return PreferencesService.DEFAULT_DAILY_GOAL;
    }
    const value = await PreferencesService.store.get(
      PreferencesService.DAILY_GOAL_KEY,
      PreferencesService.DEFAULT_DAILY_GOAL
    );
    const goal = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(goal) || goal <= 0) return PreferencesService.DEFAULT_DAILY_GOAL;
    return Math.max(1, Math.min(500, Math.round(goal)));
  }

  static async setDailyGoal(goal: number): Promise<void> {
    if (!PreferencesService.store) {
      throw new Error('Preferences 尚未初始化。');
    }
    const normalized = Math.max(1, Math.min(500, Math.round(goal)));
    await PreferencesService.store.put(PreferencesService.DAILY_GOAL_KEY, normalized);
    await PreferencesService.store.flush();
  }

  static async getMemoryCurveEvents(): Promise<string> {
    if (!PreferencesService.store) {
      return '{"events":[]}';
    }
    const value = await PreferencesService.store.get(
      PreferencesService.MEMORY_CURVE_KEY,
      '{"events":[]}'
    );
    return typeof value === 'string' ? value : '{"events":[]}';
  }

  static async setMemoryCurveEvents(raw: string): Promise<void> {
    if (!PreferencesService.store) {
      return;
    }
    await PreferencesService.store.put(PreferencesService.MEMORY_CURVE_KEY, raw);
    await PreferencesService.store.flush();
  }
}

