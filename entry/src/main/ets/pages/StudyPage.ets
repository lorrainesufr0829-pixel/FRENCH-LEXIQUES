import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService, ReviewState } from '../services/SupabaseDataService';
import { Vocabulary, StudyProgress } from '../models/Vocabulary';
import { DateUtils } from '../utils/DateUtils';
import {
  UiNotice, UiPageHeader, UiSegmentOption, UiSegmentedControl, UiStatusView
} from '../components/UiKit';
import { ThemeManager } from '../themes/ThemeManager';


@Component
export struct StudyPage {
  @Prop collectionId: string = '';
  @Prop collectionTitle: string = '';
  @Prop autoStart: boolean = false;
  onExitCollection: () => void = () => {};
  @State words: Vocabulary[] = [];
  @State reviewStates: Record<string, ReviewState> = {};
  @State progress: StudyProgress = {
    learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20
  };
  @State loading: boolean = true;
  @State saving: boolean = false;
  @State loadError: string = '';
  @State actionError: string = '';
  @State selectedMode: string = 'new';
  @State sessionActive: boolean = false;
  @State sessionFinished: boolean = false;
  @State sessionWords: Vocabulary[] = [];
  @State sessionIndex: number = 0;
  @State revealed: boolean = false;
  @State countAgain: number = 0;
  @State countHard: number = 0;
  @State countGood: number = 0;
  @State countEasy: number = 0;
  private autoStartHandled: boolean = false;
  @Consume('themeRevision') themeRevision: number;


  private modeOptions: UiSegmentOption[] = [
    { key: 'new', label: '新词' },
    { key: 'due', label: '到期复习' },
    { key: 'weak', label: '薄弱词' }
  ];

  async aboutToAppear(): Promise<void> {
    await this.loadStudyData();
    if (this.autoStart && !this.autoStartHandled) {
      this.autoStartHandled = true;
      if (this.getStudyWords().length > 0) {
        this.startSession();
      }
    }
  }

  private async loadStudyData(showLoading: boolean = true): Promise<void> {
    if (showLoading) this.loading = true;
    this.loadError = '';
    try {
      if (this.collectionId) {
        const queue = await SupabaseDataService.getExamCollectionTrainingQueue(this.collectionId, this.selectedMode);
        this.words = queue.words;
        this.reviewStates = queue.reviewStates;
      } else {
        const results = await Promise.all([
          SupabaseDataService.getVocabulary(),
          SupabaseDataService.getProgress(),
          SupabaseDataService.getReviewStates()
        ]);
        this.words = results[0];
        this.progress = results[1];
        this.reviewStates = results[2];
      }
    } catch (error) {
      this.loadError = error instanceof Error ? error.message : '学习数据加载失败。';
    } finally {
      this.loading = false;
    }
  }

  private filterWords(mode: string): Vocabulary[] {
    const today = DateUtils.localDateKey();
    return this.words.filter((item: Vocabulary) => {
      const state = this.reviewStates[item.id];
      if (mode === 'new') return !item.isMastered && !state && !item.lastReviewedDate;
      if (mode === 'due') {
        if (state) return new Date(state.due_at).getTime() <= Date.now();
        return Boolean(item.lastReviewedDate && item.lastReviewedDate < today);
      }
      return Boolean(state && (state.lapses > 0 || state.last_rating === 'again' || state.ease_factor < 2.1));
    });
  }

  private getModeWords(mode: string): Vocabulary[] {
    if (this.collectionId) return this.words;
    return this.filterWords(mode);
  }

  private getStudyWords(): Vocabulary[] {
    return this.getModeWords(this.selectedMode);
  }

  private modeTitle(): string {
    if (this.selectedMode === 'due') return '到期复习';
    if (this.selectedMode === 'weak') return '薄弱强化';
    return '新词学习';
  }

