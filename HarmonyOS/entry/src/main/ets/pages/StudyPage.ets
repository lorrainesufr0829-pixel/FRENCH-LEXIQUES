import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService, ReviewState } from '../services/SupabaseDataService';
import { Vocabulary, StudyProgress } from '../models/Vocabulary';
import { DateUtils } from '../utils/DateUtils';

@Component
export struct StudyPage {
  @Prop collectionId: string = '';
  @Prop collectionTitle: string = '';
  onExitCollection: () => void = () => {};
  @State words: Vocabulary[] = [];
  @State reviewStates: Record<string, ReviewState> = {};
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
      if (this.collectionId) {
        const queue = await SupabaseDataService.getExamCollectionTrainingQueue(this.collectionId, this.selectedMode);
        this.words = queue.words;
        this.reviewStates = queue.reviewStates;
      } else {
        const results = await Promise.all([
          SupabaseDataService.getVocabulary(),
          SupabaseDataService.getProgress({ value: 0, total: 100 }),
          SupabaseDataService.getReviewStates()
        ]);
        this.words = results[0];
        this.progress = results[1];
        this.reviewStates = results[2];
      }
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : '学习数据加载失败。';
    } finally {
      this.loading = false;
    }
  }

  private getStudyWords(): Vocabulary[] {
    if (this.collectionId) return this.words;
    const today = DateUtils.localDateKey();
    return this.words.filter((item: Vocabulary) => {
      const state = this.reviewStates[item.id];
      if (this.selectedMode === 'new') return !item.isMastered && !state && !item.lastReviewedDate;
      if (this.selectedMode === 'due') {
        if (state) return new Date(state.due_at).getTime() <= Date.now();
        return Boolean(item.lastReviewedDate && item.lastReviewedDate < today);
      }
      return Boolean(state && (state.lapses > 0 || state.last_rating === 'again' || state.ease_factor < 2.1));
    });
  }

  private async selectMode(mode: string): Promise<void> {
    this.selectedMode = mode;
    this.infoMessage = '';
    await this.loadStudyData();
  }

  private async completeWord(item: Vocabulary, rating: string): Promise<void> {
    if (this.saving) return;
    this.saving = true;
    this.infoMessage = '';
    this.errorMessage = '';
    try {
      if (this.collectionId) {
        await SupabaseDataService.saveExamCollectionReview(this.collectionId, item.id, rating);
      } else {
        this.progress = await SupabaseDataService.recordStudyReview(item.id, rating);
      }
      this.infoMessage = '已保存评价与复习计划。';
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
      .onClick(() => { this.selectMode(mode); })
  }

  @Builder
  private RatingButton(label: string, rating: string, item: Vocabulary) {
    Button(label)
      .layoutWeight(1)
      .height(40)
      .backgroundColor(rating === 'easy' ? DesignTokens.forest : DesignTokens.softGreen)
      .fontColor(rating === 'easy' ? Color.White : DesignTokens.forest)
      .enabled(!this.saving)
      .onClick(() => { this.completeWord(item, rating); })
  }

  build() {
    Column({ space: 14 }) {
      Row() {
        Column({ space: 5 }) {
          Text(this.collectionId ? this.collectionTitle : '学习训练')
            .fontSize(25)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.forestDeep)
          Text(this.collectionId ? '考试词书 · 独立保存复习进度' : '按记忆状态筛选词汇，并为每次复习评分。')
            .fontSize(13)
            .fontColor(DesignTokens.muted)
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)
        if (this.collectionId) {
          Text('返回')
            .fontSize(12)
            .fontColor(DesignTokens.lake)
            .onClick(() => { this.onExitCollection(); })
        }
      }
      .width('100%')

      Row({ space: 8 }) {
        this.ModeButton('新词', 'new')
        this.ModeButton('到期复习', 'due')
        this.ModeButton('薄弱词', 'weak')
      }
      .width('100%')

      if (this.loading) {
        Column({ space: 10 }) {
          Progress({ value: 0, total: 100 })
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
      } else {
        Row() {
          Text(this.selectedMode === 'new' ? '尚未学习' :
            (this.selectedMode === 'due' ? '已到复习时间' : '需要强化'))
            .fontSize(15)
            .fontWeight(FontWeight.Medium)
            .fontColor(DesignTokens.ink)
          Blank()
          Text(this.getStudyWords().length.toString() + ' 个')
            .fontSize(12)
            .fontColor(DesignTokens.muted)
        }
        .width('100%')

        if (this.getStudyWords().length === 0) {
          Text(this.selectedMode === 'new' ? '当前范围没有待学新词。' :
            (this.selectedMode === 'due' ? '暂无到期复习词汇。' : '暂无需要强化的薄弱词汇。'))
            .fontSize(13)
            .lineHeight(22)
            .fontColor(DesignTokens.muted)
            .padding(18)
            .backgroundColor(DesignTokens.softGreen)
            .borderRadius(15)
            .width('100%')
        } else {
          Scroll() {
            Column({ space: 10 }) {
              ForEach(this.getStudyWords(), (item: Vocabulary) => {
                Column({ space: 9 }) {
                  Text(item.word)
                    .fontSize(19)
                    .fontWeight(FontWeight.Bold)
                    .fontColor(DesignTokens.forestDeep)
                  Text(item.meaningZh || '暂无释义')
                    .fontSize(14)
                    .fontColor(DesignTokens.muted)
                  Row({ space: 6 }) {
                    this.RatingButton('再来', 'again', item)
                    this.RatingButton('较难', 'hard', item)
                    this.RatingButton('良好', 'good', item)
                    this.RatingButton('简单', 'easy', item)
                  }
                  .width('100%')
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
