/**
 * Rexique 多主题系统
 * 预设仅定义品牌相关色；中性色由 base/dark color.json 提供。
 */

export interface RexiqueThemePreset {
  key: string;
  name: string;
  backgroundImage: Resource;
  brand: string;
  brandSoft: string;
  brandPressed: string;
  onBrand: string;
}

export const REXIQUE_THEMES: RexiqueThemePreset[] = [
  {
    key: 'theme1',
    backgroundImage: $r('app.media.app_no1_pinkgoldhills'),
    brand: '#A6605C',
    brandSoft: '#33B77C78',
    brandPressed: '#8A4E4A',
    onBrand: '#FFFFFF',
    name: '玫瑰金丝绸'
  },
  {
    key: 'theme2',
    backgroundImage: $r('app.media.app_no2_bluegoldhills'),
    brand: '#4F79A8',
    brandSoft: '#334F79A8',
    brandPressed: '#3E638C',
    onBrand: '#FFFFFF',
    name: '蓝金夜幕'
  },
  {
    key: 'theme3',
    // TODO(theme3): 背景图暂用 theme1 占位，后续背景图入库后仅替换下方 $r 引用即可生效。
    backgroundImage: $r('app.media.app_no1_pinkgoldhills'),
    brand: '#477E61',
    brandSoft: '#33477E61',
    brandPressed: '#38664E',
    onBrand: '#FFFFFF',
    name: '森林晨光'
  },
  {
    key: 'theme4',
    // TODO(theme4): 背景图暂用 theme1 占位，后续背景图入库后仅替换下方 $r 引用即可生效。
    backgroundImage: $r('app.media.app_no1_pinkgoldhills'),
    brand: '#9A682F',
    brandSoft: '#339A682F',
    brandPressed: '#7E5526',
    onBrand: '#FFFFFF',
    name: '琥珀暮光'
  },
  {
    key: 'theme5',
    // TODO(theme5): 背景图暂用 theme1 占位，后续背景图入库后仅替换下方 $r 引用即可生效。
    backgroundImage: $r('app.media.app_no1_pinkgoldhills'),
    brand: '#7E6BAA',
    brandSoft: '#337E6BAA',
    brandPressed: '#665691',
    onBrand: '#FFFFFF',
    name: '紫罗兰月光'
  }
];
