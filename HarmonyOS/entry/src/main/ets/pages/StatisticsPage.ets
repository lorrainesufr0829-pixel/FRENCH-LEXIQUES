import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService } from '../services/SupabaseDataService';
import { StudyProgress } from '../models/Vocabulary';

@Component
export struct StatisticsPage {
  @State progress: StudyProgress = {
    learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20
  };
  @State loading: boolean = true;
  @State errorMessage: string = '';

  async aboutToAppear(): Promise<void> {
    await this.loadProgress({ value: 0, total: 100 });
  }

  private async loadProgress({ value: 0, total: 100 }): Promise<void> {
    this.loading = true;
    this.errorMessage = '';
    try {
      this.progress = await SupabaseDataService.getProgress({ value: 0, total: 100 });
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : '学习统计加载失败。';
    } finally {
      this.loading = false;
    }
  }

  @Builder
  private Metric(title: string, value: string, suffix: string) {
    Column({ space: 6 }) {
      Text(title)
        .fontSize(12)
        .fontColor(DesignTokens.muted)
      Row({ space: 4 }) {
        Text(value)
          .fontSize(24)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forest)
        Text(suffix)
          .fontSize(11)
          .fontColor(DesignTokens.muted)
      }
    }
    .alignItems(HorizontalAlign.Start)
    .padding(15)
    .layoutWeight(1)
    .backgroundColor(DesignTokens.surface)
    .borderRadius(15)
  }

  build() {
    Column({ space: 16 }) {
      Column({ space: 5 }) {
        Text('学习统计')
          .fontSize(25)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        Text('来自当前账户的真实学习记录。')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      if (this.loading) {
        Progress({ value: 0, total: 100 })
      } else if (this.errorMessage) {
        Text(this.errorMessage)
          .fontSize(13)
          .fontColor('#9A5144')
        Button('重新加载')
          .onClick(() => { this.loadProgress({ value: 0, total: 100 }); })
      } else {
        Row({ space: 10 }) {
          this.Metric('今日新学', this.progress.learnedToday.toString(), '词')
          this.Metric('今日复习', this.progress.reviewedToday.toString(), '词')
        }
        Row({ space: 10 }) {
          this.Metric('连续学习', this.progress.streak.toString(), '天')
          this.Metric('掌握词汇', this.progress.masteredWords.toString(), '词')
        }
        Column({ space: 9 }) {
          Text('每日目标')
            .fontSize(15)
            .fontWeight(FontWeight.Medium)
            .fontColor(DesignTokens.ink)
          Text(this.progress.learnedToday.toString() + ' / ' + this.progress.dailyGoal.toString())
            .fontSize(13)
            .fontColor(DesignTokens.muted)
          Progress({ value: this.progress.dailyGoal > 0 ?
            Math.min(100, this.progress.learnedToday / this.progress.dailyGoal * 100) : 0, total: 100 })
            .color(DesignTokens.forest)
        }
        .padding(18)
        .backgroundColor(DesignTokens.softGreen)
        .borderRadius(16)
        .width('100%')
      }
      Blank()
    }
    .padding({ left: 20, right: 20, top: 28, bottom: 16 })
    .width('100%')
    .height('100%')
  }
}
