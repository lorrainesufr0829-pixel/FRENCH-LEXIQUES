if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface StatisticsPage_Params {
    progress?: StudyProgress;
    totalWords?: number;
    days?: RexiqueDayActivity[];
    loading?: boolean;
    errorMessage?: string;
}
import { DesignTokens } from "@bundle:com.rexique.app/entry/ets/constants/DesignTokens";
import { SupabaseDataService } from "@bundle:com.rexique.app/entry/ets/services/SupabaseDataService";
import type { ReviewState } from "@bundle:com.rexique.app/entry/ets/services/SupabaseDataService";
import type { StudyProgress } from '../models/Vocabulary';
import { DateUtils } from "@bundle:com.rexique.app/entry/ets/utils/DateUtils";
import { UiPageHeader, UiProgressRing, UiStatTile, UiStatusView } from "@bundle:com.rexique.app/entry/ets/components/UiKit";
interface RexiqueDayActivity {
    key: string;
    label: string;
    count: number;
}
export class StatisticsPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__progress = new ObservedPropertyObjectPU({
            learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20
        }, this, "progress");
        this.__totalWords = new ObservedPropertySimplePU(0, this, "totalWords");
        this.__days = new ObservedPropertyObjectPU([], this, "days");
        this.__loading = new ObservedPropertySimplePU(true, this, "loading");
        this.__errorMessage = new ObservedPropertySimplePU('', this, "errorMessage");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: StatisticsPage_Params) {
        if (params.progress !== undefined) {
            this.progress = params.progress;
        }
        if (params.totalWords !== undefined) {
            this.totalWords = params.totalWords;
        }
        if (params.days !== undefined) {
            this.days = params.days;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.errorMessage !== undefined) {
            this.errorMessage = params.errorMessage;
        }
    }
    updateStateVars(params: StatisticsPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__progress.purgeDependencyOnElmtId(rmElmtId);
        this.__totalWords.purgeDependencyOnElmtId(rmElmtId);
        this.__days.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__errorMessage.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__progress.aboutToBeDeleted();
        this.__totalWords.aboutToBeDeleted();
        this.__days.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__errorMessage.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __progress: ObservedPropertyObjectPU<StudyProgress>;
    get progress() {
        return this.__progress.get();
    }
    set progress(newValue: StudyProgress) {
        this.__progress.set(newValue);
    }
    private __totalWords: ObservedPropertySimplePU<number>;
    get totalWords() {
        return this.__totalWords.get();
    }
    set totalWords(newValue: number) {
        this.__totalWords.set(newValue);
    }
    private __days: ObservedPropertyObjectPU<RexiqueDayActivity[]>;
    get days() {
        return this.__days.get();
    }
    set days(newValue: RexiqueDayActivity[]) {
        this.__days.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __errorMessage: ObservedPropertySimplePU<string>;
    get errorMessage() {
        return this.__errorMessage.get();
    }
    set errorMessage(newValue: string) {
        this.__errorMessage.set(newValue);
    }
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
        }
        catch (error) {
            this.errorMessage = error instanceof Error ? error.message : '学习统计加载失败。';
        }
        finally {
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
        if (this.progress.dailyGoal <= 0)
            return 0;
        return Math.min(100, this.progress.learnedToday / this.progress.dailyGoal * 100);
    }
    private maxDayCount(): number {
        let max = 0;
        this.days.forEach((day: RexiqueDayActivity) => {
            if (day.count > max)
                max = day.count;
        });
        return max;
    }
    private barHeight(count: number): number {
        const max = this.maxDayCount();
        if (count <= 0 || max <= 0)
            return 5;
        return Math.max(6, Math.round(count / max * 86));
    }
    private masteryPercent(): number {
        if (this.totalWords <= 0)
            return 0;
        return Math.min(100, Math.round(this.progress.masteredWords / this.totalWords * 100));
    }
    private StreakHero(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 10 });
            Column.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(99:5)", "entry");
            Column.padding(20);
            Column.width('100%');
            Column.borderRadius(DesignTokens.radiusLg);
            Column.backgroundColor(DesignTokens.glassAccent);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.shadow({ radius: 16, color: DesignTokens.shadow, offsetX: 0, offsetY: 7 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(100:7)", "entry");
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(101:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('连续学习');
            Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(102:11)", "entry");
            Text.fontSize(12);
            Text.fontColor(DesignTokens.onHeroMuted);
            Text.letterSpacing(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(106:11)", "entry");
            Row.alignItems(VerticalAlign.Bottom);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.progress.streak.toString());
            Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(107:13)", "entry");
            Text.fontSize(40);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.onHero);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('天');
            Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(111:13)", "entry");
            Text.fontSize(14);
            Text.fontColor(DesignTokens.onHeroMuted);
            Text.margin({ bottom: 10 });
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(121:9)", "entry");
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(122:11)", "entry");
            Column.width(62);
            Column.height(62);
            Column.backgroundColor(DesignTokens.glassFillSoft);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(31);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832660, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
            SymbolGlyph.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(129:11)", "entry");
            SymbolGlyph.fontSize(32);
            SymbolGlyph.fontColor([DesignTokens.gooseYellow]);
        }, SymbolGlyph);
        Stack.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('坚持是最好的记忆法，每一次复习都在加固记忆。');
            Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(137:7)", "entry");
            Text.fontSize(12);
            Text.fontColor(DesignTokens.onHeroMuted);
            Text.width('100%');
        }, Text);
        Text.pop();
        Column.pop();
    }
    private GoalCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 16 });
            Row.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(153:5)", "entry");
            Row.padding(18);
            Row.width('100%');
            Row.backgroundColor(DesignTokens.glassFillSoft);
            Row.backgroundBlurStyle(DesignTokens.glassBlur);
            Row.border({ width: 1, color: DesignTokens.glassBorder });
            Row.borderRadius(DesignTokens.radiusLg);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 8 });
            Column.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(154:7)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('每日目标');
            Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(155:9)", "entry");
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.progress.learnedToday.toString() + ' / ' + this.progress.dailyGoal.toString() + ' 个新词');
            Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(159:9)", "entry");
            Text.fontSize(12);
            Text.fontColor(DesignTokens.muted);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Progress.create({ value: this.dailyPercent(), total: 100 });
            Progress.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(162:9)", "entry");
            Progress.width('100%');
            Progress.height(7);
            Progress.color(DesignTokens.forest);
            Progress.backgroundColor(DesignTokens.glassTrack);
            Progress.borderRadius(4);
            Progress.style({ strokeWidth: 7 });
        }, Progress);
        Column.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiProgressRing(this, {
                        percent: this.dailyPercent(),
                        ringSize: 66,
                        ringColor: DesignTokens.forest,
                        ringTrack: DesignTokens.barTrack,
                        labelColor: DesignTokens.forestDeep
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StatisticsPage.ets", line: 173, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            percent: this.dailyPercent(),
                            ringSize: 66,
                            ringColor: DesignTokens.forest,
                            ringTrack: DesignTokens.barTrack,
                            labelColor: DesignTokens.forestDeep
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        percent: this.dailyPercent(),
                        ringSize: 66,
                        ringColor: DesignTokens.forest,
                        ringTrack: DesignTokens.barTrack,
                        labelColor: DesignTokens.forestDeep
                    });
                }
            }, { name: "UiProgressRing" });
        }
        Row.pop();
    }
    private WeekChart(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(192:5)", "entry");
            Column.padding(18);
            Column.width('100%');
            Column.backgroundColor(DesignTokens.glassFill);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(DesignTokens.radiusLg);
            Column.shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 3 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(193:7)", "entry");
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('近 7 天复习');
            Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(194:9)", "entry");
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.ink);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(198:9)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('共 ' + this.totalWeekReviews().toString() + ' 次');
            Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(199:9)", "entry");
            Text.fontSize(11);
            Text.fontColor(DesignTokens.muted);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(205:7)", "entry");
            Row.width('100%');
            Row.height(116);
            Row.justifyContent(FlexAlign.SpaceAround);
            Row.alignItems(VerticalAlign.Bottom);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const day = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 5 });
                    Column.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(207:11)", "entry");
                    Column.height(116);
                    Column.justifyContent(FlexAlign.End);
                    Column.alignItems(HorizontalAlign.Center);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(day.count > 0 ? day.count.toString() : '');
                    Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(208:13)", "entry");
                    Text.fontSize(10);
                    Text.fontColor(DesignTokens.forest);
                    Text.height(14);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(212:13)", "entry");
                    Column.width(18);
                    Column.height(this.barHeight(day.count));
                    Column.backgroundColor(day.count > 0 ? DesignTokens.forest : DesignTokens.glassTrack);
                    Column.borderRadius(6);
                }, Column);
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(day.label);
                    Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(217:13)", "entry");
                    Text.fontSize(10);
                    Text.fontColor(DesignTokens.muted);
                }, Text);
                Text.pop();
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, this.days, forEachItemGenFunction, (day: RexiqueDayActivity) => day.key, false, false);
        }, ForEach);
        ForEach.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('基于个人词库最近 7 天的复习记录统计');
            Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(231:7)", "entry");
            Text.fontSize(11);
            Text.fontColor(DesignTokens.muted);
            Text.width('100%');
        }, Text);
        Text.pop();
        Column.pop();
    }
    private totalWeekReviews(): number {
        let total = 0;
        this.days.forEach((day: RexiqueDayActivity) => {
            total += day.count;
        });
        return total;
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(254:5)", "entry");
            Scroll.scrollBar(BarState.Off);
            Scroll.width('100%');
            Scroll.height('100%');
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 16 });
            Column.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(255:7)", "entry");
            Column.padding({ left: 20, right: 20, top: 28, bottom: 18 });
            Column.width('100%');
        }, Column);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiPageHeader(this, {
                        title: '学习统计',
                        subtitle: '来自当前账户的真实学习记录。'
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StatisticsPage.ets", line: 256, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            title: '学习统计',
                            subtitle: '来自当前账户的真实学习记录。'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        title: '学习统计',
                        subtitle: '来自当前账户的真实学习记录。'
                    });
                }
            }, { name: "UiPageHeader" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.loading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatusView(this, { loading: true, loadingText: '正在整理学习记录…' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StatisticsPage.ets", line: 262, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        loading: true,
                                        loadingText: '正在整理学习记录…'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    loading: true, loadingText: '正在整理学习记录…'
                                });
                            }
                        }, { name: "UiStatusView" });
                    }
                });
            }
            else if (this.errorMessage) {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatusView(this, {
                                    errorMessage: this.errorMessage,
                                    onRetry: () => { this.loadProgress(); }
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StatisticsPage.ets", line: 264, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        errorMessage: this.errorMessage,
                                        onRetry: () => { this.loadProgress(); }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    errorMessage: this.errorMessage
                                });
                            }
                        }, { name: "UiStatusView" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.StreakHero.bind(this)();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 10 });
                        Row.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(271:11)", "entry");
                        Row.width('100%');
                    }, Row);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatTile(this, { title: '今日新学', value: this.progress.learnedToday.toString(), suffix: '词' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StatisticsPage.ets", line: 272, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: '今日新学',
                                        value: this.progress.learnedToday.toString(),
                                        suffix: '词'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    title: '今日新学', value: this.progress.learnedToday.toString(), suffix: '词'
                                });
                            }
                        }, { name: "UiStatTile" });
                    }
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatTile(this, { title: '今日复习', value: this.progress.reviewedToday.toString(), suffix: '词' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StatisticsPage.ets", line: 273, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: '今日复习',
                                        value: this.progress.reviewedToday.toString(),
                                        suffix: '词'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    title: '今日复习', value: this.progress.reviewedToday.toString(), suffix: '词'
                                });
                            }
                        }, { name: "UiStatTile" });
                    }
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 10 });
                        Row.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(277:11)", "entry");
                        Row.width('100%');
                    }, Row);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatTile(this, { title: '掌握词汇', value: this.progress.masteredWords.toString(), suffix: '词' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StatisticsPage.ets", line: 278, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: '掌握词汇',
                                        value: this.progress.masteredWords.toString(),
                                        suffix: '词'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    title: '掌握词汇', value: this.progress.masteredWords.toString(), suffix: '词'
                                });
                            }
                        }, { name: "UiStatTile" });
                    }
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatTile(this, { title: '词汇总量', value: this.totalWords.toString(), suffix: '词' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/StatisticsPage.ets", line: 279, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        title: '词汇总量',
                                        value: this.totalWords.toString(),
                                        suffix: '词'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    title: '词汇总量', value: this.totalWords.toString(), suffix: '词'
                                });
                            }
                        }, { name: "UiStatTile" });
                    }
                    Row.pop();
                    this.GoalCard.bind(this)();
                    this.WeekChart.bind(this)();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 8 });
                        Row.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(286:11)", "entry");
                        Row.padding({ left: 14, right: 14, top: 10, bottom: 10 });
                        Row.backgroundColor(DesignTokens.glassFillSoft);
                        Row.backgroundBlurStyle(DesignTokens.glassBlur);
                        Row.border({ width: 1, color: DesignTokens.glassBorder });
                        Row.borderRadius(DesignTokens.radiusPill);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125832261, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
                        SymbolGlyph.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(287:13)", "entry");
                        SymbolGlyph.fontSize(14);
                        SymbolGlyph.fontColor([DesignTokens.lake]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('个人词库掌握率 ' + this.masteryPercent().toString() + '%');
                        Text.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(290:13)", "entry");
                        Text.fontSize(12);
                        Text.fontColor(DesignTokens.inkSecondary);
                    }, Text);
                    Text.pop();
                    Row.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/StatisticsPage.ets(301:9)", "entry");
        }, Blank);
        Blank.pop();
        Column.pop();
        Scroll.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
