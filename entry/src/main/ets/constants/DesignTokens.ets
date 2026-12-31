import { getThemePreset } from '../themes/ThemeManager';
import { RexiqueThemePreset } from '../themes/ThemeConfig';

/**
 * Rexique 全局 Design Tokens
 * 中性色统一来自 base/dark color.json，系统深浅色自动切换；
 * 品牌色来自当前预设主题。
 */
export class DesignTokens {
  private static get preset(): RexiqueThemePreset {
    const key: string | undefined = AppStorage.get<string>('currentThemeKey');
    return getThemePreset(key === undefined ? 'theme1' : key);
  }

  // 品牌与基础颜色
  static get forest(): string { return this.preset.brand; }
  static get forestDeep(): ResourceColor { return $r('app.color.text_primary'); }
  static get lake(): string { return this.preset.brand; }
  static get gooseYellow(): ResourceColor { return $r('app.color.hero_accent'); }

  // 页面基础
  static get canvas(): ResourceColor { return $r('app.color.bg_page'); }
  static get surface(): ResourceColor { return $r('app.color.bg_card'); }
  static get surfaceVariant(): ResourceColor { return $r('app.color.bg_input'); }
  static get ink(): ResourceColor { return $r('app.color.text_primary'); }
  static get inkSecondary(): ResourceColor { return $r('app.color.text_secondary'); }
  static get muted(): ResourceColor { return $r('app.color.text_tertiary'); }
  static get textBrand(): ResourceColor { return $r('app.color.text_brand'); }
  static get textTitle(): ResourceColor { return $r('app.color.text_title'); }
  static get textOnGlass(): ResourceColor { return $r('app.color.text_on_glass'); }
  static get textDisabled(): ResourceColor { return $r('app.color.text_disabled'); }
  static get textInverse(): ResourceColor { return $r('app.color.text_inverse'); }
  static get outline(): ResourceColor { return $r('app.color.border_subtle'); }
  static get outlineSoft(): ResourceColor { return $r('app.color.divider'); }
  static get primaryContainer(): string { return this.preset.brandSoft; }
  static get onPrimary(): ResourceColor { return $r('app.color.text_on_glass'); }
  static get softGreen(): string { return this.preset.brandSoft; }

  // 状态反馈
  static get success(): ResourceColor { return $r('app.color.success_text'); }
  static get successBg(): ResourceColor { return $r('app.color.success_bg'); }
  static get error(): ResourceColor { return $r('app.color.danger'); }
  static get errorBg(): ResourceColor { return $r('app.color.danger_bg'); }
  static get info(): ResourceColor { return $r('app.color.info'); }
  static get infoBg(): ResourceColor { return $r('app.color.info_bg'); }
  static get warning(): ResourceColor { return $r('app.color.warning'); }
  static get warningBg(): ResourceColor { return $r('app.color.warning_bg'); }

  // 学习评价
  static get ratingAgain(): ResourceColor { return $r('app.color.rating_again'); }
  static get ratingAgainBg(): ResourceColor { return $r('app.color.rating_again_bg'); }
  static get ratingHard(): ResourceColor { return $r('app.color.rating_hard'); }
  static get ratingHardBg(): ResourceColor { return $r('app.color.rating_hard_bg'); }
  static get ratingGood(): ResourceColor { return $r('app.color.rating_good'); }
  static get ratingGoodBg(): ResourceColor { return $r('app.color.rating_good_bg'); }
  static get ratingEasy(): ResourceColor { return $r('app.color.rating_easy'); }
  static get ratingEasyBg(): ResourceColor { return $r('app.color.rating_easy_bg'); }

  // Hero 区域
  static get heroStart(): ResourceColor { return $r('app.color.hero_start'); }
  static get heroEnd(): ResourceColor { return $r('app.color.hero_end'); }
  static get shadow(): ResourceColor { return $r('app.color.glass_shadow'); }
  static get barTrack(): ResourceColor { return $r('app.color.glass_track'); }
  static get onHero(): ResourceColor { return $r('app.color.hero_text'); }
  static get onHeroMuted(): ResourceColor { return $r('app.color.hero_text_muted'); }

  static get heroGlassPearl(): ResourceColor { return $r('app.color.glass_fill_soft'); }
  static get heroGlassGoldFoil(): ResourceColor { return $r('app.color.hero_accent_soft'); }
  static get heroGlassBeigeGold(): ResourceColor { return $r('app.color.hero_accent_soft'); }
  static get heroGlassGoldBrown(): ResourceColor { return $r('app.color.hero_end'); }

