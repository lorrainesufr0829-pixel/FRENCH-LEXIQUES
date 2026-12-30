/**
 * Rexique 多主题系统
 * 统一定义所有主题必须提供的视觉属性。
 */

export interface RexiqueThemeColors {
  // 页面基础
  background: string;
  surface: string;
  surfaceVariant: string;

  // 文字
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textOnPrimary: string;
  textOnHero: string;
  textOnHeroMuted: string;

  // 品牌与强调色
  primary: string;
  primaryPressed: string;
  primarySoft: string;
  secondary: string;
  accent: string;

  // 图标
  iconPrimary: string;
  iconSecondary: string;
  iconSelected: string;
  iconDisabled: string;

  // 边框
  border: string;
  borderSoft: string;
  borderFocused: string;

  // 卡片与浮层
  cardBackground: string;
  dialogBackground: string;
  inputBackground: string;
  overlayBackground: string;

  // 按钮
  buttonPrimary: string;
  buttonPrimaryPressed: string;
  buttonPrimaryDisabled: string;
  buttonSecondary: string;
  buttonSecondaryPressed: string;
  buttonText: string;
  buttonDisabledText: string;

  // 导航栏
  navigationBackground: string;
  navigationSelectedBackground: string;
  navigationSelected: string;
  navigationUnselected: string;
  navigationDisabled: string;

  // 进度条
  progress: string;
  progressTrack: string;
  progressCompleted: string;

  // 交互状态
  stateSelected: string;
  stateUnselected: string;
  statePressed: string;
  stateDisabled: string;
  stateFocused: string;

  // 玻璃效果
  glassFill: string;
  glassFillSoft: string;
  glassFillStrong: string;
  glassBorder: string;
  glassBorderSoft: string;
  glassTrack: string;
  glassShadow: string;
  glassBlur: BlurStyle;

  // Hero 专属视觉
  heroStart: string;
  heroEnd: string;
  heroText: string;
  heroTextMuted: string;
  heroAccent: string;
  heroAccentSoft: string;
  heroTrack: string;
  heroChipBackground: string;

  // 状态反馈
  success: string;
  successBackground: string;
  error: string;
  errorBackground: string;
  warning: string;
  warningBackground: string;
  info: string;
  infoBackground: string;

  // 学习评价
  ratingAgain: string;
  ratingAgainBackground: string;
  ratingHard: string;
  ratingHardBackground: string;
  ratingGood: string;
  ratingGoodBackground: string;
  ratingEasy: string;
  ratingEasyBackground: string;
}

export interface RexiqueThemeConfig {
  id: string;
  name: string;
  description: string;
  backgroundImage: Resource;
  colors: RexiqueThemeColors;
}
