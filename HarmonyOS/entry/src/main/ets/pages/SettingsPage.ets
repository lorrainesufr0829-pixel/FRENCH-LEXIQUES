import { DesignTokens } from '../constants/DesignTokens';

@Component
export struct SettingsPage {
  email: string = '';
  onSignOut: () => void = () => {};

  build() {
    Column({ space: 18 }) {
      Column({ space: 5 }) {
        Text('设置')
          .fontSize(25)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        Text('管理账户、语言与应用偏好。')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      Column({ space: 0 }) {
        Column({ space: 5 }) {
          Text('当前账户')
            .fontSize(14)
            .fontWeight(FontWeight.Medium)
            .fontColor(DesignTokens.ink)
          Text(this.email)
            .fontSize(12)
            .fontColor(DesignTokens.muted)
        }
        .alignItems(HorizontalAlign.Start)
        .padding({ top: 16, bottom: 16 })
        .width('100%')
        Divider().color('#E9EDE8')
        this.SettingRow('界面语言', '简体中文 · 默认')
        Divider().color('#E9EDE8')
        this.SettingRow('外观主题', '森林绿与暖白')
        Divider().color('#E9EDE8')
        this.SettingRow('关于 Rexique', '版本 1.0.0')
      }
      .backgroundColor(DesignTokens.surface)
      .borderRadius(18)
      .padding({ left: 16, right: 16 })

      Button('退出登录')
        .width('100%')
        .height(48)
        .backgroundColor('#F1E9E5')
        .fontColor('#8A5144')
        .borderRadius(14)
        .onClick(() => { this.onSignOut(); })
      Blank()
    }
    .padding({ left: 22, right: 22, top: 34, bottom: 18 })
    .width('100%')
    .height('100%')
  }

  @Builder
  private SettingRow(title: string, detail: string) {
    Row() {
      Column({ space: 4 }) {
        Text(title)
          .fontSize(14)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.ink)
        Text(detail)
          .fontSize(11)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)
      Text('›')
        .fontSize(21)
        .fontColor(DesignTokens.lake)
    }
    .padding({ top: 16, bottom: 16 })
    .width('100%')
  }
}
