@Component
export struct GlassPanel {
  @Prop panelBackground: ResourceColor = '';
  @Prop panelBorder: ResourceColor = '';
  @Prop panelShadow: ResourceColor = '';

  @Builder
  private emptyContent() {
  }

  @BuilderParam content: () => void = this.emptyContent;

  build() {
    Column() {
      this.content()
    }
    .width('100%')
    .padding(20)
    .backgroundColor(this.panelBackground)
    .backgroundBlurStyle(BlurStyle.Thick)
    .border({ width: 1, color: this.panelBorder })
    .borderRadius(28)
    .shadow({ radius: 24, color: this.panelShadow, offsetX: 0, offsetY: 8 })
  }
}
