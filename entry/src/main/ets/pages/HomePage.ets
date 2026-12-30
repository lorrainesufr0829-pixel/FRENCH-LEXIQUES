import { window } from '@kit.ArkUI';
import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService } from '../services/SupabaseDataService';
import { StudyProgress } from '../models/Vocabulary';
import { UiProgressRing, UiStatTile, UiStatusView } from '../components/UiKit';
import { ThemeManager } from '../themes/ThemeManager';


@Component
export struct HomePage {
  @State progress: StudyProgress = {
    learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20
  };
  @State loading: boolean = true;
  @State errorMessage: string = '';
  @State statusBarHeight: number = 0;
  @State gestureBarHeight: number = 0;
  private tabBarHeight: number = 62;
  onStartStudy: () => void = () => {};
  @Consume('themeRevision') themeRevision: number;


  async aboutToAppear(): Promise<void> {
    await this.updateSafeAreaInsets();
    await this.loadProgress();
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
    return 28 + this.tabBarHeight + this.gestureBarHeight;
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
      Stack() {
        Column()
          .width('100%')
          .height('100%')
          .linearGradient({
            angle: 180,
            colors: [
              [DesignTokens.heroGlassPearl, 0],
              [DesignTokens.heroGlassGoldFoil, 0.14],
              [DesignTokens.heroGlassBeigeGold, 0.36],
              [DesignTokens.heroGlassGoldBrown, 0.78],
              [DesignTokens.heroGlassGoldBrown, 1]
            ]
          })

        Column()
          .width(260)
          .height(210)
          .borderRadius(140)
          .backgroundColor(DesignTokens.heroPearl)
          .opacity(0.92)
          .blur(58)
          .position({ x: -72, y: -104 })

        Column()
          .width(210)
          .height(180)
          .borderRadius(120)
          .backgroundColor(DesignTokens.heroGoldFoil)
          .opacity(0.85)
          .blur(54)
          .position({ x: 182, y: -84 })

        Column()
          .width(230)
          .height(220)
          .borderRadius(130)
          .backgroundColor(DesignTokens.heroMistPink)
          .opacity(0.62)
          .blur(64)
          .position({ x: -78, y: 72 })

        Column()
          .width(260)
          .height(220)
          .borderRadius(130)
          .backgroundColor(DesignTokens.heroBeigeGold)
          .opacity(0.66)
          .blur(68)
          .position({ x: 152, y: 84 })

        Column()
          .width(360)
          .height(170)
          .borderRadius(110)
          .backgroundColor(DesignTokens.heroBeigeGold)
          .opacity(0.32)
          .blur(76)
          .position({ x: -12, y: 150 })
      }
      .width('100%')
      .height('100%')

      Column({ space: 14 }) {
        Row() {
          Column({ space: 4 }) {
            Row({ space: 6 }) {
              SymbolGlyph($r('sys.symbol.sun_max_fill'))
                .fontSize(15)
                .fontColor([DesignTokens.heroGoldBrown])
              Text('今日学习')
                .fontSize(12)
                .fontColor(DesignTokens.heroGoldBrownMuted)
                .letterSpacing(1)
            }
            Row({ space: 4 }) {
              Text(this.progress.learnedToday.toString())
                .fontSize(38)
                .fontWeight(FontWeight.Bold)
                .fontColor(DesignTokens.heroGoldBrown)
              Text('/ ' + this.progress.dailyGoal.toString() + ' 个新词')
                .fontSize(13)
                .fontColor(DesignTokens.heroGoldBrownMuted)
                .margin({ bottom: 8 })
            }
            .alignItems(VerticalAlign.Bottom)
          }
          .alignItems(HorizontalAlign.Start)
          .layoutWeight(1)

          UiProgressRing({
            percent: this.dailyPercent(),
            ringSize: 78,
            ringColor: ThemeManager.getCurrentTheme().colors.heroAccent,
            ringTrack: ThemeManager.getCurrentTheme().colors.heroTrack,
            labelColor: ThemeManager.getCurrentTheme().colors.heroText
          })
        }
        .width('100%')
        .alignItems(VerticalAlign.Center)

        Progress({ value: this.dailyPercent(), total: 100 })
          .width('100%')
          .height(8)
          .color(DesignTokens.heroGoldFoil)
          .backgroundColor(DesignTokens.heroTrack)
          .borderRadius(4)
          .style({ strokeWidth: 8 })

        Row({ space: 8 }) {
          Row({ space: 4 }) {
            SymbolGlyph($r('sys.symbol.flame_fill'))
              .fontSize(13)
              .fontColor([DesignTokens.heroGoldFoil])
            Text('连续 ' + this.progress.streak.toString() + ' 天')
              .fontSize(11)
              .fontColor(DesignTokens.heroOnDark)
          }
          .padding({ left: 10, right: 10, top: 6, bottom: 6 })
          .backgroundColor(DesignTokens.heroChipBg)
          .borderRadius(DesignTokens.radiusPill)

          Row({ space: 4 }) {
            SymbolGlyph($r('sys.symbol.repeat'))
              .fontSize(13)
              .fontColor([DesignTokens.heroOnDarkMuted])
            Text('今日复习 ' + this.progress.reviewedToday.toString() + ' 词')
              .fontSize(11)
              .fontColor(DesignTokens.heroOnDark)
          }
          .padding({ left: 10, right: 10, top: 6, bottom: 6 })
          .backgroundColor(DesignTokens.heroChipBg)
          .borderRadius(DesignTokens.radiusPill)
        }
        .width('100%')

        Text(this.goalMessage())
          .fontSize(12)
          .fontColor(DesignTokens.heroOnDark)
          .width('100%')
      }
      .padding(20)
      .width('100%')
    }
    .width('100%')
    .borderRadius(DesignTokens.radiusLg)
    .clip(true)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .shadow({ radius: 18, color: DesignTokens.shadow, offsetX: 0, offsetY: 8 })
  }

  build() {
    Scroll() {
      Column({ space: 20 }) {
        Row() {
          Column({ space: 6 }) {
            Text('BONJOUR !')
              .fontSize(11)
              .fontWeight(FontWeight.Bold)
              .fontColor(DesignTokens.lake)
              .letterSpacing(2)
            Text('今天，继续积累你的法语。')
              .fontSize(24)
              .fontWeight(FontWeight.Bold)
              .fontColor(DesignTokens.forestDeep)
              .textShadow({ radius: 12, color: '#D9FFFFFF', offsetX: 0, offsetY: 2 })
            Text(this.todayLabel())
              .fontSize(12)
              .fontColor(DesignTokens.muted)
          }
          .alignItems(HorizontalAlign.Start)
          .layoutWeight(1)

            Stack({ alignContent: Alignment.Center }) {
            Column()
              .width(52)
              .height(52)
              .backgroundColor(DesignTokens.glassFillSoft)
              .backgroundBlurStyle(DesignTokens.glassBlur)
              .border({ width: 1, color: DesignTokens.glassBorder })
              .borderRadius(26)
            Image($r('app.media.mascot_default'))
              .width(40)
              .height(40)
              .objectFit(ImageFit.Contain)
          }
        }
        .width('100%')
        .alignItems(VerticalAlign.Top)

        if (this.loading) {
          UiStatusView({ loading: true, loadingText: '正在同步今日学习进度…' })
        } else if (this.errorMessage) {
          UiStatusView({
            errorMessage: this.errorMessage,
            onRetry: () => { this.loadProgress(); }
          })
        } else {
          this.HeroCard()

          Row({ space: 10 }) {
            UiStatTile({
              title: '今日复习',
              value: this.progress.reviewedToday.toString(),
              suffix: '词'
            })
            UiStatTile({
              title: '掌握词汇',
              value: this.progress.masteredWords.toString(),
              suffix: '词'
            })
          }
          .width('100%')

          Column({ space: 12 }) {
            Row() {
              Text('快速开始')
                .fontSize(16)
                .fontWeight(FontWeight.Bold)
                .fontColor(DesignTokens.ink)
              Blank()
              Text('每日推荐')
                .fontSize(11)
                .fontColor(DesignTokens.lake)
            }
            .width('100%')

            Column({ space: 14 }) {
              Row({ space: 12 }) {
                Stack({ alignContent: Alignment.Center }) {
                  Column()
                    .width(54)
                    .height(54)
                    .backgroundColor(DesignTokens.glassFillSoft)
                    .backgroundBlurStyle(DesignTokens.glassBlur)
                    .border({ width: 1, color: DesignTokens.glassBorder })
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
                    .fontColor(DesignTokens.forestDeep)
                  Text('新词、到期复习与薄弱词汇，一次练完')
                    .fontSize(12)
                    .fontColor(DesignTokens.muted)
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
                    .fontColor([DesignTokens.onPrimary])
                  Text('开始训练')
                    .fontSize(15)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(DesignTokens.onPrimary)
                }
                .justifyContent(FlexAlign.Center)
              }
              .width('100%')
              .height(48)
              .backgroundColor(DesignTokens.glassAccent)
              .backgroundBlurStyle(DesignTokens.glassBlur)
              .border({ width: 1, color: DesignTokens.glassBorder })
              .borderRadius(DesignTokens.radiusPill)
              .stateEffect(true)
              .onClick(() => { this.onStartStudy(); })
            }
            .padding(16)
            .width('100%')
            .backgroundColor(DesignTokens.glassFill)
            .backgroundBlurStyle(DesignTokens.glassBlur)
            .border({ width: 1, color: DesignTokens.glassBorder })
            .borderRadius(DesignTokens.radiusLg)
            .shadow({ radius: 12, color: DesignTokens.shadow, offsetX: 0, offsetY: 4 })
          }
          .width('100%')
        }

        Text('Rexique · apprendre chaque jour')
          .fontSize(11)
          .fontColor(DesignTokens.muted)
          .width('100%')
          .textAlign(TextAlign.Center)
      }
      .padding({
        left: 20,
        right: 20,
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