  private modeDescription(): string {
    if (this.selectedMode === 'due') return '这些词已到达预计复习时间，趁记忆淡化前再巩固一次。';
    if (this.selectedMode === 'weak') return '曾经遗忘或评价偏低的薄弱词，需要重点强化。';
    return '挑选还没有学习记录的新词，逐个确认释义并安排首次复习。';
  }

  private modeEmptyBody(): string {
    if (this.selectedMode === 'due') return '目前没有到期的复习词汇，去学习一些新词吧。';
    if (this.selectedMode === 'weak') return '暂时没有薄弱词汇，说明你掌握得很稳。';
    return '当前词库中没有待学的新词。';
  }

  private modeIcon(): Resource {
    if (this.selectedMode === 'due') return $r('sys.symbol.arrow_clockwise_circle_fill');
    if (this.selectedMode === 'weak') return $r('sys.symbol.bolt_circle_fill');
    return $r('sys.symbol.lightbulb_circle_fill');
  }

  private currentWord(): Vocabulary {
    if (this.sessionIndex >= 0 && this.sessionIndex < this.sessionWords.length) {
      return this.sessionWords[this.sessionIndex];
    }
    const fallback: Vocabulary = { id: '', word: '', meaningZh: '' };
    return fallback;
  }

  private sessionPercent(): number {
    if (this.sessionWords.length === 0) return 0;
    return this.sessionIndex / this.sessionWords.length * 100;
  }

  private ratingLabelColor(rating: string): Resource | string {
    const colors = ThemeManager.getCurrentTheme().colors;
    if (rating === 'again') return colors.ratingAgain;
    if (rating === 'hard') return colors.ratingHard;
    if (rating === 'good') return colors.ratingGood;
    return colors.ratingEasy;
  }

  private ratingBackground(rating: string): string {
    const colors = ThemeManager.getCurrentTheme().colors;

    if (rating === 'again') return colors.ratingAgainBackground;
    if (rating === 'hard') return colors.ratingHardBackground;
    if (rating === 'good') return colors.ratingGoodBackground;

    return colors.ratingEasyBackground;
  }

  private async selectMode(mode: string): Promise<void> {
    if (this.sessionActive || this.saving) return;
    this.selectedMode = mode;
    this.actionError = '';
    await this.loadStudyData();
  }

  private startSession(): void {
    const queue = this.getStudyWords();
    if (queue.length === 0) return;
    this.sessionWords = queue;
    this.sessionIndex = 0;
    this.revealed = false;
    this.sessionActive = true;
    this.sessionFinished = false;
    this.actionError = '';
    this.countAgain = 0;
    this.countHard = 0;
    this.countGood = 0;
    this.countEasy = 0;
  }

  private async rateWord(rating: string): Promise<void> {
    if (this.saving || !this.sessionActive) return;
    if (this.sessionIndex < 0 || this.sessionIndex >= this.sessionWords.length) return;
    const item = this.sessionWords[this.sessionIndex];
    this.saving = true;
    this.actionError = '';
    try {
      if (this.collectionId) {
        await SupabaseDataService.saveExamCollectionReview(this.collectionId, item.id, rating);
      } else {
        this.progress = await SupabaseDataService.recordStudyReview(item.id, rating);
      }
      if (rating === 'again') this.countAgain += 1;
      else if (rating === 'hard') this.countHard += 1;
      else if (rating === 'good') this.countGood += 1;
      else this.countEasy += 1;

      if (this.sessionIndex + 1 < this.sessionWords.length) {
        this.sessionIndex = this.sessionIndex + 1;
        this.revealed = false;
      } else {
        this.sessionActive = false;
        this.sessionFinished = true;
        this.revealed = false;
      }
    } catch (error) {
      this.actionError = error instanceof Error ? error.message : '保存学习记录失败，请重试。';
    } finally {
      this.saving = false;
    }
  }

  private async exitSession(): Promise<void> {
    this.sessionActive = false;
    this.sessionFinished = false;
    this.revealed = false;
    this.actionError = '';
    await this.loadStudyData(false);
  }

