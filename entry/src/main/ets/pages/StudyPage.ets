import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService, ReviewState, PronunciationAsset } from '../services/SupabaseDataService';
import { PronunciationPlayer } from '../services/PronunciationPlayer';
import { PreferencesService } from '../services/PreferenceService';
import {
  getHeaderLabelColor, getHeaderMetaColor, getHeaderShadowColor, getHeaderTitleColor
} from '../themes/ThemeManager';
import { Vocabulary, StudyProgress } from '../models/Vocabulary';
import { DateUtils } from '../utils/DateUtils';
import {
  UiNotice, UiPageHeader, UiSegmentOption, UiSegmentedControl, UiStatusView
} from '../components/UiKit';

interface StudyOption {
  key: string;
  label: string;
}

const RECALL_SPECIAL_CHARS: string[] = [
  'é', 'è', 'ê', 'ë', 'à', 'â', 'ä', 'ç', 'î', 'ï', 'ô', 'ö', 'ù', 'û', 'ü', 'ÿ', 'œ', 'æ'
];

function normalizeStudyText(value: string): string {
  return value.trim().normalize('NFC').toLowerCase();
}

function normalizeRecallSpelling(value: string): string {
  return value.trim().normalize('NFC').toLowerCase().replace(/[’]/g, "'").replace(/\s+/g, ' ');
}

@Component
export struct StudyPage {
  @Prop collectionId: string = '';
  @Prop collectionTitle: string = '';
  @Prop autoStart: boolean = false;
  onExitCollection: () => void = () => {};
  @State words: Vocabulary[] = [];
  @State choicePool: Vocabulary[] = [];
  @State reviewStates: Record<string, ReviewState> = {};
  @State studyMode: string = 'flashcards';
  @State studyOptions: StudyOption[] = [];
  @State selectedOptionKey: string = '';
  @State answerChecked: boolean = false;
  @State answerCorrect: boolean = false;
  @State recallAnswer: string = '';
  @State answerFeedback: string = '';
  @State audioStatus: string = '';
  @State audioPlaying: boolean = false;
  @State audioAttribution: string = '';
  @State answerCount: number = 0;
  @State correctCount: number = 0;
  @State groupSize: number = 20;
  private audioPlayer: PronunciationPlayer = new PronunciationPlayer();
  private recallInputController: TextInputController = new TextInputController();
  private audioCache: Map<string, PronunciationAsset> = new Map<string, PronunciationAsset>();
  private audioWord: string = '';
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
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';


  private modeOptions: UiSegmentOption[] = [
    { key: 'new', label: '新词' },
    { key: 'due', label: '到期复习' },
    { key: 'weak', label: '薄弱词' }
  ];

  private studyModeOptions: UiSegmentOption[] = [
    { key: 'flashcards', label: '闪卡' },
    { key: 'choice', label: '选意' },
    { key: 'recall', label: '拼写' },
    { key: 'listening', label: '听音' }
  ];

  async aboutToAppear(): Promise<void> {
    try {
      this.groupSize = await PreferencesService.getGroupSize();
    } catch (_error) {
      this.groupSize = 20;
    }
    await this.loadStudyData();
    if (this.autoStart && !this.autoStartHandled) {
      this.autoStartHandled = true;
      if (this.getStudyWords().length > 0) {
        this.startSession();
      }
    }
  }

  aboutToDisappear(): void {
    this.audioPlayer.stop();
  }

