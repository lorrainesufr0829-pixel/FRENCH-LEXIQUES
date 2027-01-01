import { window } from '@kit.ArkUI';
import { SupabaseDataService } from '../services/SupabaseDataService';
import { StudyProgress } from '../models/Vocabulary';
import { UiProgressRing, UiStatusView } from '../components/UiKit';
import { GlassPanel } from '../view/GlassPanel';
import { RexiqueThemePreset } from '../themes/ThemeConfig';
import { getThemePreset } from '../themes/ThemeManager';

@Component
export struct HomePage {
  @State progress: StudyProgress = {
    learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20
  };
  @State loading: boolean = true;
  @State errorMessage: string = '';
  @State statusBarHeight: number = 0;
  @State gestureBarHeight: number = 0;
  onStartStudy: () => void = () => {};
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';
  @Consume('themeRevision') themeRevision: number;


  async aboutToAppear(): Promise<void> {
    await this.updateSafeAreaInsets();
    await this.loadProgress();
  }

  private currentTheme(): RexiqueThemePreset {
    return getThemePreset(this.currentThemeKey);
  }

  private headerTitleColor(): Resource {
    if (this.currentThemeKey === 'theme2') return $r('app.color.header_title_2');
    if (this.currentThemeKey === 'theme3') return $r('app.color.header_title_3');
    if (this.currentThemeKey === 'theme4') return $r('app.color.header_title_4');
    if (this.currentThemeKey === 'theme5') return $r('app.color.header_title_5');
    return $r('app.color.header_title_1');
  }

  private headerLabelColor(): Resource {
    if (this.currentThemeKey === 'theme2') return $r('app.color.header_label_2');
    if (this.currentThemeKey === 'theme3') return $r('app.color.header_label_3');
    if (this.currentThemeKey === 'theme4') return $r('app.color.header_label_4');
    if (this.currentThemeKey === 'theme5') return $r('app.color.header_label_5');
    return $r('app.color.header_label_1');
  }

  private headerMetaColor(): Resource {
    if (this.currentThemeKey === 'theme2') return $r('app.color.header_meta_2');
    if (this.currentThemeKey === 'theme3') return $r('app.color.header_meta_3');
    if (this.currentThemeKey === 'theme4') return $r('app.color.header_meta_4');
    if (this.currentThemeKey === 'theme5') return $r('app.color.header_meta_5');
    return $r('app.color.header_meta_1');
  }

  private headerShadowColor(): Resource {
    if (this.currentThemeKey === 'theme2') return $r('app.color.header_shadow_2');
    if (this.currentThemeKey === 'theme3') return $r('app.color.header_shadow_3');
    if (this.currentThemeKey === 'theme4') return $r('app.color.header_shadow_4');
    if (this.currentThemeKey === 'theme5') return $r('app.color.header_shadow_5');
    return $r('app.color.header_shadow_1');
  }

  private async updateSafeAreaInsets(): Promise<void> {
    try {
      const mainWindow: window.Window = await window.getLastWindow(getContext(this));
      const systemAvoid: window.AvoidArea = mainWindow.getWindowAvoidArea(window.AvoidAreaType.TYPE_SYSTEM);
      const gestureAvoid: window.AvoidArea =
        mainWindow.getWindowAvoidArea(window.AvoidAreaType.TYPE_NAVIGATION_INDICATOR);
      this.statusBarHeight = px2vp(systemAvoid.topRect.height);
      this.gestureBarHeight = px2vp(gestureAvoid.bottomRect.height);
    } catch (error) {
      console.error('Rexique safe area read failed: ' + String(error));
    }
  }

  private scrollTopPadding(): number {
    return 28 + this.statusBarHeight;
  }

  private scrollBottomPadding(): number {
    return 24;
  }

  private async loadProgress(): Promise<void> {
    this.loading = true;
    this.errorMessage = '';
    try {
      this.progress = await SupabaseDataService.getProgress();
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : '学习进度暂时无法同步。';
    } finally {
      this.loading = false;
    }
  }

  private todayLabel(): string {
    const now = new Date();
    const weekdays: string[] = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    return (now.getMonth() + 1).toString() + '月' + now.getDate().toString() + '日 · ' +
      weekdays[now.getDay()];
  }

  private dailyPercent(): number {
    if (this.progress.dailyGoal <= 0) return 0;
    return Math.min(100, this.progress.learnedToday / this.progress.dailyGoal * 100);
  }

  private goalMessage(): string {
    if (this.progress.learnedToday >= this.progress.dailyGoal && this.progress.dailyGoal > 0) {
      return '今日目标已达成，继续保持这份节奏。';
    }
    const remain = this.progress.dailyGoal - this.progress.learnedToday;
    return '再掌握 ' + remain.toString() + ' 个新词，就完成今天的目标。';
  }

