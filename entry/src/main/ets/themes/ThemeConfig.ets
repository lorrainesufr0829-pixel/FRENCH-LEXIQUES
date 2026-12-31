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

export interface RexiqueThemePreset {
  key: string;
  backgroundImage: Resource;
  panelBackground: string;
  panelBorder: string;
  panelShadow: string;
  dividerColor: string;
  accentLineColor: string;
  textPrimary: string;
  textSecondary: string;
  navBackground: string;
  navSelected: string;
  name: string;
}

export const REXIQUE_THEMES: RexiqueThemePreset[] = [
  {
    key: 'theme1',
    backgroundImage: $r('app.media.app_no1_pinkgoldhills'),
    panelBackground: '#1AFFFFFF',
    panelBorder: '#8CFFFFFF',
    panelShadow: '#0F785A46',
    dividerColor: '#73C6A36E',
    accentLineColor: '#C6A36E',
    textPrimary: '#5B4033',
    textSecondary: '#6B5142',
    navBackground: '#24FFFFFF',
    navSelected: '#C6A36E',
    name: '玫瑰金丝绸'
  },
  {
    key: 'theme2',
    backgroundImage: $r('app.media.app_no2_bluegoldhills'),
    panelBackground: '#3314243A',
    panelBorder: '#66FFFFFF',
    panelShadow: '#26081220',
    dividerColor: '#73C6A36E',
    accentLineColor: '#D8C39A',
    textPrimary: '#F7F2E8',
    textSecondary: '#D5DDEA',
    navBackground: '#3314243A',
    navSelected: '#D8B77F',
    name: '蓝金夜幕'
  },
  {
    key: 'theme3',
    // TODO(theme3): 背景图暂用 theme1 占位，后续背景图入库后仅替换下方 $r 引用即可生效。
    backgroundImage: $r('app.media.app_no1_pinkgoldhills'),
    panelBackground: '#1AFFFFFF',
    panelBorder: '#8CFFFFFF',
    panelShadow: '#0F2F4A3A',
    dividerColor: '#733E7A5E',
    accentLineColor: '#6FA07A',
    textPrimary: '#243D31',
    textSecondary: '#4A6357',
    navBackground: '#24FFFFFF',
    navSelected: '#6FA07A',
    name: '森林晨光'
  },
  {
    key: 'theme4',
    // TODO(theme4): 背景图暂用 theme1 占位，后续背景图入库后仅替换下方 $r 引用即可生效。
    backgroundImage: $r('app.media.app_no1_pinkgoldhills'),
    panelBackground: '#1AFFFFFF',
    panelBorder: '#8CFFFFFF',
    panelShadow: '#0F6B4A1E',
    dividerColor: '#73B07A45',
    accentLineColor: '#C98B4A',
    textPrimary: '#4A3220',
    textSecondary: '#6B4F38',
    navBackground: '#24FFFFFF',
    navSelected: '#C98B4A',
    name: '琥珀暮光'
  },
  {
    key: 'theme5',
    // TODO(theme5): 背景图暂用 theme1 占位，后续背景图入库后仅替换下方 $r 引用即可生效。
    backgroundImage: $r('app.media.app_no1_pinkgoldhills'),
    panelBackground: '#1AFFFFFF',
    panelBorder: '#8CFFFFFF',
    panelShadow: '#0F4A3A5E',
    dividerColor: '#738F7AA8',
    accentLineColor: '#9B87C4',
    textPrimary: '#3A2F4E',
    textSecondary: '#5D5076',
    navBackground: '#24FFFFFF',
    navSelected: '#9B87C4',
    name: '紫罗兰月光'
  }
];
