import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService } from '../services/SupabaseDataService';
import { StudyProgress } from '../models/Vocabulary';
import { UiProgressRing, UiStatTile, UiStatusView } from '../components/UiKit';

@Component
export struct HomePage {
  @State progress: StudyProgress = {
    learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20
  };
  @State loading: boolean = true;
  @State errorMessage: string = '';
  onStartStudy: () => void = () => {};

  async aboutToAppear(): Promise<void> {
    await this.loadProgress();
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
    Column({ space: 14 }) {
      Row() {
        Column({ space: 4 }) {
          Row({ space: 6 }) {
            SymbolGlyph($r('sys.symbol.sun_max_fill'))
              .fontSize(15)
              .fontColor([DesignTokens.gooseYellow])
            Text('今日学习')
              .fontSize(12)
              .fontColor(DesignTokens.onHeroMuted)
              .letterSpacing(1)
          }
          Row({ space: 4 }) {
            Text(this.progress.learnedToday.toString())
              .fontSize(38)
              .fontWeight(FontWeight.Bold)
              .fontColor(DesignTokens.onHero)
            Text('/ ' + this.progress.dailyGoal.toString() + ' 个新词')
              .fontSize(13)
              .fontColor(DesignTokens.onHeroMuted)
              .margin({ bottom: 8 })
          }
          .alignItems(VerticalAlign.Bottom)
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)

        UiProgressRing({ percent: this.dailyPercent(), ringSize: 78 })
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)

      Progress({ value: this.dailyPercent(), total: 100 })
        .width('100%')
        .height(8)
        .color(DesignTokens.gooseYellow)
        .backgroundColor(DesignTokens.onHeroMuted)
        .borderRadius(4)
        .style({ strokeWidth: 8 })

      Row({ space: 8 }) {
        Row({ space: 4 }) {
          SymbolGlyph($r('sys.symbol.flame_fill'))
            .fontSize(13)
            .fontColor([DesignTokens.gooseYellow])
          Text('连续 ' + this.progress.streak.toString() + ' 天')
            .fontSize(11)
            .fontColor(DesignTokens.onHero)
        }
        .padding({ left: 10, right: 10, top: 6, bottom: 6 })
        .backgroundColor('#26FFFFFF')
        .borderRadius(DesignTokens.radiusPill)

        Row({ space: 4 }) {
          SymbolGlyph($r('sys.symbol.repeat'))
            .fontSize(13)
            .fontColor([DesignTokens.onHeroMuted])
          Text('今日复习 ' + this.progress.reviewedToday.toString() + ' 词')
            .fontSize(11)
            .fontColor(DesignTokens.onHero)
        }
        .padding({ left: 10, right: 10, top: 6, bottom: 6 })
        .backgroundColor('#26FFFFFF')
        .borderRadius(DesignTokens.radiusPill)
      }
      .width('100%')

      Text(this.goalMessage())
        .fontSize(12)
        .fontColor(DesignTokens.onHeroMuted)
        .width('100%')
    }
    .padding(20)
    .width('100%')
    .borderRadius(DesignTokens.radiusLg)
    .linearGradient({
      angle: 155,
      colors: [[DesignTokens.heroStart, 0], [DesignTokens.heroEnd, 1]]
    })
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
              .backgroundColor(DesignTokens.primaryContainer)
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
                    .backgroundColor(DesignTokens.primaryContainer)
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
              .backgroundColor(DesignTokens.forest)
              .borderRadius(DesignTokens.radiusPill)
              .stateEffect(true)
              .onClick(() => { this.onStartStudy(); })
            }
            .padding(16)
            .width('100%')
            .backgroundColor(DesignTokens.surface)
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
      .padding({ left: 20, right: 20, top: 28, bottom: 28 })
      .width('100%')
    }
    .scrollBar(BarState.Off)
    .width('100%')
    .height('100%')
  }
}
