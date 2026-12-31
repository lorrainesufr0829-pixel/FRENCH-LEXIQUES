
import { RexiqueThemeConfig } from '../ThemeConfig';

/**
 * Rose Gold Silk
 * 玫瑰金丝绸主题
 */
export const RoseGoldSilkTheme: RexiqueThemeConfig = {
  id: 'rose-gold-silk',
  name: 'Rose Gold Silk',
  description: '珍珠白、柔雾粉与香槟玫瑰金',

  // 实际背景资源：
  // entry/src/main/resources/base/media/app_no1_pinkgoldhills.jpeg
  backgroundImage: $r('app.media.app_no1_pinkgoldhills'),

  colors: {
    background: '#F7F0EE',
    surface: '#FFFAF8',
    surfaceVariant: '#F0E4E1',

    textPrimary: '#493B3A',
    textSecondary: '#796765',
    textMuted: '#A18D89',
    textOnPrimary: '#FFFFFF',
    textOnHero: '#FFF9F5',
    textOnHeroMuted: '#EBDCD8',

    primary: '#B77C78',
    primaryPressed: '#98615E',
    primarySoft: '#EBD5D1',
    secondary: '#C5A17F',
    accent: '#D8B77F',

    iconPrimary: '#735653',
    iconSecondary: '#A18D89',
    iconSelected: '#B77C78',
    iconDisabled: '#C9BDBA',

    border: '#DCCBC6',
    borderSoft: '#EDE2DF',
    borderFocused: '#C18A82',

    cardBackground: '#FFFAF8',
    dialogBackground: '#FFFDFC',
    inputBackground: '#F8F1EF',
    overlayBackground: '#66493F3B',

    buttonPrimary: '#B77C78',
    buttonPrimaryPressed: '#98615E',
    buttonPrimaryDisabled: '#D8C5C1',
    buttonSecondary: '#EADBD5',
    buttonSecondaryPressed: '#DDC8C1',
    buttonText: '#FFFFFF',
    buttonDisabledText: '#A99B98',

    navigationBackground: '#F8F0ED',
    navigationSelectedBackground: '#EBD8D3',
    navigationSelected: '#A86F6A',
    navigationUnselected: '#A18D89',
    navigationDisabled: '#C9BDBA',

    progress: '#B77C78',
    progressTrack: '#E9DEDA',
    progressCompleted: '#C5A17F',

    stateSelected: '#EBD5D1',
    stateUnselected: '#F8F1EF',
    statePressed: '#DDC4BE',
    stateDisabled: '#E8E0DD',
    stateFocused: '#C18A82',

    glassFill: '#DDFEFAF7',
    glassFillSoft: '#BFFFFFFF',
    glassFillStrong: '#F5FFFDFC',
    glassBorder: '#C8FFFFFF',
    glassBorderSoft: '#80D8C3BE',
    glassTrack: '#80E5D9D4',
    glassShadow: '#1F493B38',
    glassBlur: BlurStyle.Thin,

    heroStart: '#B98B86',
    heroEnd: '#80615F',
    heroText: '#FFF9F5',
    heroTextMuted: '#EBDCD8',
    heroAccent: '#E5C48E',
    heroAccentSoft: '#55E5C48E',
    heroTrack: '#66FFFFFF',
    heroChipBackground: '#35FFFFFF',

    success: '#668B73',
    successBackground: '#E4EEE5',
    error: '#B96868',
    errorBackground: '#F6E5E3',
    warning: '#B98A4F',
    warningBackground: '#F5ECDD',
    info: '#748A9C',
    infoBackground: '#E7EDF1',

    ratingAgain: '#B96868',
    ratingAgainBackground: '#F6E5E3',
    ratingHard: '#B98A4F',
    ratingHardBackground: '#F5ECDD',
    ratingGood: '#668B73',
    ratingGoodBackground: '#E4EEE5',
    ratingEasy: '#748A9C',
    ratingEasyBackground: '#E7EDF1'
  }
};