  private async loadStudyData(showLoading: boolean = true): Promise<void> {
    if (showLoading) this.loading = true;
    this.loadError = '';
    try {
      if (this.collectionId) {
        const includeChoicePool = this.studyMode === 'choice' || this.studyMode === 'listening';
        const queue = await SupabaseDataService.getExamCollectionTrainingQueue(
          this.collectionId, this.selectedMode, includeChoicePool, this.groupSize
        );
        this.words = queue.words;
        this.choicePool = queue.choicePool.length > 0 ? queue.choicePool : queue.words;
        this.reviewStates = queue.reviewStates;
      } else {
        const results = await Promise.all([
          SupabaseDataService.getVocabulary(),
          SupabaseDataService.getProgress(),
          SupabaseDataService.getReviewStates()
        ]);
        this.words = results[0];
        this.choicePool = results[0];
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
    const words = this.getModeWords(this.selectedMode);
    if (this.groupSize > 0 && words.length > this.groupSize) {
      return words.slice(0, this.groupSize);
    }
    return words;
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

  private studyModeLabel(): string {
    if (this.studyMode === 'choice') return '看词选意';
    if (this.studyMode === 'recall') return '主动拼写';
    if (this.studyMode === 'listening') return '听音辨词';
    return '闪卡识记';
  }

  private studyModeDescription(): string {
    if (this.studyMode === 'choice') return '看到法语单词，从四个中文释义中选出最准确的一项。';
    if (this.studyMode === 'recall') return '根据中文释义主动写出法语单词，重音与拼写都会参与判定。';
    if (this.studyMode === 'listening') return '听真人法语发音，从四个法语单词中辨认你听到的词。';
    return '先尝试回忆，再查看释义并如实评价记忆程度。';
  }

  private studyModeIcon(): Resource {
    if (this.studyMode === 'choice') return $r('sys.symbol.square_grid_2x2');
    if (this.studyMode === 'recall') return $r('sys.symbol.doc_text');
    if (this.studyMode === 'listening') return $r('sys.symbol.play_fill');
    return $r('sys.symbol.eye');
  }

  private accuracyPercent(): number {
    if (this.answerCount === 0) return 0;
    return Math.round(this.correctCount / this.answerCount * 100);
  }

  private optionPool(): Vocabulary[] {
    if (this.choicePool.length > 0) return this.choicePool;
    return this.words;
  }

  private distinctMeaningCount(): number {
    const seen: string[] = [];
    this.optionPool().forEach((item: Vocabulary) => {
      const key = normalizeStudyText(item.meaningZh);
      if (key && seen.indexOf(key) < 0) seen.push(key);
    });
    return seen.length;
  }

  private distinctWordCount(): number {
    const seen: string[] = [];
    this.optionPool().forEach((item: Vocabulary) => {
      const key = normalizeStudyText(item.word);
      if (key && seen.indexOf(key) < 0) seen.push(key);
    });
    return seen.length;
  }

  private shuffleOptions(options: StudyOption[]): StudyOption[] {
    const result = options.slice();
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = result[i];
      result[i] = result[j];
      result[j] = temp;
    }
    return result;
  }

  private buildOptions(): StudyOption[] {
    const current = this.currentWord();
    if (this.studyMode === 'choice') {
      const currentMeaning = normalizeStudyText(current.meaningZh);
      if (!currentMeaning) return [];
      const options: StudyOption[] = [{ key: current.id, label: current.meaningZh.trim() }];
      const seen: string[] = [currentMeaning];
      const pool = this.optionPool();
      for (let i = 0; i < pool.length && options.length < 4; i += 1) {
        const candidate = pool[i];
        if (candidate.id === current.id) continue;
        const meaning = candidate.meaningZh.trim();
        const key = normalizeStudyText(meaning);
        if (!meaning || !key || seen.indexOf(key) >= 0) continue;
        seen.push(key);
        options.push({ key: candidate.id, label: meaning });
      }
      if (options.length < 2) return [];
      return this.shuffleOptions(options);
    }
    if (this.studyMode === 'listening') {
      const currentWordKey = normalizeStudyText(current.word);
      if (!currentWordKey) return [];
      const options: StudyOption[] = [{ key: current.id, label: current.word.trim() }];
      const seen: string[] = [currentWordKey];
      const pool = this.optionPool();
      for (let i = 0; i < pool.length && options.length < 4; i += 1) {
        const candidate = pool[i];
        if (candidate.id === current.id) continue;
        const wordText = candidate.word.trim();
        const key = normalizeStudyText(wordText);
        if (!wordText || !key || seen.indexOf(key) >= 0) continue;
        seen.push(key);
        options.push({ key: candidate.id, label: wordText });
      }
      if (options.length < 2) return [];
      return this.shuffleOptions(options);
    }
    return [];
  }

  private isCurrentListeningWord(word: string): boolean {
    if (!this.sessionActive || this.studyMode !== 'listening') return false;
    if (this.sessionIndex < 0 || this.sessionIndex >= this.sessionWords.length) return false;
    return this.sessionWords[this.sessionIndex].word.trim() === word;
  }

  private playPronunciation(word: string, asset: PronunciationAsset): void {
    if (this.audioWord !== word) return;
    const attributionParts: string[] = [];
    if (asset.source) attributionParts.push(asset.source);
    if (asset.attribution) attributionParts.push(asset.attribution);
    if (asset.license) attributionParts.push(asset.license);
    this.audioAttribution = attributionParts.join(' · ');
    this.audioPlayer.play(asset.audioUrls, (status: string) => {
      if (this.audioWord !== word || !this.sessionActive) return;
      if (status === 'loading') {
        this.audioStatus = '正在准备发音…';
        this.audioPlaying = false;
      } else if (status === 'playing') {
        this.audioStatus = '正在播放发音…';
        this.audioPlaying = true;
      } else if (status === 'ended') {
        this.audioStatus = '点击可重新播放。';
        this.audioPlaying = false;
      } else {
        this.audioStatus = '音频播放失败，点击重试。';
        this.audioPlaying = false;
      }
    });
  }

  private async loadListeningAudio(word: string): Promise<void> {
    this.audioWord = word;
    this.audioStatus = '正在准备发音…';
    this.audioPlaying = false;
    this.audioAttribution = '';
    if (!word) {
      this.audioStatus = '当前词汇缺少拼写，无法播放发音。';
      return;
    }
    const cached = this.audioCache.get(word);
    if (cached) {
      this.playPronunciation(word, cached);
      return;
    }
    try {
      const asset = await SupabaseDataService.getPronunciationAsset(word);
      this.audioCache.set(word, asset);
      if (this.isCurrentListeningWord(word)) {
        this.playPronunciation(word, asset);
      }
    } catch (error) {
      if (!this.isCurrentListeningWord(word)) return;
      const message = error instanceof Error ? error.message : '发音资源获取失败，请稍后重试。';
      this.audioStatus = message;
      this.audioPlaying = false;
    }
  }

  private async prefetchListeningWord(word: string): Promise<void> {
    if (!word || this.audioCache.has(word)) return;
    try {
      const asset = await SupabaseDataService.getPronunciationAsset(word);
      this.audioCache.set(word, asset);
    } catch (_error) {
    }
  }

  private prefetchNextListeningAudio(): void {
    if (this.studyMode !== 'listening') return;
    if (this.sessionIndex + 1 >= this.sessionWords.length) return;
    const nextWord = this.sessionWords[this.sessionIndex + 1].word.trim();
    if (nextWord) {
      this.prefetchListeningWord(nextWord);
    }
  }

  private startListeningAudio(): void {
    const word = this.currentWord().word.trim();
    this.prefetchNextListeningAudio();
    this.loadListeningAudio(word);
  }

  private replayListening(): void {
    const word = this.currentWord().word.trim();
    if (!word) return;
    this.audioWord = word;
    const cached = this.audioCache.get(word);
    if (cached) {
      this.playPronunciation(word, cached);
      return;
    }
    this.loadListeningAudio(word);
  }

  private prepareQuestion(): void {
    this.revealed = false;
    this.answerChecked = false;
    this.answerCorrect = false;
    this.selectedOptionKey = '';
    this.recallAnswer = '';
    this.answerFeedback = '';
    this.audioStatus = '';
    this.audioAttribution = '';
    this.audioPlaying = false;
    this.audioWord = '';
    this.audioPlayer.stop();
    if (this.studyMode === 'flashcards') {
      this.studyOptions = [];
      return;
    }
    this.studyOptions = this.buildOptions();
    if (this.studyMode === 'listening') {
      this.startListeningAudio();
    }
  }

  private selectOption(key: string): void {
    if (this.studyMode !== 'choice' && this.studyMode !== 'listening') return;
    if (this.answerChecked || this.saving) return;
    const current = this.currentWord();
    this.selectedOptionKey = key;
    this.answerChecked = true;
    this.answerCorrect = key === current.id;
    this.answerCount += 1;
    if (this.answerCorrect) this.correctCount += 1;
    if (this.answerCorrect) {
      this.answerFeedback = '回答正确，继续保持。';
    } else if (this.studyMode === 'choice') {
      this.answerFeedback = '回答有误，正确释义：' + (current.meaningZh || '暂无释义');
    } else {
      this.answerFeedback = '回答有误，正确答案：' + current.word + ' — ' + (current.meaningZh || '暂无释义');
    }
    if (this.studyMode === 'listening') {
      this.audioPlayer.stop();
      this.audioPlaying = false;
      this.audioStatus = '答案已揭晓，可重新播放发音或继续评价。';
    }
  }

  private insertRecallChar(char: string): void {
    if (this.studyMode !== 'recall' || this.answerChecked || this.saving) return;
    const current = this.recallAnswer;
    const caret = this.recallInputController.getCaretOffset();
    const index = caret !== undefined && caret.index >= 0 && caret.index <= current.length
      ? caret.index : current.length;
    this.recallAnswer = current.substring(0, index) + char + current.substring(index);
    this.recallInputController.caretPosition(index + char.length);
  }

  private submitRecall(): void {
    if (this.studyMode !== 'recall' || this.answerChecked || this.saving) return;
    const raw = this.recallAnswer.trim();
    if (!raw) {
      this.actionError = '请先输入法语拼写。';
      return;
    }
    this.actionError = '';
    const current = this.currentWord();
    this.answerChecked = true;
    this.answerCorrect = normalizeRecallSpelling(raw) === normalizeRecallSpelling(current.word);
    this.answerCount += 1;
    if (this.answerCorrect) this.correctCount += 1;
    this.answerFeedback = this.answerCorrect
      ? '拼写正确，太棒了。'
      : '拼写有误，你的答案：' + raw + '；正确拼写：' + current.word;
  }

  private async selectStudyMode(mode: string): Promise<void> {
    if (this.sessionActive || this.saving) return;
    if (this.studyMode === mode) return;
    this.studyMode = mode;
    this.actionError = '';
    await this.loadStudyData();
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

  private ratingLabelColor(rating: string): ResourceColor {
    if (rating === 'again') return DesignTokens.ratingAgain;
    if (rating === 'hard') return DesignTokens.ratingHard;
    if (rating === 'good') return DesignTokens.ratingGood;
    return DesignTokens.ratingEasy;
  }

  private ratingBackground(rating: string): ResourceColor {
    if (rating === 'again') return DesignTokens.ratingAgainBg;
    if (rating === 'hard') return DesignTokens.ratingHardBg;
    if (rating === 'good') return DesignTokens.ratingGoodBg;
    return DesignTokens.ratingEasyBg;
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
    if (this.studyMode === 'choice' && this.distinctMeaningCount() < 2) {
      this.actionError = '看词选意至少需要两个不同释义的词汇，请先补充词库。';
      return;
    }
    if (this.studyMode === 'listening' && this.distinctWordCount() < 2) {
      this.actionError = '听音辨词至少需要两个不同法语单词，请先补充词库。';
      return;
    }
    this.sessionWords = queue;
    this.sessionIndex = 0;
    this.sessionActive = true;
    this.sessionFinished = false;
    this.actionError = '';
    this.countAgain = 0;
    this.countHard = 0;
    this.countGood = 0;
    this.countEasy = 0;
    this.answerCount = 0;
    this.correctCount = 0;
    this.prepareQuestion();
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
        this.prepareQuestion();
      } else {
        this.audioPlayer.stop();
        this.audioPlaying = false;
        this.audioWord = '';
        this.sessionActive = false;
        this.sessionFinished = true;
        this.revealed = false;
        this.answerChecked = false;
      }
    } catch (error) {
      this.actionError = error instanceof Error ? error.message : '保存学习记录失败，请重试。';
    } finally {
      this.saving = false;
    }
  }

  private async exitSession(): Promise<void> {
    this.audioPlayer.stop();
    this.audioWord = '';
    this.audioPlaying = false;
    this.sessionActive = false;
    this.sessionFinished = false;
    this.revealed = false;
    this.answerChecked = false;
    this.actionError = '';
    await this.loadStudyData(false);
  }

  private async backToSetup(): Promise<void> {
    this.audioPlayer.stop();
    this.audioWord = '';
    this.audioPlaying = false;
    this.sessionFinished = false;
    this.sessionActive = false;
    this.revealed = false;
    this.answerChecked = false;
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
          SymbolGlyph(this.studyModeIcon())
            .fontSize(24)
            .fontColor([DesignTokens.forest])
        }
        Column({ space: 3 }) {
          Text(this.studyModeLabel() + ' · ' + this.modeTitle())
            .fontSize(17)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.forestDeep)
          Text(this.getStudyWords().length.toString() + ' 个词汇待训练')
            .fontSize(12)
            .fontColor(DesignTokens.textBrand)
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)

