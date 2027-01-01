import { DesignTokens } from '../constants/DesignTokens';
import { UiNotice, UiPageHeader, UiSectionLabel } from '../components/UiKit';
import {
  getHeaderMetaColor, getHeaderShadowColor, getThemePreset, setTheme
} from '../themes/ThemeManager';
import { REXIQUE_THEMES, RexiqueThemePreset } from '../themes/ThemeConfig';
import { PreferencesService } from '../services/PreferenceService';
import { SupabaseDataService } from '../services/SupabaseDataService';

@Component
export struct SettingsPage {
  email: string = '';
  onSignOut: () => void = () => {};
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';
  @Consume('themeRevision') themeRevision: number;
  @State pressedThemeKey: string = '';
  @State showThemePicker: boolean = false;
  @State groupSize: number = 20;
  @State dailyGoal: number = 20;
  @State savingPref: boolean = false;
  @State prefMessage: string = '';
  @State prefError: string = '';

  private groupSizeOptions: number[] = [5, 10, 15, 20, 30];
  private dailyGoalOptions: number[] = [10, 20, 30, 50, 80, 100];

  private currentThemeName(): string {
    return getThemePreset(this.currentThemeKey).name;
  }

  async aboutToAppear(): Promise<void> {
    await this.loadStudyPreferences();
  }

  private async loadStudyPreferences(): Promise<void> {
    try {
      this.groupSize = await PreferencesService.getGroupSize();
      this.dailyGoal = await PreferencesService.getDailyGoal();
    } catch (error) {
      this.prefError = error instanceof Error ? error.message : '读取学习偏好失败。';
    }
    try {
      const progress = await SupabaseDataService.getProgress();
      if (progress.dailyGoal > 0) {
        this.dailyGoal = progress.dailyGoal;
        await PreferencesService.setDailyGoal(progress.dailyGoal);
      }
    } catch (error) {
      console.error('Rexique daily goal sync failed: ' + String(error));
    }
  }

  private async selectTheme(key: string): Promise<void> {
    setTheme(key);
    try {
      await PreferencesService.setThemeMode(key);
    } catch (error) {
      console.error('Rexique theme preference save failed: ' + String(error));
    }
  }

  private async selectGroupSize(size: number): Promise<void> {
    if (this.savingPref || this.groupSize === size) return;
    this.savingPref = true;
    this.prefMessage = '';
    this.prefError = '';
    try {
      await PreferencesService.setGroupSize(size);
      this.groupSize = size;
      this.prefMessage = '单组学习词数已更新为 ' + size.toString() + ' 词。';
    } catch (error) {
      this.prefError = error instanceof Error ? error.message : '保存单组学习词数失败。';
    } finally {
      this.savingPref = false;
    }
  }

  private async selectDailyGoal(goal: number): Promise<void> {
    if (this.savingPref || this.dailyGoal === goal) return;
    this.savingPref = true;
    this.prefMessage = '';
    this.prefError = '';
    try {
      await SupabaseDataService.updateDailyGoal(goal);
      await PreferencesService.setDailyGoal(goal);
      this.dailyGoal = goal;
      this.prefMessage = '每日学习目标已更新为 ' + goal.toString() + ' 个新词。';
    } catch (error) {
      this.prefError = error instanceof Error ? error.message : '保存每日学习目标失败。';
    } finally {
      this.savingPref = false;
    }
  }

  private onThemeTouch(key: string, event: TouchEvent): void {
    if (event.type === TouchType.Down) {
      this.pressedThemeKey = key;
    } else if (event.type === TouchType.Up || event.type === TouchType.Cancel) {
      this.pressedThemeKey = '';
    }
  }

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

  @Builder
  private ThemeOption(theme: RexiqueThemePreset) {
    Row({ space: 12 }) {
      Image(theme.backgroundImage)
        .width(58)
        .height(40)
        .objectFit(ImageFit.Cover)
        .borderRadius(10)
        .clip(true)
        .border({ width: 1, color: $r('app.color.glass_border') })
      Column({ space: 2 }) {
        Text(theme.name)
          .fontSize(14)
          .fontWeight(this.currentThemeKey === theme.key ? FontWeight.Bold : FontWeight.Medium)
          .fontColor(DesignTokens.ink)
        Text(theme.key)
          .fontSize(11)
          .fontColor(DesignTokens.inkSecondary)
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)
      if (this.currentThemeKey === theme.key) {
        SymbolGlyph($r('sys.symbol.checkmark_circle_fill'))
          .fontSize(20)
          .fontColor([theme.brand])
      }
    }
    .width('100%')
    .padding({ left: 10, right: 12, top: 8, bottom: 8 })
    .borderRadius(14)
    .backgroundColor(this.currentThemeKey === theme.key ? DesignTokens.glassFillSoft : Color.Transparent)
    .border({
      width: this.currentThemeKey === theme.key ? 2 : 1,
      color: this.currentThemeKey === theme.key ? $r('app.color.glass_border') : DesignTokens.glassBorderSoft
    })
    .opacity(this.pressedThemeKey === theme.key ? 0.72 : 1)
    .scale({
      x: this.pressedThemeKey === theme.key ? 0.98 : 1,
      y: this.pressedThemeKey === theme.key ? 0.98 : 1
    })
    .onTouch((event: TouchEvent) => { this.onThemeTouch(theme.key, event); })
    .onClick(() => { this.selectTheme(theme.key); })
  }