  static get heroGoldBrown(): ResourceColor { return $r('app.color.hero_text'); }
  static get heroGoldBrownMuted(): ResourceColor { return $r('app.color.hero_text_muted'); }
  static get heroBeigeGold(): ResourceColor { return $r('app.color.hero_accent'); }
  static get heroMistPink(): string { return this.preset.brandSoft; }
  static get heroPearl(): ResourceColor { return $r('app.color.bg_page'); }
  static get heroGoldFoil(): ResourceColor { return $r('app.color.hero_accent'); }
  static get heroOnDark(): ResourceColor { return $r('app.color.hero_text'); }
  static get heroOnDarkMuted(): ResourceColor { return $r('app.color.hero_text_muted'); }
  static get heroTrack(): ResourceColor { return $r('app.color.hero_track'); }
  static get heroChipBg(): ResourceColor { return $r('app.color.hero_chip_bg'); }

  // 玻璃效果
  static get glassFill(): ResourceColor { return $r('app.color.glass_fill'); }
  static get glassFillSoft(): ResourceColor { return $r('app.color.glass_fill_soft'); }
  static get glassFillStrong(): ResourceColor { return $r('app.color.glass_fill_strong'); }
  static get glassBorder(): ResourceColor { return $r('app.color.glass_border'); }
  static get glassBorderSoft(): ResourceColor { return $r('app.color.glass_border_soft'); }
  static get glassTrack(): ResourceColor { return $r('app.color.glass_track'); }
  static get glassAccent(): ResourceColor { return $r('app.color.glass_fill_soft'); }
  static get glassAccentSoft(): string { return this.preset.brandSoft; }
  static get glassBlur(): BlurStyle { return BlurStyle.Thin; }

  static get glassSuccessBg(): ResourceColor { return $r('app.color.success_bg'); }
  static get glassErrorBg(): ResourceColor { return $r('app.color.danger_bg'); }
  static get glassInfoBg(): ResourceColor { return $r('app.color.info_bg'); }
  static get glassWarningBg(): ResourceColor { return $r('app.color.warning_bg'); }
  static get glassRatingAgainBg(): ResourceColor { return $r('app.color.rating_again_bg'); }
  static get glassRatingHardBg(): ResourceColor { return $r('app.color.rating_hard_bg'); }
  static get glassRatingGoodBg(): ResourceColor { return $r('app.color.rating_good_bg'); }
  static get glassRatingEasyBg(): ResourceColor { return $r('app.color.rating_easy_bg'); }

  // 图标颜色
  static get iconPrimary(): ResourceColor { return $r('app.color.text_primary'); }
  static get iconSecondary(): ResourceColor { return $r('app.color.text_secondary'); }
  static get iconSelected(): string { return this.preset.brand; }
  static get iconDisabled(): ResourceColor { return $r('app.color.text_tertiary'); }

  // 边框与容器
  static get borderFocused(): string { return this.preset.brand; }
  static get dialogBackground(): ResourceColor { return $r('app.color.bg_card'); }
  static get inputBackground(): ResourceColor { return $r('app.color.bg_input'); }
  static get overlayBackground(): ResourceColor { return $r('app.color.bg_scrim'); }

  // 按钮
  static get buttonPrimary(): string { return this.preset.brand; }
  static get buttonPrimaryPressed(): string { return this.preset.brandPressed; }
  static get buttonPrimaryDisabled(): ResourceColor { return $r('app.color.border_subtle'); }
  static get buttonSecondary(): ResourceColor { return $r('app.color.bg_input'); }
  static get buttonSecondaryPressed(): ResourceColor { return $r('app.color.divider'); }
  static get buttonText(): string { return this.preset.onBrand; }
  static get buttonDisabledText(): ResourceColor { return $r('app.color.text_tertiary'); }

  // 导航栏
  static get navigationBackground(): ResourceColor { return $r('app.color.bg_nav'); }
  static get navigationSelectedBackground(): string { return this.preset.brandSoft; }
  static get navigationSelected(): string { return this.preset.brand; }
  static get navigationUnselected(): ResourceColor { return $r('app.color.text_secondary'); }
  static get navigationDisabled(): ResourceColor { return $r('app.color.text_tertiary'); }

  // 进度条
  static get progress(): string { return this.preset.brand; }
  static get progressCompleted(): ResourceColor { return $r('app.color.hero_accent'); }

  // 交互状态
  static get stateSelected(): string { return this.preset.brandSoft; }
  static get stateUnselected(): ResourceColor { return $r('app.color.bg_input'); }
  static get statePressed(): ResourceColor { return $r('app.color.divider'); }
  static get stateDisabled(): ResourceColor { return $r('app.color.bg_input'); }
  static get stateFocused(): string { return this.preset.brand; }

  // 圆角
  static readonly radiusSm: number = 12;
  static readonly radiusMd: number = 16;
  static readonly radiusLg: number = 22;
  static readonly radiusPill: number = 999;

  // 间距
  static readonly spaceXs: number = 6;
  static readonly spaceSm: number = 10;
  static readonly spaceMd: number = 16;
  static readonly spaceLg: number = 22;
  static readonly spaceXl: number = 28;
}
