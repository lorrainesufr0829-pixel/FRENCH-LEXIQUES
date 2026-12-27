import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService } from '../services/SupabaseDataService';
import { Vocabulary, StudyProgress } from '../models/Vocabulary';

@Component
export struct StudyPage {
  @State words: Vocabulary[] = [];
  @State progress: StudyProgress = {
    learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20
  };
  @State loading: boolean = true;
  @State saving: boolean = false;
  @State errorMessage: string = '';
  @State infoMessage: string = '';
  @State selectedMode: string = 'new';

  async aboutToAppear(): Promise<void> {
    await this.loadStudyData();
  }

  private async loadStudyData(): Promise<void> {
    this.loading = true;
    this.errorMessage = '';
    try {
      const results = await Promise.all([
        SupabaseDataService.getVocabulary(),
        SupabaseDataService.getProgress()
      ]);
      this.words = results[0];
      this.progress = results[1];
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : '学习数据加载失败。';
    } finally {
      this.loading = false;
    }
  }

  private getStudyWords(): Vocabulary[] {
    if (this.selectedMode === 'review') return this.words.filter((item: Vocabulary) => !item.isMastered);
    if (this.selectedMode === 'weak') return this.words.filter((item: Vocabulary) => !item.isMastered);
    return this.words.filter((item: Vocabulary) => !item.isMastered);
  }

  private async completeWord(item: Vocabulary): Promise<void> {
    if (this.saving) return;
    this.saving = true;
    this.infoMessage = '';
    try {
      if (this.selectedMode === 'new') {
        await SupabaseDataService.markMastered(item.id);
      }
      this.progress = await SupabaseDataService.recordStudy(this.selectedMode !== 'new');
      this.infoMessage = '已记录本次学习。';
      await this.loadStudyData();
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : '保存学习记录失败。';
    } finally {
      this.saving = false;
    }
  }

  @Builder
  private ModeButton(label: string, mode: string) {
    Text(label)
      .fontSize(12)
      .fontWeight(this.selectedMode === mode ? FontWeight.Bold : FontWeight.Regular)
      .fontColor(this.selectedMode === mode ? Color.White : DesignTokens.forest)
      .padding({ left: 14, right: 14, top: 10, bottom: 10 })
      .backgroundColor(this.selectedMode === mode ? DesignTokens.forest : DesignTokens.softGreen)
      .borderRadius(20)
      .onClick(() => { this.selectedMode = mode; this.infoMessage = ''; })
  }

  build() {
    Column({ space: 14 }) {
      Column({ space: 5 }) {
        Text('学习训练')
          .fontSize(25)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        Text('把每一次练习记录到你的账户。')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      Row({ space: 8 }) {
        this.ModeButton('学习新词', 'new')
        this.ModeButton('今日复习', 'review')
        this.ModeButton('薄弱词汇', 'weak')
      }
      .width('100%')

      if (this.loading) {
        Column({ space: 10 }) {
          Progress()
          Text('正在准备训练内容…')
            .fontSize(13)
            .fontColor(DesignTokens.muted)
        }
        .padding(20)
      } else if (this.errorMessage) {
        Text(this.errorMessage)
          .fontSize(13)
          .fontColor('#9A5144')
        Button('重新加载')
          .onClick(() => { this.loadStudyData(); })
      } else if (this.words.length === 0) {
        Text('当前词库暂无个人单词。请先在网页版添加或导入词汇。')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
          .lineHeight(22)
          .padding(18)
          .backgroundColor(DesignTokens.softGreen)
          .borderRadius(16)
      } else {
        Row() {
          Text('待练习词汇')
            .fontSize(15)
            .fontWeight(FontWeight.Medium)
            .fontColor(DesignTokens.ink)
          Blank()
          Text(this.getStudyWords().length.toString() + ' 个')
            .fontSize(12)
            .fontColor(DesignTokens.muted)
        }
        .width('100%')

        Scroll() {
          Column({ space: 10 }) {
            ForEach(this.getStudyWords(), (item: Vocabulary) => {
              Column({ space: 8 }) {
                Text(item.word)
                  .fontSize(19)
                  .fontWeight(FontWeight.Bold)
                  .fontColor(DesignTokens.forestDeep)
                Text(item.meaningZh || '暂无释义')
                  .fontSize(14)
                  .fontColor(DesignTokens.muted)
                Button(this.saving ? '正在保存…' : (this.selectedMode === 'new' ? '标记已掌握' : '完成复习'))
                  .width('100%')
                  .height(42)
                  .backgroundColor(DesignTokens.forest)
                  .fontColor(Color.White)
                  .enabled(!this.saving)
                  .onClick(() => { this.completeWord(item); })
              }
              .padding(16)
              .backgroundColor(DesignTokens.surface)
              .borderRadius(15)
              .width('100%')
            }, (item: Vocabulary) => item.id)
          }
          .width('100%')
          .padding({ bottom: 14 })
        }
        .scrollBar(BarState.Off)
        .layoutWeight(1)
        .width('100%')
      }
      if (this.infoMessage) {
        Text(this.infoMessage)
          .fontSize(12)
          .fontColor(DesignTokens.forest)
      }
    }
    .padding({ left: 20, right: 20, top: 28, bottom: 14 })
    .width('100%')
    .height('100%')
  }
}
