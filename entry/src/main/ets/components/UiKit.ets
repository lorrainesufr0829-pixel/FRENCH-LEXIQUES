import { DesignTokens } from '../constants/DesignTokens';
import {
  getHeaderLabelColor, getHeaderMetaColor, getHeaderShadowColor, getHeaderTitleColor
} from '../themes/ThemeManager';

export interface UiSegmentOption {
  key: string;
  label: string;
}

@Builder
function bareDefaultBuilder() {}

@Component
export struct UiPageHeader {
  @Prop title: string = '';
  @Prop subtitle: string = '';
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';

  build() {
    Column({ space: 4 }) {
      Text(this.title)
        .fontSize(26)
        .fontWeight(FontWeight.Bold)
        .fontColor(getHeaderTitleColor(this.currentThemeKey))
        .letterSpacing(0.3)
        .textShadow({
          radius: 12,
          color: getHeaderShadowColor(this.currentThemeKey),
          offsetX: 0,
          offsetY: 2
        })
      if (this.subtitle) {
        Text(this.subtitle)
          .fontSize(13)
          .fontColor(getHeaderMetaColor(this.currentThemeKey))
          .textShadow({
            radius: 8,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 1
          })
      }
    }
    .alignItems(HorizontalAlign.Start)
    .width('100%')
  }
}

@Component
export struct UiSegmentedControl {
  @Prop options: UiSegmentOption[] = [];
  @Prop selectedKey: string = '';
  onSelect: (key: string) => void = (_key: string) => {};
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';

  build() {
    Row() {
      ForEach(this.options, (option: UiSegmentOption) => {
        Text(option.label)
          .fontSize(13)
          .fontWeight(this.selectedKey === option.key ? FontWeight.Bold : FontWeight.Medium)
          .fontColor(this.selectedKey === option.key ? DesignTokens.onPrimary : DesignTokens.inkSecondary)
          .textAlign(TextAlign.Center)
          .height(36)
          .layoutWeight(1)
          .backgroundColor(this.selectedKey === option.key ? DesignTokens.glassAccent : Color.Transparent)
          .backgroundBlurStyle(this.selectedKey === option.key ? DesignTokens.glassBlur : BlurStyle.NONE)
          .border({ width: this.selectedKey === option.key ? 1 : 0, color: DesignTokens.glassBorder })
          .borderRadius(DesignTokens.radiusPill)
          .onClick(() => { this.onSelect(option.key); })
      }, (option: UiSegmentOption) => option.key)
    }
    .padding(4)
    .backgroundColor(DesignTokens.glassFillSoft)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusPill)
    .width('100%')
  }
}

@Component
export struct UiNotice {
  @Prop message: string = '';
  @Prop tone: string = 'success';
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';

  private toneColor(): ResourceColor {
    if (this.tone === 'error') return $r('app.color.danger');
    if (this.tone === 'info') return $r('app.color.info');
    if (this.tone === 'warning') return $r('app.color.warning');

    return $r('app.color.success_text');
  }

  private toneBackground(): ResourceColor {
    if (this.tone === 'error') return $r('app.color.danger_bg');
    if (this.tone === 'info') return $r('app.color.info_bg');
    if (this.tone === 'warning') return $r('app.color.warning_bg');
    return $r('app.color.success_bg');
  }

  private toneIcon(): Resource {
    if (this.tone === 'error') return $r('sys.symbol.exclamationmark_circle_fill');
    if (this.tone === 'info') return $r('sys.symbol.info_circle_fill');
    if (this.tone === 'warning') return $r('sys.symbol.exclamationmark_triangle_fill');
    return $r('sys.symbol.checkmark_circle_fill');
  }

  build() {
    if (this.message) {
      Row({ space: 8 }) {
        SymbolGlyph(this.toneIcon())
          .fontSize(16)
          .fontColor([this.toneColor()])
        Text(this.message)
          .fontSize(12)
          .fontColor(this.toneColor())
          .lineHeight(18)
          .layoutWeight(1)
      }
      .padding({ left: 12, right: 12, top: 10, bottom: 10 })
      .backgroundColor(this.toneBackground())
      .backgroundBlurStyle(DesignTokens.glassBlur)
      .border({ width: 1, color: DesignTokens.glassBorder })
      .borderRadius(DesignTokens.radiusSm)
      .width('100%')
    }
  }
}

@Component
export struct UiStatusView {
  @Prop loading: boolean = false;
  @Prop loadingText: string = '正在同步数据…';
  @Prop errorMessage: string = '';
  @Prop emptyIcon: Resource = $r('sys.symbol.leaf');
  @Prop emptyTitle: string = '';
  @Prop emptyBody: string = '';
  onRetry: () => void = () => {};
  @Consume('themeRevision') themeRevision: number;
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';