  @Builder
  private HeroCard() {
    Stack({ alignContent: Alignment.TopStart }) {
      Column({ space: 14 }) {
        Row() {
          Column({ space: 4 }) {
            Row({ space: 6 }) {
              SymbolGlyph($r('sys.symbol.sun_max_fill'))
                .fontSize(15)
                .fontColor([$r('app.color.text_primary')])
              Text('今日学习')
                .fontSize(12)
                .fontColor($r('app.color.text_secondary'))
                .letterSpacing(1)
            }
            Row({ space: 4 }) {
              Text(this.progress.learnedToday.toString())
                .fontSize(38)
                .fontWeight(FontWeight.Bold)
                .fontColor($r('app.color.text_primary'))
              Text('/ ' + this.progress.dailyGoal.toString() + ' 个新词')
                .fontSize(13)
                .fontColor($r('app.color.text_secondary'))
                .margin({ bottom: 8 })
            }
            .alignItems(VerticalAlign.Bottom)
          }
          .alignItems(HorizontalAlign.Start)
          .layoutWeight(1)

          UiProgressRing({
            percent: this.dailyPercent(),
            ringSize: 78,
            ringColor: this.currentTheme().brand,
            ringTrack: $r('app.color.glass_border'),
            labelColor: $r('app.color.text_primary')
          })
        }
        .width('100%')
        .alignItems(VerticalAlign.Center)

        Progress({ value: this.dailyPercent(), total: 100 })
          .width('100%')
          .height(8)
          .color(this.currentTheme().brand)
          .backgroundColor($r('app.color.glass_border'))
          .borderRadius(4)
          .style({ strokeWidth: 8 })

        Row({ space: 16 }) {
          Row({ space: 6 }) {
            Column()
              .width(8)
              .height(1)
              .backgroundColor(this.currentTheme().brand)
            Text('连续 ' + this.progress.streak.toString() + ' 天')
              .fontSize(11)
              .fontColor($r('app.color.text_primary'))
          }
          .alignItems(VerticalAlign.Center)

          Row({ space: 6 }) {
            Column()
              .width(8)
              .height(1)
              .backgroundColor(this.currentTheme().brand)
            Text('今日复习 ' + this.progress.reviewedToday.toString() + ' 词')
              .fontSize(11)
              .fontColor($r('app.color.text_primary'))
          }
          .alignItems(VerticalAlign.Center)
        }
        .width('100%')
        .alignItems(VerticalAlign.Center)

        Text(this.goalMessage())
          .fontSize(12)
          .fontColor($r('app.color.text_secondary'))
          .width('100%')
      }
      .width('100%')
    }
    .width('100%')
  }

  @Builder
  private StatBlock(title: string, value: string) {
    Column({ space: 6 }) {
      Row({ space: 6 }) {
        Column()
          .width(4)
          .height(12)
          .backgroundColor(this.currentTheme().brand)
          .borderRadius(2)
        Text(title)
          .fontSize(12)
          .fontColor($r('app.color.text_secondary'))
      }
      .alignItems(VerticalAlign.Center)
      Row({ space: 4 }) {
        Text(value)
          .fontSize(26)
          .fontWeight(FontWeight.Bold)
          .fontColor($r('app.color.text_primary'))
        Text('词')
          .fontSize(11)
          .fontColor($r('app.color.text_secondary'))
          .margin({ bottom: 4 })
      }
      .alignItems(VerticalAlign.Bottom)
    }
    .alignItems(HorizontalAlign.Start)
    .layoutWeight(1)
  }