      Text(this.studyModeDescription())
        .fontSize(13)
        .lineHeight(21)
        .fontColor(DesignTokens.inkSecondary)
        .width('100%')

      Text(this.modeDescription())
        .fontSize(12)
        .lineHeight(19)
        .fontColor(DesignTokens.muted)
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
              .fontColor(DesignTokens.textBrand)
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

      Column({ space: 8 }) {
        Text('训练方式')
          .fontSize(12)
          .fontWeight(FontWeight.Medium)
          .fontColor(getHeaderLabelColor(this.currentThemeKey))
          .textShadow({
            radius: 8,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 1
          })
          .width('100%')
        UiSegmentedControl({
          options: this.studyModeOptions,
          selectedKey: this.studyMode,
          onSelect: (key: string) => { this.selectStudyMode(key); }
        })
      }
      .width('100%')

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
                .fontColor(DesignTokens.textOnGlass)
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

          Text('训练中会先主动作答或回忆，再评价掌握程度，系统会自动安排下次复习。')
            .fontSize(12)
            .lineHeight(19)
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
            .fontColor(DesignTokens.textBrand)
            .padding({ left: 8, right: 8, top: 3, bottom: 3 })
            .backgroundColor(DesignTokens.glassFillSoft)
            .border({ width: 1, color: DesignTokens.glassBorderSoft })
            .borderRadius(DesignTokens.radiusPill)
        }
        if (this.currentWord().topic) {
          Text(this.currentWord().topic || '')
            .fontSize(11)
            .fontColor(DesignTokens.textBrand)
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

  private optionBackground(option: StudyOption): ResourceColor {
    if (!this.answerChecked) return DesignTokens.glassFillSoft;
    if (option.key === this.currentWord().id) return DesignTokens.successBg;
    if (option.key === this.selectedOptionKey) return DesignTokens.errorBg;
    return DesignTokens.glassFillSoft;
  }

  private optionTextColor(option: StudyOption): ResourceColor {
    if (!this.answerChecked) return DesignTokens.ink;
    if (option.key === this.currentWord().id) return DesignTokens.success;
    if (option.key === this.selectedOptionKey) return DesignTokens.error;
    return DesignTokens.inkSecondary;
  }

  @Builder
  private OptionRow(option: StudyOption) {
    Row({ space: 10 }) {
      Text(option.label)
        .fontSize(15)
        .fontWeight(FontWeight.Medium)
        .fontColor(this.optionTextColor(option))
        .lineHeight(21)
        .layoutWeight(1)
      if (this.answerChecked && option.key === this.currentWord().id) {
        SymbolGlyph($r('sys.symbol.checkmark_circle_fill'))
          .fontSize(18)
          .fontColor([DesignTokens.success])
      } else if (this.answerChecked && option.key === this.selectedOptionKey) {
        SymbolGlyph($r('sys.symbol.xmark_circle_fill'))
          .fontSize(18)
          .fontColor([DesignTokens.error])
      }
    }
    .padding({ left: 14, right: 14, top: 12, bottom: 12 })
    .width('100%')
    .backgroundColor(this.optionBackground(option))
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusMd)
    .onClick(() => { this.selectOption(option.key); })
  }

  @Builder
  private AnswerFeedback() {
    if (this.answerChecked) {
      Column({ space: 5 }) {
        Row({ space: 6 }) {
          SymbolGlyph(this.answerCorrect ? $r('sys.symbol.checkmark_circle_fill') :
            $r('sys.symbol.xmark_circle_fill'))
            .fontSize(16)
            .fontColor([this.answerCorrect ? DesignTokens.success : DesignTokens.error])
          Text(this.answerCorrect ? '回答正确' : '需要再巩固')
            .fontSize(13)
            .fontWeight(FontWeight.Bold)
            .fontColor(this.answerCorrect ? DesignTokens.success : DesignTokens.error)
        }
        .width('100%')
        Text(this.answerFeedback)
          .fontSize(13)
          .lineHeight(20)
          .fontColor(DesignTokens.inkSecondary)
          .width('100%')
      }
      .padding(12)
      .width('100%')
      .backgroundColor(this.answerCorrect ? DesignTokens.successBg : DesignTokens.errorBg)
      .border({ width: 1, color: DesignTokens.glassBorderSoft })
      .borderRadius(DesignTokens.radiusSm)
    }
  }

  @Builder
  private ChoiceCard() {
    Column({ space: 14 }) {
      Row({ space: 6 }) {
        if (this.currentWord().partOfSpeech) {
          Text(this.currentWord().partOfSpeech || '')
            .fontSize(11)
            .fontColor(DesignTokens.textBrand)
            .padding({ left: 8, right: 8, top: 3, bottom: 3 })
            .backgroundColor(DesignTokens.glassFillSoft)
            .border({ width: 1, color: DesignTokens.glassBorderSoft })
            .borderRadius(DesignTokens.radiusPill)
        }
        if (this.currentWord().topic) {
          Text(this.currentWord().topic || '')
            .fontSize(11)
            .fontColor(DesignTokens.textBrand)
            .padding({ left: 8, right: 8, top: 3, bottom: 3 })
            .backgroundColor(DesignTokens.glassFillSoft)
            .border({ width: 1, color: DesignTokens.glassBorderSoft })
            .borderRadius(DesignTokens.radiusPill)
        }
      }
      .width('100%')

      Column({ space: 6 }) {
        Text('CHOISIR LE SENS')
          .fontSize(10)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.muted)
          .letterSpacing(1.2)
        Text(this.currentWord().word)
          .fontSize(34)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
          .textAlign(TextAlign.Center)
        Text('选择最符合的中文释义')
          .fontSize(12)
          .fontColor(DesignTokens.muted)
      }
      .width('100%')
      .padding({ top: 8, bottom: 8 })
      .alignItems(HorizontalAlign.Center)

      Column({ space: 8 }) {
        ForEach(this.studyOptions, (option: StudyOption) => {
          this.OptionRow(option)
        }, (option: StudyOption) => option.key)
      }
      .width('100%')

      this.AnswerFeedback()
    }
    .padding(20)
    .width('100%')
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusLg)
    .shadow({ radius: 16, color: DesignTokens.shadow, offsetX: 0, offsetY: 6 })
  }

  @Builder
  private ListeningCard() {
    Column({ space: 14 }) {
      Row({ space: 6 }) {
        if (this.currentWord().topic) {
          Text(this.currentWord().topic || '')
            .fontSize(11)
            .fontColor(DesignTokens.textBrand)
            .padding({ left: 8, right: 8, top: 3, bottom: 3 })
            .backgroundColor(DesignTokens.glassFillSoft)
            .border({ width: 1, color: DesignTokens.glassBorderSoft })
            .borderRadius(DesignTokens.radiusPill)
        }
      }
      .width('100%')

      Column({ space: 10 }) {
        Text('ÉCOUTER ET IDENTIFIER')
          .fontSize(10)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.muted)
          .letterSpacing(1.2)
        Button() {
          Column({ space: 6 }) {
            SymbolGlyph($r('sys.symbol.play_fill'))
              .fontSize(26)
              .fontColor([DesignTokens.textBrand])
            Text(this.audioPlaying ? '正在播放…' : '播放发音')
              .fontSize(13)
              .fontWeight(FontWeight.Medium)
              .fontColor(DesignTokens.textBrand)
          }
          .justifyContent(FlexAlign.Center)
          .alignItems(HorizontalAlign.Center)
        }
        .width(168)
        .height(112)
        .backgroundColor(DesignTokens.glassFillSoft)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusLg)
        .stateEffect(true)
        .onClick(() => { this.replayListening(); })

        if (this.audioStatus) {
          Text(this.audioStatus)
            .fontSize(12)
            .fontColor(DesignTokens.muted)
            .textAlign(TextAlign.Center)
        }
        if (this.audioAttribution) {
          Text(this.audioAttribution)
            .fontSize(10)
            .lineHeight(15)
            .fontColor(DesignTokens.muted)
            .textAlign(TextAlign.Center)
            .maxLines(2)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
        }
        Text('选出你听到的法语单词')
          .fontSize(12)
          .fontColor(DesignTokens.muted)
      }
      .width('100%')
      .alignItems(HorizontalAlign.Center)

      Column({ space: 8 }) {
        ForEach(this.studyOptions, (option: StudyOption) => {
          this.OptionRow(option)
        }, (option: StudyOption) => option.key)
      }
      .width('100%')

      this.AnswerFeedback()
    }
    .padding(20)
    .width('100%')
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusLg)
    .shadow({ radius: 16, color: DesignTokens.shadow, offsetX: 0, offsetY: 6 })
  }

  @Builder
  private RecallCard() {
    Column({ space: 14 }) {
      Row({ space: 6 }) {
        if (this.currentWord().partOfSpeech) {
          Text(this.currentWord().partOfSpeech || '')
            .fontSize(11)
            .fontColor(DesignTokens.textBrand)
            .padding({ left: 8, right: 8, top: 3, bottom: 3 })
            .backgroundColor(DesignTokens.glassFillSoft)
            .border({ width: 1, color: DesignTokens.glassBorderSoft })
            .borderRadius(DesignTokens.radiusPill)
        }
        if (this.currentWord().topic) {
          Text(this.currentWord().topic || '')
            .fontSize(11)
            .fontColor(DesignTokens.textBrand)
            .padding({ left: 8, right: 8, top: 3, bottom: 3 })
            .backgroundColor(DesignTokens.glassFillSoft)
            .border({ width: 1, color: DesignTokens.glassBorderSoft })
            .borderRadius(DesignTokens.radiusPill)
        }
      }
      .width('100%')

      Column({ space: 8 }) {
        Text('ÉCRIRE EN FRANÇAIS')
          .fontSize(10)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.muted)
          .letterSpacing(1.2)
        Text(this.currentWord().meaningZh || '暂无释义')
          .fontSize(26)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
          .textAlign(TextAlign.Center)
        if (this.currentWord().meaningFr) {
          Text(this.currentWord().meaningFr || '')
            .fontSize(13)
            .fontColor(DesignTokens.muted)
            .textAlign(TextAlign.Center)
        }
        Text('根据释义写出法语单词，注意重音与拼写')
          .fontSize(12)
          .fontColor(DesignTokens.muted)
          .textAlign(TextAlign.Center)
      }
      .width('100%')
      .padding({ top: 8, bottom: 4 })
      .alignItems(HorizontalAlign.Center)

      Row({ space: 8 }) {
        TextInput({ placeholder: '输入法语单词…', text: this.recallAnswer, controller: this.recallInputController })
          .layoutWeight(1)
          .height(48)
          .fontSize(16)
          .fontColor(DesignTokens.ink)
          .placeholderColor(DesignTokens.muted)
          .backgroundColor(DesignTokens.glassFillSoft)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(DesignTokens.radiusMd)
          .padding({ left: 12, right: 12 })
          .enabled(!this.answerChecked)
          .onChange((value: string) => { this.recallAnswer = value; })
      }
      .width('100%')

      Scroll() {
        Row({ space: 6 }) {
          ForEach(RECALL_SPECIAL_CHARS, (char: string) => {
            Text(char)
              .fontSize(16)
              .fontWeight(FontWeight.Medium)
              .fontColor(DesignTokens.ink)
              .width(38)
              .height(38)
              .textAlign(TextAlign.Center)
              .backgroundColor(DesignTokens.glassFillSoft)
              .backgroundBlurStyle(DesignTokens.glassBlur)
              .border({ width: 1, color: DesignTokens.glassBorderSoft })
              .borderRadius(DesignTokens.radiusSm)
              .opacity(this.answerChecked ? 0.4 : 1)
              .onClick(() => { this.insertRecallChar(char); })
          }, (char: string) => char)
        }
      }
      .width('100%')
      .scrollable(ScrollDirection.Horizontal)
      .scrollBar(BarState.Off)
      .edgeEffect(EdgeEffect.None)

      Button('检查拼写')
        .width('100%')
        .height(48)
        .fontSize(15)
        .fontWeight(FontWeight.Bold)
        .fontColor(DesignTokens.textOnGlass)
        .backgroundColor(DesignTokens.glassAccent)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusPill)
        .enabled(!this.answerChecked)
        .opacity(this.answerChecked ? 0.5 : 1)
        .onClick(() => { this.submitRecall(); })

      this.AnswerFeedback()

      if (this.answerChecked) {
        Text('正确拼写：' + this.currentWord().word)
          .fontSize(14)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.textBrand)
          .width('100%')
          .textAlign(TextAlign.Center)
      }
    }
    .padding(20)
    .width('100%')
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusLg)
    .shadow({ radius: 16, color: DesignTokens.shadow, offsetX: 0, offsetY: 6 })
  }

  @Builder
  private RatingPanel() {
    Column({ space: 9 }) {
      Row() {
        Text('你记得怎么样？')
          .fontSize(13)
          .fontWeight(FontWeight.Medium)
          .fontColor(getHeaderLabelColor(this.currentThemeKey))
          .textShadow({
            radius: 8,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 1
          })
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
          Text(this.studyModeLabel() + ' · ' + this.modeTitle())
            .fontSize(16)
            .fontWeight(FontWeight.Bold)
            .fontColor(getHeaderLabelColor(this.currentThemeKey))
            .textShadow({
              radius: 8,
              color: getHeaderShadowColor(this.currentThemeKey),
              offsetX: 0,
              offsetY: 1
            })
          if (this.collectionId) {
            Text(this.collectionTitle)
              .fontSize(11)
              .fontColor(getHeaderMetaColor(this.currentThemeKey))
              .textShadow({
                radius: 8,
                color: getHeaderShadowColor(this.currentThemeKey),
                offsetX: 0,
                offsetY: 1
              })
              .maxLines(1)
              .textOverflow({ overflow: TextOverflow.Ellipsis })
          }
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)

        Text((this.sessionIndex + 1).toString() + ' / ' + this.sessionWords.length.toString())
          .fontSize(13)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.textBrand)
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
          if (this.studyMode === 'choice') {
            this.ChoiceCard()
          } else if (this.studyMode === 'recall') {
            this.RecallCard()
          } else if (this.studyMode === 'listening') {
            this.ListeningCard()
          } else {
            this.WordCard()
          }
        }
        .width('100%')
        .padding({ left: 20, right: 20, top: 14, bottom: 14 })
      }
      .layoutWeight(1)
      .width('100%')
      .scrollBar(BarState.Off)
      .align(Alignment.Center)

      if (this.studyMode === 'flashcards') {
        if (!this.revealed) {
          Column({ space: 8 }) {
            Button('显示释义')
              .width('100%')
              .height(50)
              .fontSize(15)
              .fontWeight(FontWeight.Bold)
              .fontColor(DesignTokens.textOnGlass)
              .backgroundColor(DesignTokens.glassAccent)
              .backgroundBlurStyle(DesignTokens.glassBlur)
              .border({ width: 1, color: DesignTokens.glassBorder })
              .borderRadius(DesignTokens.radiusPill)
              .onClick(() => { this.revealed = true; })
            Text('实在想不起来？点击后查看释义，再如实评价。')
              .fontSize(11)
              .fontColor(getHeaderMetaColor(this.currentThemeKey))
              .textShadow({
                radius: 8,
                color: getHeaderShadowColor(this.currentThemeKey),
                offsetX: 0,
                offsetY: 1
              })
          }
          .padding({ left: 20, right: 20, bottom: 14 })
          .width('100%')
        } else {
          this.RatingPanel()
        }
      } else if (this.answerChecked) {
        this.RatingPanel()
      } else {
        Column({ space: 8 }) {
          Text(this.studyMode === 'choice' ? '轻点上方选项作答，选择后会显示结果并进入评价。' :
            (this.studyMode === 'recall' ? '输入拼写并检查后，即可查看答案并评价掌握程度。' :
              '听完发音后选择你听到的单词，再评价掌握程度。'))
            .fontSize(11)
            .fontColor(getHeaderMetaColor(this.currentThemeKey))
            .textShadow({
              radius: 8,
              color: getHeaderShadowColor(this.currentThemeKey),
              offsetX: 0,
              offsetY: 1
            })
            .textAlign(TextAlign.Center)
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
  private ResultCount(label: string, count: number, color: ResourceColor) {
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
          .fontColor(getHeaderTitleColor(this.currentThemeKey))
          .textShadow({
            radius: 12,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 2
          })
        Text('已完成 ' + (this.countAgain + this.countHard + this.countGood + this.countEasy).toString() +
          ' 个单词的复习评价，学习进度已同步。')
          .fontSize(13)
          .lineHeight(20)
          .fontColor(getHeaderMetaColor(this.currentThemeKey))
          .textShadow({
            radius: 8,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 1
          })
          .textAlign(TextAlign.Center)
        if (this.answerCount > 0) {
          Text('答题正确率 ' + this.accuracyPercent().toString() + '%（' +
            this.correctCount.toString() + ' / ' + this.answerCount.toString() + '）')
            .fontSize(12)
            .fontColor(getHeaderLabelColor(this.currentThemeKey))
            .textShadow({
              radius: 8,
              color: getHeaderShadowColor(this.currentThemeKey),
              offsetX: 0,
              offsetY: 1
            })
            .textAlign(TextAlign.Center)
        }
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
        .fontColor(DesignTokens.textOnGlass)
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
        .fontColor(DesignTokens.textBrand)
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
