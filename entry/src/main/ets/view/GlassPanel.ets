import { deviceInfo } from '@kit.BasicServicesKit';

@Component
export struct GlassPanel {
  @Prop panelBackground: ResourceColor = '';
  @Prop panelBorder: ResourceColor = '';
  @Prop panelShadow: ResourceColor = '';

  private supportsBackdropEffect(): boolean {
    return deviceInfo.sdkApiVersion >= 11;
  }

  @BuilderParam content: () => void = this.emptyContent;

  @Builder
  private emptyContent() {
  }

  @Builder
  private glassSheen() {
    Stack({ alignContent: Alignment.TopStart }) {
      Column()
        .width('100%')
        .height('100%')
        .borderRadius(28)
        .linearGradient({
          angle: 135,
          colors: [[$r('app.color.glass_sheen_start'), 0], [$r('app.color.glass_sheen_end'), 1]]
        })
      Column()
        .width('100%')
        .height(1)
        .backgroundColor($r('app.color.glass_inset_highlight'))
    }
    .width('100%')
    .height('100%')
    .hitTestBehavior(HitTestMode.None)
  }

  @Builder
  private panelContent() {
    Column() {
      this.content()
    }
    .width('100%')
    .padding(20)
  }

  build() {
    if (this.supportsBackdropEffect()) {
      Column() {
        this.panelContent()
      }
      .width('100%')
      .borderRadius(28)
      .backgroundEffect({
        radius: 18,
        saturation: 1.5,
        brightness: 1.0,
        color: $r('app.color.glass_panel')
      })
      .border({
        width: { left: 1, top: 1, right: 1, bottom: 1 },
        color: {
          left: $r('app.color.glass_edge_strong'),
          top: $r('app.color.glass_edge_strong'),
          right: $r('app.color.glass_edge_weak'),
          bottom: $r('app.color.glass_edge_weak')
        }
      })
      .shadow({ radius: 32, color: $r('app.color.glass_shadow'), offsetX: 0, offsetY: 8 })
      .overlay(this.glassSheen())
    } else {
      Column() {
        this.panelContent()
      }
      .width('100%')
      .borderRadius(28)
      .backgroundColor($r('app.color.glass_panel_fallback'))
      .border({
        width: { left: 1, top: 1, right: 1, bottom: 1 },
        color: {
          left: $r('app.color.glass_edge_strong'),
          top: $r('app.color.glass_edge_strong'),
          right: $r('app.color.glass_edge_weak'),
          bottom: $r('app.color.glass_edge_weak')
        }
      })
      .shadow({ radius: 32, color: $r('app.color.glass_shadow'), offsetX: 0, offsetY: 8 })
      .overlay(this.glassSheen())
    }
  }
}
