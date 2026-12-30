import { DesignTokens } from '../constants/DesignTokens';
import { ThemeManager } from '../themes/ThemeManager';


interface RexiqueTabItem {
  label: string;
  iconOn: Resource;
  iconOff: Resource;
}

@Component

export struct AppTabBar {
  @Prop selectedIndex: number = 0;
  onSelect: (index: number) => void = (_index: number) => {};
  @Consume('themeRevision') themeRevision: number;

  private tabItems: RexiqueTabItem[] = [
    { label: '首页', iconOn: $r('sys.symbol.house_fill'), iconOff: $r('sys.symbol.house') },
    { label: '词库', iconOn: $r('sys.symbol.bookmark_fill'), iconOff: $r('sys.symbol.bookmark') },
    { label: '学习', iconOn: $r('sys.symbol.lightbulb_fill'), iconOff: $r('sys.symbol.lightbulb') },
    { label: '统计', iconOn: $r('sys.symbol.square_grid_2x2'), iconOff: $r('sys.symbol.square_grid_2x2') },
    { label: '设置', iconOn: $r('sys.symbol.gearshape_fill'), iconOff: $r('sys.symbol.gearshape') }
  ];

  @Builder
  private TabItem(index: number, item: RexiqueTabItem) {
    Column({ space: 4 }) {
      Stack({ alignContent: Alignment.Center }) {
        if (this.selectedIndex === index) {
          Column()
            .width(42)
            .height(28)
            .backgroundColor(DesignTokens.glassFillStrong)
            .backgroundBlurStyle(DesignTokens.glassBlur)
            .border({ width: 1, color: DesignTokens.glassBorder })
            .borderRadius(DesignTokens.radiusPill)
        }
        SymbolGlyph(this.selectedIndex === index ? item.iconOn : item.iconOff)
          .fontSize(21)
          .fontColor([this.selectedIndex === index ? DesignTokens.forest : DesignTokens.muted])
      }
      .width(42)
      .height(28)
      Text(item.label)
        .fontSize(10)
        .fontWeight(this.selectedIndex === index ? FontWeight.Bold : FontWeight.Regular)
        .fontColor(this.selectedIndex === index ? DesignTokens.forest : DesignTokens.muted)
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
    .height(62)
    .padding({ left: 8, right: 8, bottom: 4 })
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: { top: 1 }, color: DesignTokens.glassBorder })
    .shadow({
      radius: 18,
      color: ThemeManager.getCurrentTheme().colors.glassShadow,
      offsetX: 0,
      offsetY: -4
    })
  }
}
