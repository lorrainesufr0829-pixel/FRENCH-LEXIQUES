import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService, ReviewState } from '../services/SupabaseDataService';
import { StudyProgress, Vocabulary } from '../models/Vocabulary';
import { DateUtils } from '../utils/DateUtils';
import { UiPageHeader, UiProgressRing, UiStatTile, UiStatusView } from '../components/UiKit';
import { ThemeManager } from '../themes/ThemeManager';

interface RexiqueDayActivity {
  key: string;
  label: string;
  count: number;
}

@Component
export struct StatisticsPage {
  @State progress: StudyProgress = {
    learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20
  };
  @State totalWords: number = 0;
  @State days: RexiqueDayActivity[] = [];
  @State loading: boolean = true;
  @State errorMessage: string = '';
  @Consume('themeRevision') themeRevision: number;


  async aboutToAppear(): Promise<void> {
    await this.loadProgress();
  }

  private async loadProgress(): Promise<void> {
    this.loading = true;
    this.errorMessage = '';
    try {
      const results = await Promise.all([
        SupabaseDataService.getProgress(),
        SupabaseDataService.getReviewStates(),
        SupabaseDataService.getVocabulary()
      ]);
      this.progress = results[0];
      this.totalWords = results[2].length;
      this.days = this.buildWeekActivity(results[1]);
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : '学习统计加载失败。';
    } finally {
      this.loading = false;
    }
  }

  private buildWeekActivity(states: Record<string, ReviewState>): RexiqueDayActivity[] {
    const labels: string[] = ['日', '一', '二', '三', '四', '五', '六'];
    const counts: Record<string, number> = {};
    Object.keys(states).forEach((vocabularyId: string) => {
      const state = states[vocabularyId];
      if (state && state.last_reviewed_at) {
        const reviewedAt = new Date(state.last_reviewed_at);
        if (!Number.isNaN(reviewedAt.getTime())) {
          const key = DateUtils.localDateKey(reviewedAt);
          counts[key] = (counts[key] || 0) + 1;
        }
      }
    });
    const result: RexiqueDayActivity[] = [];
    for (let offset = 6; offset >= 0; offset--) {
      const day = new Date();
      day.setDate(day.getDate() - offset);
      const key = DateUtils.localDateKey(day);
      result.push({
        key: key,
        label: labels[day.getDay()],
        count: counts[key] || 0
      });
    }
    return result;
  }

  private dailyPercent(): number {
    if (this.progress.dailyGoal <= 0) return 0;
    return Math.min(100, this.progress.learnedToday / this.progress.dailyGoal * 100);
  }

  private maxDayCount(): number {
    let max = 0;
    this.days.forEach((day: RexiqueDayActivity) => {
      if (day.count > max) max = day.count;
    });
    return max;
  }

  private barHeight(count: number): number {
    const max = this.maxDayCount();
    if (count <= 0 || max <= 0) return 5;
    return Math.max(6, Math.round(count / max * 86));
  }

  private masteryPercent(): number {
    if (this.totalWords <= 0) return 0;
    return Math.min(100, Math.round(this.progress.masteredWords / this.totalWords * 100));
  }