  build() {
    Column() {
      if (this.loading) {
        Column({ space: 12 }) {
          LoadingProgress()
            .width(34)
            .height(34)
            .color(DesignTokens.forest)
          Text(this.loadingText)
            .fontSize(13)
            .fontColor(getHeaderMetaColor(this.currentThemeKey))
            .textShadow({
              radius: 8,
              color: getHeaderShadowColor(this.currentThemeKey),
              offsetX: 0,
              offsetY: 1
            })
        }
        .justifyContent(FlexAlign.Center)
        .padding({ top: 36, bottom: 36 })
        .width('100%')
      } else if (this.errorMessage) {
        Column({ space: 10 }) {
          SymbolGlyph($r('sys.symbol.exclamationmark_triangle_fill'))
            .fontSize(30)
            .fontColor([DesignTokens.error])
          Text(this.errorMessage)
            .fontSize(13)
            .lineHeight(20)
            .fontColor(DesignTokens.inkSecondary)
            .textAlign(TextAlign.Center)
          Button('重新加载')
            .height(40)
            .fontSize(13)
            .fontColor(DesignTokens.textOnGlass)
            .backgroundColor(DesignTokens.glassAccent)
            .backgroundBlurStyle(DesignTokens.glassBlur)
            .border({ width: 1, color: DesignTokens.glassBorder })
            .borderRadius(DesignTokens.radiusPill)
            .padding({ left: 22, right: 22 })
            .onClick(() => { this.onRetry(); })
        }
        .padding(22)
        .backgroundColor(DesignTokens.glassErrorBg)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusMd)
        .width('100%')
      } else if (this.emptyTitle) {
        Column({ space: 8 }) {
          SymbolGlyph(this.emptyIcon)
            .fontSize(34)
            .fontColor([DesignTokens.lake])
          Text(this.emptyTitle)
            .fontSize(15)
            .fontWeight(FontWeight.Medium)
            .fontColor(DesignTokens.ink)
          if (this.emptyBody) {
            Text(this.emptyBody)
              .fontSize(13)
              .lineHeight(21)
              .fontColor(DesignTokens.muted)
              .textAlign(TextAlign.Center)
          }
        }
        .padding({ left: 22, right: 22, top: 26, bottom: 26 })
        .backgroundColor(DesignTokens.glassFillSoft)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusMd)
        .width('100%')
      }
    }
    .width('100%')
  }
}

@Component
export struct UiStatTile {
  @Prop title: string = '';
  @Prop value: string = '';
  @Prop suffix: string = '';
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';

  build() {
    Column({ space: 6 }) {
      Row({ space: 6 }) {
        Column()
          .width(4)
          .height(12)
          .backgroundColor(DesignTokens.lake)
          .borderRadius(2)
        Text(this.title)
          .fontSize(12)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(VerticalAlign.Center)
      Row({ space: 4 }) {
        Text(this.value)
          .fontSize(26)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        if (this.suffix) {
          Text(this.suffix)
            .fontSize(11)
            .fontColor(DesignTokens.muted)
            .margin({ bottom: 4 })
        }
      }
      .alignItems(VerticalAlign.Bottom)
    }
    .alignItems(HorizontalAlign.Start)
    .padding(16)
    .layoutWeight(1)
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusMd)
    .shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 4 })
  }
}

@Component
export struct UiProgressRing {
  @Prop percent: number = 0;
  @Prop ringSize: number = 74;
  @Prop ringColor: ResourceColor = '';
  @Prop ringTrack: ResourceColor = '';
  @Prop labelColor: ResourceColor = '';
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';

  build() {
    Stack({ alignContent: Alignment.Center }) {
      Progress({ value: this.percent, total: 100, type: ProgressType.Ring })
        .width(this.ringSize)
        .height(this.ringSize)
        .color(this.ringColor || DesignTokens.progress)
        .backgroundColor(this.ringTrack || DesignTokens.barTrack)
        .style({ strokeWidth: 6 })
      Text(Math.round(this.percent).toString() + '%')
        .fontSize(14)
        .fontWeight(FontWeight.Bold)
        .fontColor(this.labelColor || $r('app.color.text_primary'))
    }
    .width(this.ringSize)
    .height(this.ringSize)
  }
}

@Component
export struct UiSectionLabel {
  @Prop label: string = '';
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';

  build() {
    Text(this.label)
      .fontSize(13)
      .fontWeight(FontWeight.Bold)
      .fontColor(getHeaderLabelColor(this.currentThemeKey))
      .letterSpacing(1)
      .textShadow({
        radius: 8,
        color: getHeaderShadowColor(this.currentThemeKey),
        offsetX: 0,
        offsetY: 1
      })
      .width('100%')
  }
}

export { bareDefaultBuilder };