  @Builder
  private ThemePreferenceRow() {
    Row({ space: 12 }) {
      Stack({ alignContent: Alignment.Center }) {
        Column()
          .width(34)
          .height(34)
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(12)
        SymbolGlyph($r('sys.symbol.sun_max_fill'))
          .fontSize(17)
          .fontColor([DesignTokens.forest])
      }
      Column({ space: 2 }) {
        Text('外观主题')
          .fontSize(14)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.ink)
        Text(this.currentThemeName())
          .fontSize(11)
          .fontColor(DesignTokens.inkSecondary)
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)
      Text(this.showThemePicker ? '收起' : '更换')
        .fontSize(12)
        .fontWeight(FontWeight.Medium)
        .fontColor(DesignTokens.textBrand)
    }
    .padding({ top: 12, bottom: 12 })
    .width('100%')
    .onClick(() => { this.showThemePicker = !this.showThemePicker; })
  }

  @Builder
  private StudyOptionChip(label: string, selected: boolean, kind: string, value: number) {
    Text(label)
      .fontSize(13)
      .fontWeight(selected ? FontWeight.Bold : FontWeight.Medium)
      .fontColor(selected ? DesignTokens.onPrimary : DesignTokens.inkSecondary)
      .padding({ left: 14, right: 14, top: 8, bottom: 8 })
      .backgroundColor(selected ? DesignTokens.glassAccent : DesignTokens.glassFillSoft)
      .backgroundBlurStyle(DesignTokens.glassBlur)
      .border({ width: 1, color: selected ? DesignTokens.glassBorder : DesignTokens.glassBorderSoft })
      .borderRadius(DesignTokens.radiusPill)
      .opacity(this.savingPref ? 0.6 : 1)
      .onClick(() => {
        if (kind === 'group') {
          this.selectGroupSize(value);
        } else {
          this.selectDailyGoal(value);
        }
      })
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
          this.ThemePreferenceRow()
          if (this.showThemePicker) {
            Divider().color(DesignTokens.outlineSoft)
            Column({ space: 8 }) {
              ForEach(REXIQUE_THEMES, (theme: RexiqueThemePreset) => {
                this.ThemeOption(theme);
              }, (theme: RexiqueThemePreset) => theme.key)
            }
            .padding({ top: 8, bottom: 8 })
            .width('100%')
          }
        }
        .padding({ left: 14, right: 14, top: 4, bottom: 4 })
        .width('100%')
        .backgroundColor(DesignTokens.glassFill)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusLg)
        .shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 3 })

        UiSectionLabel({ label: '学习偏好' })
        Column({ space: 14 }) {
          this.SettingRow(
            $r('sys.symbol.lightbulb'),
            '单组学习词数',
            '每次训练加载 ' + this.groupSize.toString() + ' 个词汇'
          )
          Flex({ wrap: FlexWrap.Wrap }) {
            ForEach(this.groupSizeOptions, (size: number) => {
              Column() {
                this.StudyOptionChip(size.toString() + ' 词', this.groupSize === size, 'group', size)
              }
              .margin({ right: 8, bottom: 8 })
            }, (size: number) => size.toString())
          }
          .width('100%')

          Divider().color(DesignTokens.outlineSoft)

          this.SettingRow(
            $r('sys.symbol.sun_max_fill'),
            '每日学习目标词数',
            '每天掌握 ' + this.dailyGoal.toString() + ' 个新词'
          )
          Flex({ wrap: FlexWrap.Wrap }) {
            ForEach(this.dailyGoalOptions, (goal: number) => {
              Column() {
                this.StudyOptionChip(goal.toString() + ' 词', this.dailyGoal === goal, 'goal', goal)
              }
              .margin({ right: 8, bottom: 8 })
            }, (goal: number) => goal.toString())
          }
          .width('100%')
        }
        .padding({ left: 14, right: 14, top: 4, bottom: 10 })
        .width('100%')
        .backgroundColor(DesignTokens.glassFill)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusLg)
        .shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 3 })

        UiNotice({ message: this.prefMessage, tone: 'success' })
        UiNotice({ message: this.prefError, tone: 'error' })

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
          .fontColor(getHeaderMetaColor(this.currentThemeKey))
          .textShadow({
            radius: 8,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 1
          })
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


