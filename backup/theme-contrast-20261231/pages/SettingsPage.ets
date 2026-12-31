import { DesignTokens } from '../constants/DesignTokens';
import { UiPageHeader, UiSectionLabel } from '../components/UiKit';
import { ThemeManager } from '../themes/ThemeManager';

@Component
export struct SettingsPage {
  email: string = '';
  onSignOut: () => void = () => {};
  @State currentThemeName: string = ThemeManager.getCurrentTheme().name;
  @Consume('themeRevision') themeRevision: number;

  private avatarInitial(): string {
    if (!this.email) return 'R';
    return this.email.substring(0, 1).toUpperCase();
  }

  private confirmSignOut(): void {
    this.getUIContext().showAlertDialog({
      title: '退出登录',
      message: '确定要退出当前账户吗？退出后需要重新登录才能继续学习。',
      primaryButton: {
        value: '取消',
        action: () => {}
      },
      secondaryButton: {
        value: '退出',
        fontColor: DesignTokens.error,
        action: () => { this.onSignOut(); }
      }
    });
  }

  @Builder
  private ProfileCard() {
    Row({ space: 14 }) {
      Stack({ alignContent: Alignment.Center }) {
        Column()
          .width(54)
          .height(54)
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(27)
        Text(this.avatarInitial())
          .fontSize(22)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.ink)
      }
      Column({ space: 4 }) {
        Text(this.email ? this.email : 'Rexique 学习者')
          .fontSize(15)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.ink)
          .maxLines(1)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
        Text('Rexique 学习者 · 已同步账户')
          .fontSize(12)
          .fontColor(DesignTokens.inkSecondary)
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)
    }
    .padding(20)
    .width('100%')
    .borderRadius(DesignTokens.radiusLg)
    .backgroundColor(DesignTokens.glassAccent)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .shadow({ radius: 16, color: DesignTokens.shadow, offsetX: 0, offsetY: 7 })
  }

  @Builder
  private SettingRow(icon: Resource, title: string, detail: string) {
    Row({ space: 12 }) {
      Stack({ alignContent: Alignment.Center }) {
        Column()
          .width(34)
          .height(34)
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(12)
        SymbolGlyph(icon)
          .fontSize(17)
          .fontColor([DesignTokens.forest])
      }
      Column({ space: 2 }) {
        Text(title)
          .fontSize(14)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.ink)
        Text(detail)
          .fontSize(11)
          .fontColor(DesignTokens.inkSecondary)
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)
    }
    .padding({ top: 12, bottom: 12 })
    .width('100%')
  }

  build() {
    Scroll() {
      Column({ space: 16 }) {
        UiPageHeader({
          title: '设置',
          subtitle: '管理账户与应用信息。'
        })

        this.ProfileCard()

        UiSectionLabel({ label: '偏好' })
        Column() {
          this.SettingRow($r('sys.symbol.globe_and_keyboard'), '界面语言', '简体中文 · 默认')
          Divider().color(DesignTokens.outlineSoft)
          this.SettingRow(
            $r('sys.symbol.sun_max_fill'),
            '外观主题',
            this.currentThemeName
          )
        }
        .padding({ left: 14, right: 14, top: 4, bottom: 4 })
        .width('100%')
        .backgroundColor(DesignTokens.glassFill)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusLg)
        .shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 3 })

        UiSectionLabel({ label: '关于' })
        Column() {
          this.SettingRow($r('sys.symbol.info_circle_fill'), '关于 Rexique', '版本 1.0.0')
          Divider().color(DesignTokens.outlineSoft)
          this.SettingRow($r('sys.symbol.leaf_fill'), '学习理念', 'apprendre chaque jour')
        }
        .padding({ left: 14, right: 14, top: 4, bottom: 4 })
        .width('100%')
        .backgroundColor(DesignTokens.glassFill)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusLg)
        .shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 3 })

        Button('退出登录')
          .width('100%')
          .height(50)
          .fontSize(15)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.error)
          .backgroundColor(DesignTokens.glassErrorBg)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(DesignTokens.radiusPill)
          .margin({ top: 6 })
          .onClick(() => { this.confirmSignOut(); })

        Text('Rexique · 法语词汇学习空间')
          .fontSize(11)
          .fontColor(DesignTokens.inkSecondary)
          .width('100%')
          .textAlign(TextAlign.Center)
      }
      .padding({ left: 20, right: 20, top: 28, bottom: 24 })
      .width('100%')
    }
    .scrollBar(BarState.Off)
    .width('100%')
    .height('100%')
  }
}


