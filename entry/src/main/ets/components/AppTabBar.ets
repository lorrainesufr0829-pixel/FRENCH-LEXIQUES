import { window } from '@kit.ArkUI';
import { RexiqueThemePreset } from '../themes/ThemeConfig';
import { getThemePreset } from '../themes/ThemeManager';

interface RexiqueTabItem {
  label: string;
  iconOn: Resource;
  iconOff: Resource;
}

@Component

export struct AppTabBar {
  @Prop selectedIndex: number = 0;
  onSelect: (index: number) => void = (_index: number) => {};
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';
  @Consume('themeRevision') themeRevision: number;
  @State gestureBarHeight: number = 0;

  private tabItems: RexiqueTabItem[] = [
    { label: '首页', iconOn: $r('sys.symbol.house_fill'), iconOff: $r('sys.symbol.house') },
    { label: '词库', iconOn: $r('sys.symbol.bookmark_fill'), iconOff: $r('sys.symbol.bookmark') },
    { label: '学习', iconOn: $r('sys.symbol.lightbulb_fill'), iconOff: $r('sys.symbol.lightbulb') },
    { label: '统计', iconOn: $r('sys.symbol.square_grid_2x2'), iconOff: $r('sys.symbol.square_grid_2x2') },
    { label: '设置', iconOn: $r('sys.symbol.gearshape_fill'), iconOff: $r('sys.symbol.gearshape') }
  ];

  private currentTheme(): RexiqueThemePreset {
    return getThemePreset(this.currentThemeKey);
  }

  async aboutToAppear(): Promise<void> {
    try {
      const mainWindow: window.Window = await window.getLastWindow(getContext(this));
      const gestureAvoid: window.AvoidArea =
        mainWindow.getWindowAvoidArea(window.AvoidAreaType.TYPE_NAVIGATION_INDICATOR);
      this.gestureBarHeight = px2vp(gestureAvoid.bottomRect.height);
    } catch (error) {
      console.error('Rexique tab bar safe area read failed: ' + String(error));
    }
  }

  @Builder
  private TabItem(index: number, item: RexiqueTabItem) {
    Column({ space: 3 }) {
      SymbolGlyph(this.selectedIndex === index ? item.iconOn : item.iconOff)
        .fontSize(21)
        .fontColor([this.selectedIndex === index ? $r('app.color.text_primary') : $r('app.color.text_secondary')])
      Text(item.label)
        .fontSize(11)
        .fontWeight(this.selectedIndex === index ? FontWeight.Bold : FontWeight.Regular)
        .fontColor(this.selectedIndex === index ? $r('app.color.text_primary') : $r('app.color.text_secondary'))
      Column()
        .width(4)
        .height(4)
        .backgroundColor(this.selectedIndex === index ? this.currentTheme().brand : Color.Transparent)
        .borderRadius(2)
    }
    .layoutWeight(1)
    .height(56)
    .justifyContent(FlexAlign.Center)
    .alignItems(HorizontalAlign.Center)
    .onClick(() => { this.onSelect(index); })
  }

  build() {
    Row() {
      ForEach(this.tabItems, (item: RexiqueTabItem, index: number) => {
        this.TabItem(index, item);
      }, (item: RexiqueTabItem) => item.label)
    }
    .width('100%')
    .height(62 + this.gestureBarHeight)
    .padding({ left: 8, right: 8, bottom: this.gestureBarHeight })
    .alignItems(VerticalAlign.Center)
    .backgroundColor($r('app.color.glass_fill'))
    .backdropBlur(20)
    .border({ width: 1, color: $r('app.color.glass_border') })
    .borderRadius({ topLeft: 24, topRight: 24 })
    .shadow({
      radius: 20,
      color: $r('app.color.glass_shadow'),
      offsetX: 0,
      offsetY: -4
    })
  }
}
