import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService } from '../services/SupabaseDataService';
import { StudyProgress } from '../models/Vocabulary';

@Component
export struct HomePage {
  @State progress: StudyProgress = {
    learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20
  };
  @State loading: boolean = true;
  @State errorMessage: string = '';
  onStartStudy: () => void = () => {};

  async aboutToAppear(): Promise<void> {
    this.loading = true;
    try {
      this.progress = await SupabaseDataService.getProgress({ value: 0, total: 100 });
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : '学习进度暂时无法同步。';
    } finally {
      this.loading = false;
    }
  }

  build() {
    Scroll() {
      Column({ space: 22 }) {
        Column({ space: 6 }) {
          Text('BONJOUR !')
            .fontSize(11)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.lake)
            .letterSpacing(2)
          Text('今天，继续积累你的法语。')
            .fontSize(25)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.forestDeep)
          Text('每一次复习，都会让表达更自然。')
            .fontSize(14)
            .fontColor(DesignTokens.muted)
        }
        .alignItems(HorizontalAlign.Start)
        .width('100%')

        Column({ space: 12 }) {
          Text('今日学习')
            .fontSize(17)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.ink)
          Column() {
            if (this.loading) {
              Progress({ value: 0, total: 100 })
            } else if (this.errorMessage) {
              Text(this.errorMessage)
                .fontSize(12)
                .fontColor(DesignTokens.muted)
            } else {
              Row() {
                Column({ space: 5 }) {
                  Text('今日新学')
                    .fontSize(12)
                    .fontColor(DesignTokens.muted)
                  Text(this.progress.learnedToday.toString() + ' / ' + this.progress.dailyGoal.toString())
                    .fontSize(19)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(DesignTokens.forest)
                }
                .alignItems(HorizontalAlign.Start)
                .layoutWeight(1)
                Column({ space: 5 }) {
                  Text('今日复习')
                    .fontSize(12)
                    .fontColor(DesignTokens.muted)
                  Text(this.progress.reviewedToday.toString() + ' 词')
                    .fontSize(19)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(DesignTokens.forest)
                }
                .alignItems(HorizontalAlign.Start)
                .layoutWeight(1)
              }
            }
          }
          .padding(18)
          .backgroundColor(DesignTokens.softGreen)
          .borderRadius(18)
          .width('100%')
        }
        .alignItems(HorizontalAlign.Start)
        .width('100%')

        Column({ space: 10 }) {
          Text('开始学习')
            .fontSize(17)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.ink)
          Row() {
            Text('✦')
              .fontSize(22)
              .fontColor(DesignTokens.forest)
            Column({ space: 4 }) {
              Text('进入今日训练')
                .fontSize(16)
                .fontWeight(FontWeight.Medium)
                .fontColor(DesignTokens.ink)
              Text('新词、复习与薄弱词汇')
                .fontSize(12)
                .fontColor(DesignTokens.muted)
            }
            .alignItems(HorizontalAlign.Start)
            .layoutWeight(1)
            Text('›')
              .fontSize(25)
              .fontColor(DesignTokens.lake)
          }
          .padding(18)
          .backgroundColor(DesignTokens.surface)
          .borderRadius(18)
          .width('100%')
          .onClick(() => { this.onStartStudy(); })
        }
        .alignItems(HorizontalAlign.Start)
        .width('100%')

        Text('Rexique · apprendre chaque jour')
          .fontSize(11)
          .fontColor(DesignTokens.muted)
          .width('100%')
          .textAlign(TextAlign.Center)
      }
      .padding({ left: 22, right: 22, top: 34, bottom: 28 })
      .width('100%')
    }
    .scrollBar(BarState.Off)
    .width('100%')
    .height('100%')
  }
}
