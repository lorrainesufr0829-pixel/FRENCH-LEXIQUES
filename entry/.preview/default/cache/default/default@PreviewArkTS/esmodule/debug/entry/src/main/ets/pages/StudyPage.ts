if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface StudyPage_Params {
    collectionId?: string;
    collectionTitle?: string;
    autoStart?: boolean;
    onExitCollection?: () => void;
    words?: Vocabulary[];
    reviewStates?: Record<string, ReviewState>;
    progress?: StudyProgress;
    loading?: boolean;
    saving?: boolean;
    loadError?: string;
    actionError?: string;
    selectedMode?: string;
    sessionActive?: boolean;
    sessionFinished?: boolean;
    sessionWords?: Vocabulary[];
    sessionIndex?: number;
    revealed?: boolean;
    countAgain?: number;
    countHard?: number;
    countGood?: number;
    countEasy?: number;
    autoStartHandled?: boolean;
    modeOptions?: UiSegmentOption[];
}
import { DesignTokens } from "@bundle:com.rexique.app/entry/ets/constants/DesignTokens";
import { SupabaseDataService } from "@bundle:com.rexique.app/entry/ets/services/SupabaseDataService";
import type { ReviewState } from "@bundle:com.rexique.app/entry/ets/services/SupabaseDataService";
import type { Vocabulary, StudyProgress } from '../models/Vocabulary';
import { DateUtils } from "@bundle:com.rexique.app/entry/ets/utils/DateUtils";
import { UiNotice, UiPageHeader, UiSegmentedControl, UiStatusView } from "@bundle:com.rexique.app/entry/ets/components/UiKit";
import type { UiSegmentOption } from "@bundle:com.rexique.app/entry/ets/components/UiKit";
export class StudyPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__collectionId = new SynchedPropertySimpleOneWayPU(params.collectionId, this, "collectionId");
        this.__collectionTitle = new SynchedPropertySimpleOneWayPU(params.collectionTitle, this, "collectionTitle");
        this.__autoStart = new SynchedPropertySimpleOneWayPU(params.autoStart, this, "autoStart");
        this.onExitCollection = () => { };
        this.__words = new ObservedPropertyObjectPU([], this, "words");
        this.__reviewStates = new ObservedPropertyObjectPU({}, this, "reviewStates");
        this.__progress = new ObservedPropertyObjectPU({
            learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20
        }, this, "progress");
        this.__loading = new ObservedPropertySimplePU(true, this, "loading");
        this.__saving = new ObservedPropertySimplePU(false, this, "saving");
        this.__loadError = new ObservedPropertySimplePU('', this, "loadError");
        this.__actionError = new ObservedPropertySimplePU('', this, "actionError");
        this.__selectedMode = new ObservedPropertySimplePU('new', this, "selectedMode");
        this.__sessionActive = new ObservedPropertySimplePU(false, this, "sessionActive");
        this.__sessionFinished = new ObservedPropertySimplePU(false, this, "sessionFinished");
        this.__sessionWords = new ObservedPropertyObjectPU([], this, "sessionWords");
        this.__sessionIndex = new ObservedPropertySimplePU(0, this, "sessionIndex");
        this.__revealed = new ObservedPropertySimplePU(false, this, "revealed");
        this.__countAgain = new ObservedPropertySimplePU(0, this, "countAgain");
        this.__countHard = new ObservedPropertySimplePU(0, this, "countHard");
        this.__countGood = new ObservedPropertySimplePU(0, this, "countGood");
        this.__countEasy = new ObservedPropertySimplePU(0, this, "countEasy");
        this.autoStartHandled = false;
        this.modeOptions = [
            { key: 'new', label: '新词' },
            { key: 'due', label: '到期复习' },
            { key: 'weak', label: '薄弱词' }
        ];
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: StudyPage_Params) {
        if (params.collectionId === undefined) {
            this.__collectionId.set('');
        }
        if (params.collectionTitle === undefined) {
            this.__collectionTitle.set('');
        }
        if (params.autoStart === undefined) {
            this.__autoStart.set(false);
        }
        if (params.onExitCollection !== undefined) {
            this.onExitCollection = params.onExitCollection;
        }
        if (params.words !== undefined) {
            this.words = params.words;
        }
        if (params.reviewStates !== undefined) {
            this.reviewStates = params.reviewStates;
        }
        if (params.progress !== undefined) {
            this.progress = params.progress;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.saving !== undefined) {
            this.saving = params.saving;
        }
        if (params.loadError !== undefined) {
            this.loadError = params.loadError;
        }
        if (params.actionError !== undefined) {
            this.actionError = params.actionError;
        }
        if (params.selectedMode !== undefined) {
            this.selectedMode = params.selectedMode;
        }
        if (params.sessionActive !== undefined) {
            this.sessionActive = params.sessionActive;
        }
        if (params.sessionFinished !== undefined) {
            this.sessionFinished = params.sessionFinished;
        }
        if (params.sessionWords !== undefined) {
            this.sessionWords = params.sessionWords;
        }
        if (params.sessionIndex !== undefined) {
            this.sessionIndex = params.sessionIndex;
        }
        if (params.revealed !== undefined) {
            this.revealed = params.revealed;
        }
        if (params.countAgain !== undefined) {
            this.countAgain = params.countAgain;
        }
        if (params.countHard !== undefined) {
            this.countHard = params.countHard;
        }
        if (params.countGood !== undefined) {
            this.countGood = params.countGood;
        }
        if (params.countEasy !== undefined) {
            this.countEasy = params.countEasy;
        }
        if (params.autoStartHandled !== undefined) {
            this.autoStartHandled = params.autoStartHandled;
        }
        if (params.modeOptions !== undefined) {
            this.modeOptions = params.modeOptions;
        }
    }
    updateStateVars(params: StudyPage_Params) {
        this.__collectionId.reset(params.collectionId);
        this.__collectionTitle.reset(params.collectionTitle);
        this.__autoStart.reset(params.autoStart);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__collectionId.purgeDependencyOnElmtId(rmElmtId);
        this.__collectionTitle.purgeDependencyOnElmtId(rmElmtId);
        this.__autoStart.purgeDependencyOnElmtId(rmElmtId);
        this.__words.purgeDependencyOnElmtId(rmElmtId);
        this.__reviewStates.purgeDependencyOnElmtId(rmElmtId);
        this.__progress.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__saving.purgeDependencyOnElmtId(rmElmtId);
        this.__loadError.purgeDependencyOnElmtId(rmElmtId);
        this.__actionError.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedMode.purgeDependencyOnElmtId(rmElmtId);
        this.__sessionActive.purgeDependencyOnElmtId(rmElmtId);
        this.__sessionFinished.purgeDependencyOnElmtId(rmElmtId);
        this.__sessionWords.purgeDependencyOnElmtId(rmElmtId);
        this.__sessionIndex.purgeDependencyOnElmtId(rmElmtId);
        this.__revealed.purgeDependencyOnElmtId(rmElmtId);
        this.__countAgain.purgeDependencyOnElmtId(rmElmtId);
        this.__countHard.purgeDependencyOnElmtId(rmElmtId);
        this.__countGood.purgeDependencyOnElmtId(rmElmtId);
        this.__countEasy.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__collectionId.aboutToBeDeleted();
        this.__collectionTitle.aboutToBeDeleted();
        this.__autoStart.aboutToBeDeleted();
        this.__words.aboutToBeDeleted();
        this.__reviewStates.aboutToBeDeleted();
        this.__progress.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__saving.aboutToBeDeleted();
        this.__loadError.aboutToBeDeleted();
        this.__actionError.aboutToBeDeleted();
        this.__selectedMode.aboutToBeDeleted();
        this.__sessionActive.aboutToBeDeleted();
        this.__sessionFinished.aboutToBeDeleted();
        this.__sessionWords.aboutToBeDeleted();
        this.__sessionIndex.aboutToBeDeleted();
        this.__revealed.aboutToBeDeleted();
        this.__countAgain.aboutToBeDeleted();
        this.__countHard.aboutToBeDeleted();
        this.__countGood.aboutToBeDeleted();
        this.__countEasy.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __collectionId: SynchedPropertySimpleOneWayPU<string>;
    get collectionId() {
        return this.__collectionId.get();
    }
    set collectionId(newValue: string) {
        this.__collectionId.set(newValue);
    }
    private __collectionTitle: SynchedPropertySimpleOneWayPU<string>;
    get collectionTitle() {
        return this.__collectionTitle.get();
    }
    set collectionTitle(newValue: string) {
        this.__collectionTitle.set(newValue);
    }
    private __autoStart: SynchedPropertySimpleOneWayPU<boolean>;
    get autoStart() {
        return this.__autoStart.get();
    }
    set autoStart(newValue: boolean) {
        this.__autoStart.set(newValue);
    }
    private onExitCollection: () => void;
    private __words: ObservedPropertyObjectPU<Vocabulary[]>;
    get words() {
        return this.__words.get();
    }
    set words(newValue: Vocabulary[]) {
        this.__words.set(newValue);
    }
    private __reviewStates: ObservedPropertyObjectPU<Record<string, ReviewState>>;
    get reviewStates() {
        return this.__reviewStates.get();
    }
    set reviewStates(newValue: Record<string, ReviewState>) {
        this.__reviewStates.set(newValue);
    }
    private __progress: ObservedPropertyObjectPU<StudyProgress>;
    get progress() {
        return this.__progress.get();
    }
    set progress(newValue: StudyProgress) {
        this.__progress.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __saving: ObservedPropertySimplePU<boolean>;
    get saving() {
        return this.__saving.get();
    }
    set saving(newValue: boolean) {
        this.__saving.set(newValue);
    }
    private __loadError: ObservedPropertySimplePU<string>;
    get loadError() {
        return this.__loadError.get();
    }
    set loadError(newValue: string) {
        this.__loadError.set(newValue);
    }
    private __actionError: ObservedPropertySimplePU<string>;
    get actionError() {
        return this.__actionError.get();
    }
    set actionError(newValue: string) {
        this.__actionError.set(newValue);
    }
    private __selectedMode: ObservedPropertySimplePU<string>;
    get selectedMode() {
        return this.__selectedMode.get();
    }
    set selectedMode(newValue: string) {
        this.__selectedMode.set(newValue);
    }
    private __sessionActive: ObservedPropertySimplePU<boolean>;
    get sessionActive() {
        return this.__sessionActive.get();
    }
    set sessionActive(newValue: boolean) {
        this.__sessionActive.set(newValue);
    }
    private __sessionFinished: ObservedPropertySimplePU<boolean>;
    get sessionFinished() {
        return this.__sessionFinished.get();
    }
    set sessionFinished(newValue: boolean) {
        this.__sessionFinished.set(newValue);
    }
    private __sessionWords: ObservedPropertyObjectPU<Vocabulary[]>;
    get sessionWords() {
        return this.__sessionWords.get();
    }
    set sessionWords(newValue: Vocabulary[]) {
        this.__sessionWords.set(newValue);
    }
    private __sessionIndex: ObservedPropertySimplePU<number>;
    get sessionIndex() {
        return this.__sessionIndex.get();
    }
    set sessionIndex(newValue: number) {
        this.__sessionIndex.set(newValue);
    }
    private __revealed: ObservedPropertySimplePU<boolean>;
    get revealed() {
        return this.__revealed.get();
    }
    set revealed(newValue: boolean) {
        this.__revealed.set(newValue);
    }
    private __countAgain: ObservedPropertySimplePU<number>;
    get countAgain() {
        return this.__countAgain.get();
    }
    set countAgain(newValue: number) {
        this.__countAgain.set(newValue);
    }
    private __countHard: ObservedPropertySimplePU<number>;
    get countHard() {
        return this.__countHard.get();
    }
    set countHard(newValue: number) {
        this.__countHard.set(newValue);
    }
    private __countGood: ObservedPropertySimplePU<number>;
    get countGood() {
        return this.__countGood.get();
    }
    set countGood(newValue: number) {
        this.__countGood.set(newValue);
    }
    private __countEasy: ObservedPropertySimplePU<number>;
    get countEasy() {
        return this.__countEasy.get();
    }
    set countEasy(newValue: number) {
        this.__countEasy.set(newValue);
    }
    private autoStartHandled: boolean;
    private modeOptions: UiSegmentOption[];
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
        if (showLoading)
            this.loading = true;
        this.loadError = '';
        try {
            if (this.collectionId) {
                const queue = await SupabaseDataService.getExamCollectionTrainingQueue(this.collectionId, this.selectedMode);
                this.words = queue.words;
                this.reviewStates = queue.reviewStates;
            }
            else {
                const results = await Promise.all([
                    SupabaseDataService.getVocabulary(),
                    SupabaseDataService.getProgress(),
                    SupabaseDataService.getReviewStates()
                ]);
                this.words = results[0];
                this.progress = results[1];
                this.reviewStates = results[2];
            }
        }
        catch (error) {
            this.loadError = error instanceof Error ? error.message : '学习数据加载失败。';
        }
        finally {
            this.loading = false;
        }
    }
    private filterWords(mode: string): Vocabulary[] {
        const today = DateUtils.localDateKey();
        return this.words.filter((item: Vocabulary) => {
            const state = this.reviewStates[item.id];
            if (mode === 'new')
                return !item.isMastered && !state && !item.lastReviewedDate;
            if (mode === 'due') {
                if (state)
                    return new Date(state.due_at).getTime() <= Date.now();
                return Boolean(item.lastReviewedDate && item.lastReviewedDate < today);
            }
            return Boolean(state && (state.lapses > 0 || state.last_rating === 'again' || state.ease_factor < 2.1));
        });
    }
    private getModeWords(mode: string): Vocabulary[] {
        if (this.collectionId)
            return this.words;
        return this.filterWords(mode);
    }
    private getStudyWords(): Vocabulary[] {
        return this.getModeWords(this.selectedMode);
    }
    private modeTitle(): string {
        if (this.selectedMode === 'due')
            return '到期复习';
        if (this.selectedMode === 'weak')
            return '薄弱强化';
        return '新词学习';
    }
    private modeDescription(): string {
        if (this.selectedMode === 'due')
            return '这些词已到达预计复习时间，趁记忆淡化前再巩固一次。';
        if (this.selectedMode === 'weak')
            return '曾经遗忘或评价偏低的薄弱词，需要重点强化。';
        return '挑选还没有学习记录的新词，逐个确认释义并安排首次复习。';
    }
    private modeEmptyBody(): string {
        if (this.selectedMode === 'due')
            return '目前没有到期的复习词汇，去学习一些新词吧。';
        if (this.selectedMode === 'weak')
            return '暂时没有薄弱词汇，说明你掌握得很稳。';
        return '当前词库中没有待学的新词。';
    }
    private modeIcon(): Resource {
        if (this.selectedMode === 'due')
            return { "id": 125831552, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" };
        if (this.selectedMode === 'weak')
            return { "id": 125832658, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" };
        return { "id": 125833295, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" };
    }
    private currentWord(): Vocabulary {
        if (this.sessionIndex >= 0 && this.sessionIndex < this.sessionWords.length) {
            return this.sessionWords[this.sessionIndex];
        }
        const fallback: Vocabulary = { id: '', word: '', meaningZh: '' };
        return fallback;
    }
    private sessionPercent(): number {
        if (this.sessionWords.length === 0)
            return 0;
        return this.sessionIndex / this.sessionWords.length * 100;
    }
    private ratingLabelColor(rating: string): Resource {
        if (rating === 'again')
            return DesignTokens.ratingAgain;
        if (rating === 'hard')
            return DesignTokens.ratingHard;
        if (rating === 'good')
            return DesignTokens.ratingGood;
        return DesignTokens.ratingEasy;
    }
    private ratingBackground(rating: string): string {
        if (rating === 'again')
            return DesignTokens.glassRatingAgainBg;
        if (rating === 'hard')
            return DesignTokens.glassRatingHardBg;
        if (rating === 'good')
            return DesignTokens.glassRatingGoodBg;
        return DesignTokens.glassRatingEasyBg;
    }
    private async selectMode(mode: string): Promise<void> {
        if (this.sessionActive || this.saving)
            return;
        this.selectedMode = mode;
        this.actionError = '';
        await this.loadStudyData();
    }
    private startSession(): void {
        const queue = this.getStudyWords();
        if (queue.length === 0)
            return;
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
        if (this.saving || !this.sessionActive)
            return;
        if (this.sessionIndex < 0 || this.sessionIndex >= this.sessionWords.length)
            return;
        const item = this.sessionWords[this.sessionIndex];
        this.saving = true;
        this.actionError = '';
        try {
            if (this.collectionId) {
                await SupabaseDataService.saveExamCollectionReview(this.collectionId, item.id, rating);
            }
            else {
                this.progress = await SupabaseDataService.recordStudyReview(item.id, rating);
            }
            if (rating === 'again')
                this.countAgain += 1;
            else if (rating === 'hard')
                this.countHard += 1;
            else if (rating === 'good')
                this.countGood += 1;
            else
                this.countEasy += 1;
            if (this.sessionIndex + 1 < this.sessionWords.length) {
                this.sessionIndex = this.sessionIndex + 1;
                this.revealed = false;
            }
            else {
                this.sessionActive = false;
                this.sessionFinished = true;
                this.revealed = false;
            }
        }
        catch (error) {
            this.actionError = error instanceof Error ? error.message : '保存学习记录失败，请重试。';
        }
        finally {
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
    private ModeIntro(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(230:5)", "entry");
            Column.padding(18);
            Column.width('100%');
            Column.backgroundColor(DesignTokens.glassFillSoft);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(DesignTokens.radiusLg);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.debugLine("entry/src/main/ets/pages/StudyPage.ets(231:7)", "entry");
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.debugLine("entry/src/main/ets/pages/StudyPage.ets(232:9)", "entry");
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(233:11)", "entry");
            Column.width(48);
            Column.height(48);
            Column.backgroundColor(DesignTokens.glassFillSoft);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(16);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(this.modeIcon());
            SymbolGlyph.debugLine("entry/src/main/ets/pages/StudyPage.ets(240:11)", "entry");
            SymbolGlyph.fontSize(24);
            SymbolGlyph.fontColor([DesignTokens.forest]);
        }, SymbolGlyph);
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(244:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.modeTitle());
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(245:11)", "entry");
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.getStudyWords().length.toString() + ' 个词汇待训练');
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(249:11)", "entry");
            Text.fontSize(12);
            Text.fontColor(DesignTokens.lake);
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.modeDescription());
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(259:7)", "entry");
            Text.fontSize(13);
            Text.lineHeight(21);
            Text.fontColor(DesignTokens.inkSecondary);
            Text.width('100%');
        }, Text);
        Text.pop();
        Column.pop();
    }
    private SetupView(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 16 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(275:5)", "entry");
            Column.padding({ left: 20, right: 20, top: 28, bottom: 16 });
            Column.width('100%');
            Column.height('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/StudyPage.ets(276:7)", "entry");
            Row.width('100%');
            Row.alignItems(VerticalAlign.Top);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(277:9)", "entry");
            Column.layoutWeight(1);
        }, Column);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiPageHeader(this, {
                        title: this.collectionId ? this.collectionTitle : '学习训练',
                        subtitle: this.collectionId ? '考试词书 · 独立保存复习进度' : '选择一个训练模式，按记忆节奏逐个复习。'
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StudyPage.ets", line: 278, col: 11 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            title: this.collectionId ? this.collectionTitle : '学习训练',
                            subtitle: this.collectionId ? '考试词书 · 独立保存复习进度' : '选择一个训练模式，按记忆节奏逐个复习。'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        title: this.collectionId ? this.collectionTitle : '学习训练',
                        subtitle: this.collectionId ? '考试词书 · 独立保存复习进度' : '选择一个训练模式，按记忆节奏逐个复习。'
                    });
                }
            }, { name: "UiPageHeader" });
        }
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.collectionId) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 4 });
                        Row.debugLine("entry/src/main/ets/pages/StudyPage.ets(286:11)", "entry");
                        Row.padding({ left: 12, right: 12, top: 8, bottom: 8 });
                        Row.backgroundColor(DesignTokens.glassFillSoft);
                        Row.backgroundBlurStyle(DesignTokens.glassBlur);
                        Row.border({ width: 1, color: DesignTokens.glassBorder });
                        Row.borderRadius(DesignTokens.radiusPill);
                        Row.onClick(() => { this.onExitCollection(); });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125832679, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
                        SymbolGlyph.debugLine("entry/src/main/ets/pages/StudyPage.ets(287:13)", "entry");
                        SymbolGlyph.fontSize(13);
                        SymbolGlyph.fontColor([DesignTokens.forest]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('词库');
                        Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(290:13)", "entry");
                        Text.fontSize(12);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor(DesignTokens.forest);
                    }, Text);
                    Text.pop();
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Row.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiSegmentedControl(this, {
                        options: this.modeOptions,
                        selectedKey: this.selectedMode,
                        onSelect: (key: string) => { this.selectMode(key); }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StudyPage.ets", line: 306, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            options: this.modeOptions,
                            selectedKey: this.selectedMode,
                            onSelect: (key: string) => { this.selectMode(key); }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        options: this.modeOptions,
                        selectedKey: this.selectedMode
                    });
                }
            }, { name: "UiSegmentedControl" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.loading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatusView(this, { loading: true, loadingText: '正在准备训练内容…' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StudyPage.ets", line: 313, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        loading: true,
                                        loadingText: '正在准备训练内容…'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    loading: true, loadingText: '正在准备训练内容…'
                                });
                            }
                        }, { name: "UiStatusView" });
                    }
                });
            }
            else if (this.loadError) {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatusView(this, {
                                    errorMessage: this.loadError,
                                    onRetry: () => { this.loadStudyData(); }
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StudyPage.ets", line: 315, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        errorMessage: this.loadError,
                                        onRetry: () => { this.loadStudyData(); }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    errorMessage: this.loadError
                                });
                            }
                        }, { name: "UiStatusView" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiNotice(this, { message: this.actionError, tone: 'error' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StudyPage.ets", line: 320, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        message: this.actionError,
                                        tone: 'error'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    message: this.actionError, tone: 'error'
                                });
                            }
                        }, { name: "UiNotice" });
                    }
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.getStudyWords().length === 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        if (isInitialRender) {
                                            let componentCall = new UiStatusView(this, {
                                                emptyIcon: this.modeIcon(),
                                                emptyTitle: '这一组暂时没有词汇',
                                                emptyBody: this.modeEmptyBody()
                                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StudyPage.ets", line: 323, col: 11 });
                                            ViewPU.create(componentCall);
                                            let paramsLambda = () => {
                                                return {
                                                    emptyIcon: this.modeIcon(),
                                                    emptyTitle: '这一组暂时没有词汇',
                                                    emptyBody: this.modeEmptyBody()
                                                };
                                            };
                                            componentCall.paramsGenerator_ = paramsLambda;
                                        }
                                        else {
                                            this.updateStateVarsOfChildByElmtId(elmtId, {
                                                emptyIcon: this.modeIcon(),
                                                emptyTitle: '这一组暂时没有词汇',
                                                emptyBody: this.modeEmptyBody()
                                            });
                                        }
                                    }, { name: "UiStatusView" });
                                }
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                                this.ModeIntro.bind(this)();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Button.createWithChild();
                                    Button.debugLine("entry/src/main/ets/pages/StudyPage.ets(331:11)", "entry");
                                    Button.width('100%');
                                    Button.height(52);
                                    Button.backgroundColor(DesignTokens.glassAccent);
                                    Button.backgroundBlurStyle(DesignTokens.glassBlur);
                                    Button.border({ width: 1, color: DesignTokens.glassBorder });
                                    Button.borderRadius(DesignTokens.radiusPill);
                                    Button.stateEffect(true);
                                    Button.onClick(() => { this.startSession(); });
                                }, Button);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create({ space: 8 });
                                    Row.debugLine("entry/src/main/ets/pages/StudyPage.ets(332:13)", "entry");
                                    Row.justifyContent(FlexAlign.Center);
                                }, Row);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    SymbolGlyph.create({ "id": 125831175, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
                                    SymbolGlyph.debugLine("entry/src/main/ets/pages/StudyPage.ets(333:15)", "entry");
                                    SymbolGlyph.fontSize(16);
                                    SymbolGlyph.fontColor([DesignTokens.onPrimary]);
                                }, SymbolGlyph);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('开始训练');
                                    Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(336:15)", "entry");
                                    Text.fontSize(16);
                                    Text.fontWeight(FontWeight.Bold);
                                    Text.fontColor(DesignTokens.onPrimary);
                                }, Text);
                                Text.pop();
                                Row.pop();
                                Button.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('训练中会先显示单词，确认释义后选择掌握程度，系统会自动安排下次复习。');
                                    Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(352:11)", "entry");
                                    Text.fontSize(12);
                                    Text.lineHeight(19);
                                    Text.fontColor(DesignTokens.muted);
                                    Text.width('100%');
                                    Text.textAlign(TextAlign.Center);
                                }, Text);
                                Text.pop();
                            });
                        }
                    }, If);
                    If.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/StudyPage.ets(360:7)", "entry");
        }, Blank);
        Blank.pop();
        Column.pop();
    }
    private RatingButton(label: string, hint: string, rating: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(369:5)", "entry");
            Column.layoutWeight(1);
            Column.height(54);
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.backgroundColor(this.ratingBackground(rating));
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(DesignTokens.radiusMd);
            Column.opacity(this.saving ? 0.5 : 1);
            Column.onClick(() => { this.rateWord(rating); });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(370:7)", "entry");
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(this.ratingLabelColor(rating));
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(hint);
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(374:7)", "entry");
            Text.fontSize(9);
            Text.fontColor(this.ratingLabelColor(rating));
        }, Text);
        Text.pop();
        Column.pop();
    }
    private WordCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(392:5)", "entry");
            Column.padding(20);
            Column.width('100%');
            Column.backgroundColor(DesignTokens.glassFill);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(DesignTokens.radiusLg);
            Column.shadow({ radius: 16, color: DesignTokens.shadow, offsetX: 0, offsetY: 6 });
            Column.onClick(() => {
                if (!this.revealed)
                    this.revealed = true;
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.debugLine("entry/src/main/ets/pages/StudyPage.ets(393:7)", "entry");
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.currentWord().partOfSpeech) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.currentWord().partOfSpeech || '');
                        Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(395:11)", "entry");
                        Text.fontSize(11);
                        Text.fontColor(DesignTokens.lake);
                        Text.padding({ left: 8, right: 8, top: 3, bottom: 3 });
                        Text.backgroundColor(DesignTokens.glassFillSoft);
                        Text.border({ width: 1, color: DesignTokens.glassBorderSoft });
                        Text.borderRadius(DesignTokens.radiusPill);
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.currentWord().topic) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.currentWord().topic || '');
                        Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(404:11)", "entry");
                        Text.fontSize(11);
                        Text.fontColor(DesignTokens.forest);
                        Text.padding({ left: 8, right: 8, top: 3, bottom: 3 });
                        Text.backgroundColor(DesignTokens.glassFillSoft);
                        Text.border({ width: 1, color: DesignTokens.glassBorderSoft });
                        Text.borderRadius(DesignTokens.radiusPill);
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/StudyPage.ets(412:9)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.currentWord().isMastered ? '已掌握' : '学习中');
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(413:9)", "entry");
            Text.fontSize(11);
            Text.fontColor(this.currentWord().isMastered ? DesignTokens.success : DesignTokens.muted);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 8 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(419:7)", "entry");
            Column.width('100%');
            Column.padding({ top: 18, bottom: 18 });
            Column.alignItems(HorizontalAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.currentWord().word);
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(420:9)", "entry");
            Text.fontSize(34);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (!this.revealed) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 5 });
                        Row.debugLine("entry/src/main/ets/pages/StudyPage.ets(426:11)", "entry");
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125832271, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
                        SymbolGlyph.debugLine("entry/src/main/ets/pages/StudyPage.ets(427:13)", "entry");
                        SymbolGlyph.fontSize(14);
                        SymbolGlyph.fontColor([DesignTokens.muted]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('轻点卡片查看释义');
                        Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(430:13)", "entry");
                        Text.fontSize(12);
                        Text.fontColor(DesignTokens.muted);
                    }, Text);
                    Text.pop();
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.revealed) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Divider.create();
                        Divider.debugLine("entry/src/main/ets/pages/StudyPage.ets(441:9)", "entry");
                        Divider.color(DesignTokens.outlineSoft);
                        Divider.width('100%');
                    }, Divider);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 6 });
                        Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(445:9)", "entry");
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.currentWord().meaningZh || '暂无释义');
                        Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(446:11)", "entry");
                        Text.fontSize(20);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor(DesignTokens.ink);
                        Text.width('100%');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.currentWord().meaningFr) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.currentWord().meaningFr || '');
                                    Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(452:13)", "entry");
                                    Text.fontSize(13);
                                    Text.fontColor(DesignTokens.muted);
                                    Text.width('100%');
                                }, Text);
                                Text.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.currentWord().meaningEn) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.currentWord().meaningEn || '');
                                    Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(458:13)", "entry");
                                    Text.fontSize(13);
                                    Text.fontColor(DesignTokens.muted);
                                    Text.width('100%');
                                }, Text);
                                Text.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.currentWord().exampleFr) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Column.create({ space: 4 });
                                    Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(467:11)", "entry");
                                    Column.padding(12);
                                    Column.width('100%');
                                    Column.backgroundColor(DesignTokens.glassFillSoft);
                                    Column.backgroundBlurStyle(DesignTokens.glassBlur);
                                    Column.border({ width: 1, color: DesignTokens.glassBorderSoft });
                                    Column.borderRadius(DesignTokens.radiusSm);
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.currentWord().exampleFr || '');
                                    Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(468:13)", "entry");
                                    Text.fontSize(13);
                                    Text.fontStyle(FontStyle.Italic);
                                    Text.lineHeight(20);
                                    Text.fontColor(DesignTokens.inkSecondary);
                                    Text.width('100%');
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    If.create();
                                    if (this.currentWord().exampleTranslation) {
                                        this.ifElseBranchUpdateFunction(0, () => {
                                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                Text.create(this.currentWord().exampleTranslation || '');
                                                Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(475:15)", "entry");
                                                Text.fontSize(12);
                                                Text.lineHeight(18);
                                                Text.fontColor(DesignTokens.muted);
                                                Text.width('100%');
                                            }, Text);
                                            Text.pop();
                                        });
                                    }
                                    else {
                                        this.ifElseBranchUpdateFunction(1, () => {
                                        });
                                    }
                                }, If);
                                If.pop();
                                Column.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    private SessionView(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(505:5)", "entry");
            Column.padding({ left: 20, right: 20, top: 24, bottom: 6 });
            Column.width('100%');
            Column.height('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.debugLine("entry/src/main/ets/pages/StudyPage.ets(506:7)", "entry");
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.debugLine("entry/src/main/ets/pages/StudyPage.ets(507:9)", "entry");
            Stack.onClick(() => { this.exitSession(); });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(508:11)", "entry");
            Column.width(40);
            Column.height(40);
            Column.backgroundColor(DesignTokens.glassFillSoft);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(20);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832679, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
            SymbolGlyph.debugLine("entry/src/main/ets/pages/StudyPage.ets(515:11)", "entry");
            SymbolGlyph.fontSize(18);
            SymbolGlyph.fontColor([DesignTokens.forest]);
        }, SymbolGlyph);
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(521:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.modeTitle());
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(522:11)", "entry");
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.collectionId) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.collectionTitle);
                        Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(527:13)", "entry");
                        Text.fontSize(11);
                        Text.fontColor(DesignTokens.muted);
                        Text.maxLines(1);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create((this.sessionIndex + 1).toString() + ' / ' + this.sessionWords.length.toString());
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(537:9)", "entry");
            Text.fontSize(13);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forest);
            Text.padding({ left: 10, right: 10, top: 6, bottom: 6 });
            Text.backgroundColor(DesignTokens.glassFillSoft);
            Text.backgroundBlurStyle(DesignTokens.glassBlur);
            Text.border({ width: 1, color: DesignTokens.glassBorder });
            Text.borderRadius(DesignTokens.radiusPill);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Progress.create({ value: this.sessionPercent(), total: 100 });
            Progress.debugLine("entry/src/main/ets/pages/StudyPage.ets(550:7)", "entry");
            Progress.width('100%');
            Progress.height(6);
            Progress.color(DesignTokens.forest);
            Progress.backgroundColor(DesignTokens.glassTrack);
            Progress.borderRadius(3);
            Progress.style({ strokeWidth: 6 });
        }, Progress);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiNotice(this, { message: this.actionError, tone: 'error' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StudyPage.ets", line: 558, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            message: this.actionError,
                            tone: 'error'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        message: this.actionError, tone: 'error'
                    });
                }
            }, { name: "UiNotice" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/StudyPage.ets(560:7)", "entry");
            Scroll.layoutWeight(1);
            Scroll.width('100%');
            Scroll.scrollBar(BarState.Off);
            Scroll.align(Alignment.Center);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(561:9)", "entry");
            Column.width('100%');
            Column.padding({ left: 20, right: 20, top: 14, bottom: 14 });
        }, Column);
        this.WordCard.bind(this)();
        Column.pop();
        Scroll.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (!this.revealed) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 8 });
                        Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(573:9)", "entry");
                        Column.padding({ left: 20, right: 20, bottom: 14 });
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('显示释义');
                        Button.debugLine("entry/src/main/ets/pages/StudyPage.ets(574:11)", "entry");
                        Button.width('100%');
                        Button.height(50);
                        Button.fontSize(15);
                        Button.fontWeight(FontWeight.Bold);
                        Button.fontColor(DesignTokens.onPrimary);
                        Button.backgroundColor(DesignTokens.glassAccent);
                        Button.backgroundBlurStyle(DesignTokens.glassBlur);
                        Button.border({ width: 1, color: DesignTokens.glassBorder });
                        Button.borderRadius(DesignTokens.radiusPill);
                        Button.onClick(() => { this.revealed = true; });
                    }, Button);
                    Button.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('实在想不起来？点击后查看释义，再如实评价。');
                        Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(585:11)", "entry");
                        Text.fontSize(11);
                        Text.fontColor(DesignTokens.muted);
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 9 });
                        Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(592:9)", "entry");
                        Column.padding({ left: 20, right: 20, bottom: 14 });
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/StudyPage.ets(593:11)", "entry");
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('你记得怎么样？');
                        Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(594:13)", "entry");
                        Text.fontSize(13);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor(DesignTokens.inkSecondary);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                        Blank.debugLine("entry/src/main/ets/pages/StudyPage.ets(598:13)", "entry");
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.saving) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create({ space: 5 });
                                    Row.debugLine("entry/src/main/ets/pages/StudyPage.ets(600:15)", "entry");
                                }, Row);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    LoadingProgress.create();
                                    LoadingProgress.debugLine("entry/src/main/ets/pages/StudyPage.ets(601:17)", "entry");
                                    LoadingProgress.width(13);
                                    LoadingProgress.height(13);
                                    LoadingProgress.color(DesignTokens.forest);
                                }, LoadingProgress);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('正在保存…');
                                    Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(605:17)", "entry");
                                    Text.fontSize(11);
                                    Text.fontColor(DesignTokens.muted);
                                }, Text);
                                Text.pop();
                                Row.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 8 });
                        Row.debugLine("entry/src/main/ets/pages/StudyPage.ets(613:11)", "entry");
                        Row.width('100%');
                        Row.opacity(this.saving ? 0.7 : 1);
                    }, Row);
                    this.RatingButton.bind(this)('再来', '10 分钟', 'again');
                    this.RatingButton.bind(this)('较难', '1 天+', 'hard');
                    this.RatingButton.bind(this)('良好', '1–3 天', 'good');
                    this.RatingButton.bind(this)('简单', '4 天起', 'easy');
                    Row.pop();
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    private ResultCount(label: string, count: number, color: Resource, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(633:5)", "entry");
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(count.toString());
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(634:7)", "entry");
            Text.fontSize(24);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(color);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(638:7)", "entry");
            Text.fontSize(11);
            Text.fontColor(DesignTokens.muted);
        }, Text);
        Text.pop();
        Column.pop();
    }
    private FinishedView(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 18 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(648:5)", "entry");
            Column.padding({ left: 20, right: 20, top: 36, bottom: 16 });
            Column.width('100%');
            Column.height('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(649:7)", "entry");
            Column.padding({ top: 10 });
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.debugLine("entry/src/main/ets/pages/StudyPage.ets(650:9)", "entry");
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(651:11)", "entry");
            Column.width(86);
            Column.height(86);
            Column.backgroundColor(DesignTokens.glassSuccessBg);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(43);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831492, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
            SymbolGlyph.debugLine("entry/src/main/ets/pages/StudyPage.ets(658:11)", "entry");
            SymbolGlyph.fontSize(46);
            SymbolGlyph.fontColor([DesignTokens.success]);
        }, SymbolGlyph);
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('本组训练完成');
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(662:9)", "entry");
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('已完成 ' + (this.countAgain + this.countHard + this.countGood + this.countEasy).toString() +
                ' 个单词的复习评价，学习进度已同步。');
            Text.debugLine("entry/src/main/ets/pages/StudyPage.ets(666:9)", "entry");
            Text.fontSize(13);
            Text.lineHeight(20);
            Text.fontColor(DesignTokens.muted);
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(677:7)", "entry");
            Column.padding(18);
            Column.width('100%');
            Column.backgroundColor(DesignTokens.glassFill);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(DesignTokens.radiusLg);
            Column.shadow({ radius: 12, color: DesignTokens.shadow, offsetX: 0, offsetY: 4 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.debugLine("entry/src/main/ets/pages/StudyPage.ets(678:9)", "entry");
            Row.width('100%');
        }, Row);
        this.ResultCount.bind(this)('再来', this.countAgain, DesignTokens.ratingAgain);
        this.ResultCount.bind(this)('较难', this.countHard, DesignTokens.ratingHard);
        this.ResultCount.bind(this)('良好', this.countGood, DesignTokens.ratingGood);
        this.ResultCount.bind(this)('简单', this.countEasy, DesignTokens.ratingEasy);
        Row.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('再练一组');
            Button.debugLine("entry/src/main/ets/pages/StudyPage.ets(694:7)", "entry");
            Button.width('100%');
            Button.height(50);
            Button.fontSize(15);
            Button.fontWeight(FontWeight.Bold);
            Button.fontColor(DesignTokens.onPrimary);
            Button.backgroundColor(DesignTokens.glassAccent);
            Button.backgroundBlurStyle(DesignTokens.glassBlur);
            Button.border({ width: 1, color: DesignTokens.glassBorder });
            Button.borderRadius(DesignTokens.radiusPill);
            Button.onClick(() => { this.restartSession(); });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('返回训练模式');
            Button.debugLine("entry/src/main/ets/pages/StudyPage.ets(706:7)", "entry");
            Button.width('100%');
            Button.height(48);
            Button.fontSize(14);
            Button.fontWeight(FontWeight.Medium);
            Button.fontColor(DesignTokens.forest);
            Button.backgroundColor(DesignTokens.glassFillSoft);
            Button.backgroundBlurStyle(DesignTokens.glassBlur);
            Button.border({ width: 1, color: DesignTokens.glassBorder });
            Button.borderRadius(DesignTokens.radiusPill);
            Button.onClick(() => { this.backToSetup(); });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/StudyPage.ets(718:7)", "entry");
        }, Blank);
        Blank.pop();
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/StudyPage.ets(726:5)", "entry");
            Column.width('100%');
            Column.height('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.sessionActive) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.SessionView.bind(this)();
                });
            }
            else if (this.sessionFinished) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.FinishedView.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.SetupView.bind(this)();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