  private async backToSetup(): Promise<void> {
    this.sessionFinished = false;
    this.sessionActive = false;
    this.revealed = false;
    this.actionError = '';
    await this.loadStudyData(false);
  }

  private async restartSession(): Promise<void> {
    this.sessionFinished = false;
    await this.loadStudyData(false);
    if (this.getStudyWords().length > 0) {
      this.startSession();
    }
  }

  @Builder
  private ModeIntro() {
    Column({ space: 14 }) {
      Row({ space: 12 }) {
        Stack({ alignContent: Alignment.Center }) {
          Column()
            .width(48)
            .height(48)
            .backgroundColor(DesignTokens.glassFillSoft)
            .backgroundBlurStyle(DesignTokens.glassBlur)
            .border({ width: 1, color: DesignTokens.glassBorder })
            .borderRadius(16)
          SymbolGlyph(this.modeIcon())
            .fontSize(24)
            .fontColor([DesignTokens.forest])
        }
        Column({ space: 3 }) {
          Text(this.modeTitle())
            .fontSize(17)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.forestDeep)
          Text(this.getStudyWords().length.toString() + ' 个词汇待训练')
            .fontSize(12)
            .fontColor(DesignTokens.lake)
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)

      Text(this.modeDescription())
        .fontSize(13)
        .lineHeight(21)
        .fontColor(DesignTokens.inkSecondary)
        .width('100%')
    }
    .padding(18)
    .width('100%')
    .backgroundColor(DesignTokens.glassFillSoft)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusLg)
  }

  @Builder
  private SetupView() {
    Column({ space: 16 }) {
      Row() {
        Column() {
          UiPageHeader({
            title: this.collectionId ? this.collectionTitle : '学习训练',
            subtitle: this.collectionId ? '考试词书 · 独立保存复习进度' : '选择一个训练模式，按记忆节奏逐个复习。'
          })
        }
        .layoutWeight(1)

        if (this.collectionId) {
          Row({ space: 4 }) {
            SymbolGlyph($r('sys.symbol.arrow_left'))
              .fontSize(13)
              .fontColor([DesignTokens.forest])
            Text('词库')
              .fontSize(12)
              .fontWeight(FontWeight.Medium)
              .fontColor(DesignTokens.forest)
          }
          .padding({ left: 12, right: 12, top: 8, bottom: 8 })
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(DesignTokens.radiusPill)
          .onClick(() => { this.onExitCollection(); })
        }
      }
      .width('100%')
      .alignItems(VerticalAlign.Top)

      UiSegmentedControl({
        options: this.modeOptions,
        selectedKey: this.selectedMode,
        onSelect: (key: string) => { this.selectMode(key); }
      })

      if (this.loading) {
        UiStatusView({ loading: true, loadingText: '正在准备训练内容…' })
      } else if (this.loadError) {
        UiStatusView({
          errorMessage: this.loadError,
          onRetry: () => { this.loadStudyData(); }
        })
      } else {
        UiNotice({ message: this.actionError, tone: 'error' })

        if (this.getStudyWords().length === 0) {
          UiStatusView({
            emptyIcon: this.modeIcon(),
            emptyTitle: '这一组暂时没有词汇',
            emptyBody: this.modeEmptyBody()
          })
        } else {
          this.ModeIntro()

          Button() {
            Row({ space: 8 }) {
              SymbolGlyph($r('sys.symbol.play_fill'))
                .fontSize(16)
                .fontColor([DesignTokens.onPrimary])
              Text('开始训练')
                .fontSize(16)
                .fontWeight(FontWeight.Bold)
                .fontColor(DesignTokens.onPrimary)
            }
            .justifyContent(FlexAlign.Center)
          }
          .width('100%')
          .height(52)
          .backgroundColor(DesignTokens.glassAccent)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(DesignTokens.radiusPill)
          .stateEffect(true)
          .onClick(() => { this.startSession(); })

          Text('训练中会先显示单词，确认释义后选择掌握程度，系统会自动安排下次复习。')
            .fontSize(12)
            .lineHeight(19)
            .fontColor(DesignTokens.muted)
            .width('100%')
            .textAlign(TextAlign.Center)
        }
      }
      Blank()
    }
    .padding({ left: 20, right: 20, top: 28, bottom: 16 })
    .width('100%')
    .height('100%')
  }

  @Builder
  private RatingButton(label: string, hint: string, rating: string) {
    Column({ space: 2 }) {
      Text(label)
        .fontSize(14)
        .fontWeight(FontWeight.Bold)
        .fontColor(this.ratingLabelColor(rating))
      Text(hint)
        .fontSize(9)
        .fontColor(this.ratingLabelColor(rating))
    }
    .layoutWeight(1)
    .height(54)
    .justifyContent(FlexAlign.Center)
    .alignItems(HorizontalAlign.Center)
    .backgroundColor(this.ratingBackground(rating))
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusMd)
    .opacity(this.saving ? 0.5 : 1)
    .onClick(() => { this.rateWord(rating); })
  }

  @Builder
  private WordCard() {
    Column({ space: 14 }) {
      Row({ space: 6 }) {
        if (this.currentWord().partOfSpeech) {
          Text(this.currentWord().partOfSpeech || '')
            .fontSize(11)
            .fontColor(DesignTokens.lake)
            .padding({ left: 8, right: 8, top: 3, bottom: 3 })
            .backgroundColor(DesignTokens.glassFillSoft)
            .border({ width: 1, color: DesignTokens.glassBorderSoft })
            .borderRadius(DesignTokens.radiusPill)
        }
        if (this.currentWord().topic) {
          Text(this.currentWord().topic || '')
            .fontSize(11)
            .fontColor(DesignTokens.forest)
            .padding({ left: 8, right: 8, top: 3, bottom: 3 })
            .backgroundColor(DesignTokens.glassFillSoft)
            .border({ width: 1, color: DesignTokens.glassBorderSoft })
            .borderRadius(DesignTokens.radiusPill)
        }
        Blank()
        Text(this.currentWord().isMastered ? '已掌握' : '学习中')
          .fontSize(11)
          .fontColor(this.currentWord().isMastered ? DesignTokens.success : DesignTokens.muted)
      }
      .width('100%')

      Column({ space: 8 }) {
        Text(this.currentWord().word)
          .fontSize(34)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
          .textAlign(TextAlign.Center)
        if (!this.revealed) {
          Row({ space: 5 }) {
            SymbolGlyph($r('sys.symbol.eye'))
              .fontSize(14)
              .fontColor([DesignTokens.muted])
            Text('轻点卡片查看释义')
              .fontSize(12)
              .fontColor(DesignTokens.muted)
          }
        }
      }
      .width('100%')
      .padding({ top: 18, bottom: 18 })
      .alignItems(HorizontalAlign.Center)

      if (this.revealed) {
        Divider()
          .color(DesignTokens.outlineSoft)
          .width('100%')

        Column({ space: 6 }) {
          Text(this.currentWord().meaningZh || '暂无释义')
            .fontSize(20)
            .fontWeight(FontWeight.Medium)
            .fontColor(DesignTokens.ink)
            .width('100%')
          if (this.currentWord().meaningFr) {
            Text(this.currentWord().meaningFr || '')
              .fontSize(13)
              .fontColor(DesignTokens.muted)
              .width('100%')
          }
          if (this.currentWord().meaningEn) {
            Text(this.currentWord().meaningEn || '')
              .fontSize(13)
              .fontColor(DesignTokens.muted)
              .width('100%')
          }
        }
        .width('100%')

        if (this.currentWord().exampleFr) {
          Column({ space: 4 }) {
            Text(this.currentWord().exampleFr || '')
              .fontSize(13)
              .fontStyle(FontStyle.Italic)
              .lineHeight(20)
              .fontColor(DesignTokens.inkSecondary)
              .width('100%')
            if (this.currentWord().exampleTranslation) {
              Text(this.currentWord().exampleTranslation || '')
                .fontSize(12)
                .lineHeight(18)
                .fontColor(DesignTokens.muted)
                .width('100%')
            }
          }
          .padding(12)
          .width('100%')
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorderSoft })
          .borderRadius(DesignTokens.radiusSm)
        }
      }
    }
    .padding(20)
    .width('100%')
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusLg)
    .shadow({ radius: 16, color: DesignTokens.shadow, offsetX: 0, offsetY: 6 })
    .onClick(() => {
      if (!this.revealed) this.revealed = true;
    })
  }

  @Builder
  private SessionView() {
    Column({ space: 12 }) {
      Row({ space: 12 }) {
        Stack({ alignContent: Alignment.Center }) {
          Column()
            .width(40)
            .height(40)
            .backgroundColor(DesignTokens.glassFillSoft)
            .backgroundBlurStyle(DesignTokens.glassBlur)
            .border({ width: 1, color: DesignTokens.glassBorder })
            .borderRadius(20)
          SymbolGlyph($r('sys.symbol.arrow_left'))
            .fontSize(18)
            .fontColor([DesignTokens.forest])
        }
        .onClick(() => { this.exitSession(); })

        Column({ space: 2 }) {
          Text(this.modeTitle())
            .fontSize(17)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.forestDeep)
          if (this.collectionId) {
            Text(this.collectionTitle)
              .fontSize(11)
              .fontColor(DesignTokens.muted)
              .maxLines(1)
              .textOverflow({ overflow: TextOverflow.Ellipsis })
          }
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)

        Text((this.sessionIndex + 1).toString() + ' / ' + this.sessionWords.length.toString())
          .fontSize(13)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forest)
          .padding({ left: 10, right: 10, top: 6, bottom: 6 })
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(DesignTokens.radiusPill)
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)

      Progress({ value: this.sessionPercent(), total: 100 })
        .width('100%')
        .height(6)
        .color(DesignTokens.forest)
        .backgroundColor(DesignTokens.glassTrack)
        .borderRadius(3)
        .style({ strokeWidth: 6 })

      UiNotice({ message: this.actionError, tone: 'error' })

      Scroll() {
        Column() {
          this.WordCard()
        }
        .width('100%')
        .padding({ left: 20, right: 20, top: 14, bottom: 14 })
      }
      .layoutWeight(1)
      .width('100%')
      .scrollBar(BarState.Off)
      .align(Alignment.Center)

      if (!this.revealed) {
        Column({ space: 8 }) {
          Button('显示释义')
            .width('100%')
            .height(50)
            .fontSize(15)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.onPrimary)
            .backgroundColor(DesignTokens.glassAccent)
            .backgroundBlurStyle(DesignTokens.glassBlur)
            .border({ width: 1, color: DesignTokens.glassBorder })
            .borderRadius(DesignTokens.radiusPill)
            .onClick(() => { this.revealed = true; })
          Text('实在想不起来？点击后查看释义，再如实评价。')
            .fontSize(11)
            .fontColor(DesignTokens.muted)
        }
        .padding({ left: 20, right: 20, bottom: 14 })
        .width('100%')
      } else {
        Column({ space: 9 }) {
          Row() {
            Text('你记得怎么样？')
              .fontSize(13)
              .fontWeight(FontWeight.Medium)
              .fontColor(DesignTokens.inkSecondary)
            Blank()
            if (this.saving) {
              Row({ space: 5 }) {
                LoadingProgress()
                  .width(13)
                  .height(13)
                  .color(DesignTokens.forest)
                Text('正在保存…')
                  .fontSize(11)
                  .fontColor(DesignTokens.muted)
              }
            }
          }
          .width('100%')

          Row({ space: 8 }) {
            this.RatingButton('再来', '10 分钟', 'again')
            this.RatingButton('较难', '1 天+', 'hard')
            this.RatingButton('良好', '1–3 天', 'good')
            this.RatingButton('简单', '4 天起', 'easy')
          }
          .width('100%')
          .opacity(this.saving ? 0.7 : 1)
        }
        .padding({ left: 20, right: 20, bottom: 14 })
        .width('100%')
      }
    }
    .padding({ left: 20, right: 20, top: 24, bottom: 6 })
    .width('100%')
    .height('100%')
  }

  @Builder
  private ResultCount(label: string, count: number, color: string) {
    Column({ space: 4 }) {
      Text(count.toString())
        .fontSize(24)
        .fontWeight(FontWeight.Bold)
        .fontColor(color)
      Text(label)
        .fontSize(11)
        .fontColor(DesignTokens.muted)
    }
    .layoutWeight(1)
    .alignItems(HorizontalAlign.Center)
  }

  @Builder
  private FinishedView() {
    Column({ space: 18 }) {
      Column({ space: 14 }) {
        Stack({ alignContent: Alignment.Center }) {
          Column()
            .width(86)
            .height(86)
            .backgroundColor(DesignTokens.glassSuccessBg)
            .backgroundBlurStyle(DesignTokens.glassBlur)
            .border({ width: 1, color: DesignTokens.glassBorder })
            .borderRadius(43)
          SymbolGlyph($r('sys.symbol.checkmark_circle_fill'))
            .fontSize(46)
            .fontColor([DesignTokens.success])
        }
        Text('本组训练完成')
          .fontSize(22)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        Text('已完成 ' + (this.countAgain + this.countHard + this.countGood + this.countEasy).toString() +
          ' 个单词的复习评价，学习进度已同步。')
          .fontSize(13)
          .lineHeight(20)
          .fontColor(DesignTokens.muted)
          .textAlign(TextAlign.Center)
      }
      .padding({ top: 10 })
      .width('100%')
      .alignItems(HorizontalAlign.Center)

      Column({ space: 14 }) {
        Row({ space: 8 }) {
          this.ResultCount('再来', this.countAgain, DesignTokens.ratingAgain)
          this.ResultCount('较难', this.countHard, DesignTokens.ratingHard)
          this.ResultCount('良好', this.countGood, DesignTokens.ratingGood)
          this.ResultCount('简单', this.countEasy, DesignTokens.ratingEasy)
        }
        .width('100%')
      }
      .padding(18)
      .width('100%')
      .backgroundColor(DesignTokens.glassFill)
      .backgroundBlurStyle(DesignTokens.glassBlur)
      .border({ width: 1, color: DesignTokens.glassBorder })
      .borderRadius(DesignTokens.radiusLg)
      .shadow({ radius: 12, color: DesignTokens.shadow, offsetX: 0, offsetY: 4 })

      Button('再练一组')
        .width('100%')
        .height(50)
        .fontSize(15)
        .fontWeight(FontWeight.Bold)
        .fontColor(DesignTokens.onPrimary)
        .backgroundColor(DesignTokens.glassAccent)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusPill)
        .onClick(() => { this.restartSession(); })

      Button('返回训练模式')
        .width('100%')
        .height(48)
        .fontSize(14)
        .fontWeight(FontWeight.Medium)
        .fontColor(DesignTokens.forest)
        .backgroundColor(DesignTokens.glassFillSoft)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusPill)
        .onClick(() => { this.backToSetup(); })

      Blank()
    }
    .padding({ left: 20, right: 20, top: 36, bottom: 16 })
    .width('100%')
    .height('100%')
  }

  build() {
    Column() {
      if (this.sessionActive) {
        this.SessionView()
      } else if (this.sessionFinished) {
        this.FinishedView()
      } else {
        this.SetupView()
      }
    }
    .width('100%')
    .height('100%')
  }
}