  @Builder
  private QuickStart() {
    Column({ space: 12 }) {
      Row() {
        Text('快速开始')
          .fontSize(16)
          .fontWeight(FontWeight.Bold)
          .fontColor($r('app.color.text_primary'))
        Blank()
        Text('每日推荐')
          .fontSize(11)
          .fontColor($r('app.color.text_secondary'))
      }
      .width('100%')

      Column({ space: 14 }) {
        Row({ space: 12 }) {
          Stack({ alignContent: Alignment.Center }) {
            Column()
              .width(54)
              .height(54)
              .backgroundColor($r('app.color.glass_fill'))
              .backgroundBlurStyle(BlurStyle.Thin)
              .border({ width: 1, color: $r('app.color.glass_border') })
              .borderRadius(18)
            Image($r('app.media.mascot_default'))
              .width(40)
              .height(40)
              .objectFit(ImageFit.Contain)
          }
          Column({ space: 4 }) {
            Text('进入今日训练')
              .fontSize(17)
              .fontWeight(FontWeight.Bold)
              .fontColor($r('app.color.text_primary'))
            Text('新词、到期复习与薄弱词汇，一次练完')
              .fontSize(12)
              .fontColor($r('app.color.text_secondary'))
              .lineHeight(18)
          }
          .alignItems(HorizontalAlign.Start)
          .layoutWeight(1)
        }
        .width('100%')

        Button() {
          Row({ space: 6 }) {
            SymbolGlyph($r('sys.symbol.play_fill'))
              .fontSize(15)
              .fontColor([$r('app.color.text_primary')])
            Text('开始训练')
              .fontSize(15)
              .fontWeight(FontWeight.Bold)
              .fontColor($r('app.color.text_primary'))
          }
          .justifyContent(FlexAlign.Center)
        }
        .width('100%')
        .height(48)
        .backgroundColor($r('app.color.glass_fill'))
        .border({ width: 1, color: this.currentTheme().brand })
        .borderRadius(999)
        .stateEffect(true)
        .onClick(() => { this.onStartStudy(); })
      }
      .width('100%')
    }
    .width('100%')
  }

  build() {
    Scroll() {
      Column({ space: 20 }) {
        Row() {
          Column({ space: 6 }) {
            Text('BONJOUR !')
              .fontSize(11)
              .fontWeight(FontWeight.Bold)
              .fontColor(this.headerLabelColor())
              .letterSpacing(2)
              .textShadow({ radius: 8, color: this.headerShadowColor(), offsetX: 0, offsetY: 1 })
            Text('苟日新，日日新')
              .fontSize(24)
              .fontWeight(FontWeight.Bold)
              .fontColor(this.headerTitleColor())
              .textShadow({ radius: 12, color: this.headerShadowColor(), offsetX: 0, offsetY: 2 })
            Text(this.todayLabel())
              .fontSize(12)
              .fontColor(this.headerMetaColor())
              .textShadow({ radius: 8, color: this.headerShadowColor(), offsetX: 0, offsetY: 1 })
          }
          .alignItems(HorizontalAlign.Start)
          .layoutWeight(1)

          Stack({ alignContent: Alignment.Center }) {
            Column()
              .width(52)
              .height(52)
              .backgroundColor($r('app.color.glass_fill'))
              .backgroundBlurStyle(BlurStyle.Thin)
              .border({ width: 1, color: $r('app.color.glass_border') })
              .borderRadius(26)
            Image($r('app.media.mascot_default'))
              .width(40)
              .height(40)
              .objectFit(ImageFit.Contain)
          }
        }
        .width('100%')
        .padding({ left: 20, right: 20 })
        .alignItems(VerticalAlign.Top)

        if (this.loading) {
          Column() {
            UiStatusView({ loading: true, loadingText: '正在同步今日学习进度…' })
          }
          .width('100%')
          .padding({ left: 20, right: 20 })
        } else if (this.errorMessage) {
          Column() {
            UiStatusView({
              errorMessage: this.errorMessage,
              onRetry: () => { this.loadProgress(); }
            })
          }
          .width('100%')
          .padding({ left: 20, right: 20 })
        } else {
          Column() {
            GlassPanel({
              panelBackground: $r('app.color.glass_panel'),
              panelBorder: $r('app.color.glass_border'),
              panelShadow: $r('app.color.glass_shadow')
            }) {
              Column({ space: 16 }) {
                this.HeroCard()

                Divider()
                  .strokeWidth(1)
                  .color($r('app.color.divider'))

                Row() {
                  this.StatBlock('今日复习', this.progress.reviewedToday.toString())
                  Divider()
                    .vertical(true)
                    .strokeWidth(1)
                    .color($r('app.color.divider'))
                    .height(36)
                  this.StatBlock('掌握词汇', this.progress.masteredWords.toString())
                }
                .width('100%')
                .alignItems(VerticalAlign.Center)

                Divider()
                  .strokeWidth(1)
                  .color($r('app.color.divider'))

                this.QuickStart()
              }
              .width('100%')
            }
          }
          .width('100%')
          .padding({ left: 16, right: 16 })
        }

        Text('Rexique · apprendre chaque jour')
          .fontSize(11)
          .fontColor(this.headerMetaColor())
          .textShadow({ radius: 8, color: this.headerShadowColor(), offsetX: 0, offsetY: 1 })
          .width('100%')
          .padding({ left: 20, right: 20 })
          .textAlign(TextAlign.Center)
      }
      .padding({
        top: this.scrollTopPadding(),
        bottom: this.scrollBottomPadding()
      })
      .width('100%')
    }
    .scrollBar(BarState.Off)
    .expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM])
    .width('100%')
    .height('100%')
  }
}
