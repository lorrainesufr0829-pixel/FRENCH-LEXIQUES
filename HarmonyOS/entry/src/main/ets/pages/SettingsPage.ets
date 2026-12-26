import { DesignTokens } from '../constants/DesignTokens';

@Component
export struct SettingsPage {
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
        this.SettingRow('账户与安全', '登录状态和账户信息')
        this.SettingRow('界面语言', '简体中文 · 默认')
        this.SettingRow('外观主题', '森林绿与暖白')
        this.SettingRow('关于 Rexique', '版本 1.0.0')
      }
      .backgroundColor(DesignTokens.surface)
      .borderRadius(18)
      .padding({ left: 16, right: 16 })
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
