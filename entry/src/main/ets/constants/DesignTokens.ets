
import { ThemeManager } from '../themes/ThemeManager';
import { RexiqueThemeColors } from '../themes/ThemeConfig';

/**
 * Rexique 全局 Design Tokens
 * 所有颜色统一从当前主题读取。
 */
export class DesignTokens {
  private static get colors(): RexiqueThemeColors {
    return ThemeManager.getCurrentTheme().colors;
  }

  // 品牌与基础颜色
  static get forest(): string { return this.colors.primary; }
  static get forestDeep(): string { return this.colors.primaryPressed; }
  static get lake(): string { return this.colors.secondary; }
  static get gooseYellow(): string { return this.colors.accent; }

  // 页面基础
  static get canvas(): string { return this.colors.background; }
  static get surface(): string { return this.colors.surface; }
  static get surfaceVariant(): string { return this.colors.surfaceVariant; }
  static get ink(): string { return this.colors.textPrimary; }
  static get inkSecondary(): string { return this.colors.textSecondary; }
  static get muted(): string { return this.colors.textMuted; }
  static get outline(): string { return this.colors.border; }
  static get outlineSoft(): string { return this.colors.borderSoft; }
  static get primaryContainer(): string { return this.colors.primarySoft; }
  static get onPrimary(): string { return this.colors.textOnPrimary; }
  static get softGreen(): string { return this.colors.primarySoft; }

  // 状态反馈
  static get success(): string { return this.colors.success; }
  static get successBg(): string { return this.colors.successBackground; }
  static get error(): string { return this.colors.error; }
  static get errorBg(): string { return this.colors.errorBackground; }
  static get info(): string { return this.colors.info; }
  static get infoBg(): string { return this.colors.infoBackground; }
  static get warning(): string { return this.colors.warning; }
  static get warningBg(): string { return this.colors.warningBackground; }

  // 学习评价
  static get ratingAgain(): string { return this.colors.ratingAgain; }
  static get ratingAgainBg(): string { return this.colors.ratingAgainBackground; }
  static get ratingHard(): string { return this.colors.ratingHard; }
  static get ratingHardBg(): string { return this.colors.ratingHardBackground; }
  static get ratingGood(): string { return this.colors.ratingGood; }
  static get ratingGoodBg(): string { return this.colors.ratingGoodBackground; }
  static get ratingEasy(): string { return this.colors.ratingEasy; }
  static get ratingEasyBg(): string { return this.colors.ratingEasyBackground; }

  // Hero 区域
  static get heroStart(): string { return this.colors.heroStart; }
  static get heroEnd(): string { return this.colors.heroEnd; }
  static get shadow(): string { return this.colors.glassShadow; }
  static get barTrack(): string { return this.colors.progressTrack; }
  static get onHero(): string { return this.colors.textOnHero; }
  static get onHeroMuted(): string { return this.colors.textOnHeroMuted; }

  static get heroGlassPearl(): string { return this.colors.glassFillSoft; }
  static get heroGlassGoldFoil(): string { return this.colors.heroAccentSoft; }
  static get heroGlassBeigeGold(): string { return this.colors.heroAccentSoft; }
  static get heroGlassGoldBrown(): string { return this.colors.heroEnd; }

  static get heroGoldBrown(): string { return this.colors.heroText; }
  static get heroGoldBrownMuted(): string { return this.colors.heroTextMuted; }
  static get heroBeigeGold(): string { return this.colors.heroAccent; }
  static get heroMistPink(): string { return this.colors.primarySoft; }
  static get heroPearl(): string { return this.colors.background; }
  static get heroGoldFoil(): string { return this.colors.heroAccent; }
  static get heroOnDark(): string { return this.colors.textOnHero; }
  static get heroOnDarkMuted(): string { return this.colors.textOnHeroMuted; }
  static get heroTrack(): string { return this.colors.heroTrack; }
  static get heroChipBg(): string { return this.colors.heroChipBackground; }

  // 玻璃效果
  static get glassFill(): string { return this.colors.glassFill; }
  static get glassFillSoft(): string { return this.colors.glassFillSoft; }
  static get glassFillStrong(): string { return this.colors.glassFillStrong; }
  static get glassBorder(): string { return this.colors.glassBorder; }
  static get glassBorderSoft(): string { return this.colors.glassBorderSoft; }
  static get glassTrack(): string { return this.colors.glassTrack; }
  static get glassAccent(): string { return this.colors.cardBackground; }
  static get glassAccentSoft(): string { return this.colors.primarySoft; }
  static get glassBlur(): BlurStyle { return this.colors.glassBlur; }

  static get glassSuccessBg(): string { return this.colors.successBackground; }
  static get glassErrorBg(): string { return this.colors.errorBackground; }
  static get glassInfoBg(): string { return this.colors.infoBackground; }
  static get glassWarningBg(): string { return this.colors.warningBackground; }
  static get glassRatingAgainBg(): string { return this.colors.ratingAgainBackground; }
  static get glassRatingHardBg(): string { return this.colors.ratingHardBackground; }
  static get glassRatingGoodBg(): string { return this.colors.ratingGoodBackground; }
  static get glassRatingEasyBg(): string { return this.colors.ratingEasyBackground; }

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