  @Builder
  private StreakHero() {
    Column({ space: 10 }) {
      Row() {
        Column({ space: 4 }) {
          Text('连续学习')
            .fontSize(12)
            .fontColor(DesignTokens.onHeroMuted)
            .letterSpacing(1)
          Row({ space: 4 }) {
            Text(this.progress.streak.toString())
              .fontSize(40)
              .fontWeight(FontWeight.Bold)
              .fontColor(DesignTokens.onHero)
            Text('天')
              .fontSize(14)
              .fontColor(DesignTokens.onHeroMuted)
              .margin({ bottom: 10 })
          }
          .alignItems(VerticalAlign.Bottom)
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)

        Stack({ alignContent: Alignment.Center }) {
          Column()
            .width(62)
            .height(62)
            .backgroundColor(DesignTokens.glassFillSoft)
            .backgroundBlurStyle(DesignTokens.glassBlur)
            .border({ width: 1, color: DesignTokens.glassBorder })
            .borderRadius(31)
          SymbolGlyph($r('sys.symbol.flame_fill'))
            .fontSize(32)
            .fontColor([DesignTokens.gooseYellow])
        }
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)

      Text('坚持是最好的记忆法，每一次复习都在加固记忆。')
        .fontSize(12)
        .fontColor(DesignTokens.onHeroMuted)
        .width('100%')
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
  private GoalCard() {
    Row({ space: 16 }) {
      Column({ space: 8 }) {
        Text('每日目标')
          .fontSize(15)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        Text(this.progress.learnedToday.toString() + ' / ' + this.progress.dailyGoal.toString() + ' 个新词')
          .fontSize(12)
          .fontColor(DesignTokens.muted)
        Progress({ value: this.dailyPercent(), total: 100 })
          .width('100%')
          .height(7)
          .color(DesignTokens.forest)
          .backgroundColor(DesignTokens.glassTrack)
          .borderRadius(4)
          .style({ strokeWidth: 7 })
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)

      UiProgressRing({
        percent: this.dailyPercent(),
        ringSize: 66,
        ringColor: ThemeManager.getCurrentTheme().colors.progress,
        ringTrack: ThemeManager.getCurrentTheme().colors.progressTrack,
        labelColor: ThemeManager.getCurrentTheme().colors.textPrimary
      })
    }
    .padding(18)
    .width('100%')
    .backgroundColor(DesignTokens.glassFillSoft)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusLg)
    .alignItems(VerticalAlign.Center)
  }

  @Builder
  private WeekChart() {
    Column({ space: 12 }) {
      Row() {
        Text('近 7 天复习')
          .fontSize(15)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.ink)
        Blank()
        Text('共 ' + this.totalWeekReviews().toString() + ' 次')
          .fontSize(11)
          .fontColor(DesignTokens.muted)
      }
      .width('100%')

      Row() {
        ForEach(this.days, (day: RexiqueDayActivity) => {
          Column({ space: 5 }) {
            Text(day.count > 0 ? day.count.toString() : '')
              .fontSize(10)
              .fontColor(DesignTokens.forest)
              .height(14)
            Column()
              .width(18)
              .height(this.barHeight(day.count))
              .backgroundColor(day.count > 0 ? DesignTokens.forest : DesignTokens.glassTrack)
              .borderRadius(6)
            Text(day.label)
              .fontSize(10)
              .fontColor(DesignTokens.muted)
          }
          .height(116)
          .justifyContent(FlexAlign.End)
          .alignItems(HorizontalAlign.Center)
        }, (day: RexiqueDayActivity) => day.key)
      }
      .width('100%')
      .height(116)
      .justifyContent(FlexAlign.SpaceAround)
      .alignItems(VerticalAlign.Bottom)

      Text('基于个人词库最近 7 天的复习记录统计')
        .fontSize(11)
        .fontColor(DesignTokens.muted)
        .width('100%')
    }
    .padding(18)
    .width('100%')
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusLg)
    .shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 3 })
  }

  private totalWeekReviews(): number {
    let total = 0;
    this.days.forEach((day: RexiqueDayActivity) => {
      total += day.count;
    });
    return total;
  }

  build() {
    Scroll() {
      Column({ space: 16 }) {
        UiPageHeader({
          title: '学习统计',
          subtitle: '来自当前账户的真实学习记录。'
        })

        if (this.loading) {
          UiStatusView({ loading: true, loadingText: '正在整理学习记录…' })
        } else if (this.errorMessage) {
          UiStatusView({
            errorMessage: this.errorMessage,
            onRetry: () => { this.loadProgress(); }
          })
        } else {
          this.StreakHero()

          Row({ space: 10 }) {
            UiStatTile({ title: '今日新学', value: this.progress.learnedToday.toString(), suffix: '词' })
            UiStatTile({ title: '今日复习', value: this.progress.reviewedToday.toString(), suffix: '词' })
          }
          .width('100%')

          Row({ space: 10 }) {
            UiStatTile({ title: '掌握词汇', value: this.progress.masteredWords.toString(), suffix: '词' })
            UiStatTile({ title: '词汇总量', value: this.totalWords.toString(), suffix: '词' })
          }
          .width('100%')

          this.GoalCard()
          this.WeekChart()

          Row({ space: 8 }) {
            SymbolGlyph($r('sys.symbol.checkmark_shield_fill'))
              .fontSize(14)
              .fontColor([DesignTokens.lake])
            Text('个人词库掌握率 ' + this.masteryPercent().toString() + '%')
              .fontSize(12)
              .fontColor(DesignTokens.inkSecondary)
          }
          .padding({ left: 14, right: 14, top: 10, bottom: 10 })
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(DesignTokens.radiusPill)
        }

        Blank()
      }
      .padding({ left: 20, right: 20, top: 28, bottom: 18 })
      .width('100%')
    }
    .scrollBar(BarState.Off)
    .width('100%')
    .height('100%')
  }
}
