if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface HomePage_Params {
    progress?: StudyProgress;
    loading?: boolean;
    errorMessage?: string;
    statusBarHeight?: number;
    gestureBarHeight?: number;
    tabBarHeight?: number;
    onStartStudy?: () => void;
}
import window from "@ohos:window";
import { DesignTokens } from "@bundle:com.rexique.app/entry/ets/constants/DesignTokens";
import { SupabaseDataService } from "@bundle:com.rexique.app/entry/ets/services/SupabaseDataService";
import type { StudyProgress } from '../models/Vocabulary';
import { UiProgressRing, UiStatTile, UiStatusView } from "@bundle:com.rexique.app/entry/ets/components/UiKit";
export class HomePage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__progress = new ObservedPropertyObjectPU({
            learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20
        }, this, "progress");
        this.__loading = new ObservedPropertySimplePU(true, this, "loading");
        this.__errorMessage = new ObservedPropertySimplePU('', this, "errorMessage");
        this.__statusBarHeight = new ObservedPropertySimplePU(0, this, "statusBarHeight");
        this.__gestureBarHeight = new ObservedPropertySimplePU(0, this, "gestureBarHeight");
        this.tabBarHeight = 62;
        this.onStartStudy = () => { };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: HomePage_Params) {
        if (params.progress !== undefined) {
            this.progress = params.progress;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.errorMessage !== undefined) {
            this.errorMessage = params.errorMessage;
        }
        if (params.statusBarHeight !== undefined) {
            this.statusBarHeight = params.statusBarHeight;
        }
        if (params.gestureBarHeight !== undefined) {
            this.gestureBarHeight = params.gestureBarHeight;
        }
        if (params.tabBarHeight !== undefined) {
            this.tabBarHeight = params.tabBarHeight;
        }
        if (params.onStartStudy !== undefined) {
            this.onStartStudy = params.onStartStudy;
        }
    }
    updateStateVars(params: HomePage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__progress.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__errorMessage.purgeDependencyOnElmtId(rmElmtId);
        this.__statusBarHeight.purgeDependencyOnElmtId(rmElmtId);
        this.__gestureBarHeight.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__progress.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__errorMessage.aboutToBeDeleted();
        this.__statusBarHeight.aboutToBeDeleted();
        this.__gestureBarHeight.aboutToBeDeleted();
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
    private __statusBarHeight: ObservedPropertySimplePU<number>;
    get statusBarHeight() {
        return this.__statusBarHeight.get();
    }
    set statusBarHeight(newValue: number) {
        this.__statusBarHeight.set(newValue);
    }
    private __gestureBarHeight: ObservedPropertySimplePU<number>;
    get gestureBarHeight() {
        return this.__gestureBarHeight.get();
    }
    set gestureBarHeight(newValue: number) {
        this.__gestureBarHeight.set(newValue);
    }
    private tabBarHeight: number;
    private onStartStudy: () => void;
    async aboutToAppear(): Promise<void> {
        await this.updateSafeAreaInsets();
        await this.loadProgress();
    }
    private async updateSafeAreaInsets(): Promise<void> {
        try {
            const mainWindow: window.Window = await window.getLastWindow(getContext(this));
            const systemAvoid: window.AvoidArea = mainWindow.getWindowAvoidArea(window.AvoidAreaType.TYPE_SYSTEM);
            const gestureAvoid: window.AvoidArea = mainWindow.getWindowAvoidArea(window.AvoidAreaType.TYPE_NAVIGATION_INDICATOR);
            this.statusBarHeight = px2vp(systemAvoid.topRect.height);
            this.gestureBarHeight = px2vp(gestureAvoid.bottomRect.height);
        }
        catch (error) {
            console.error('Rexique safe area read failed: ' + String(error));
        }
    }
    private scrollTopPadding(): number {
        return 28 + this.statusBarHeight;
    }
    private scrollBottomPadding(): number {
        return 28 + this.tabBarHeight + this.gestureBarHeight;
    }
    private async loadProgress(): Promise<void> {
        this.loading = true;
        this.errorMessage = '';
        try {
            this.progress = await SupabaseDataService.getProgress();
        }
        catch (error) {
            this.errorMessage = error instanceof Error ? error.message : '学习进度暂时无法同步。';
        }
        finally {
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
        if (this.progress.dailyGoal <= 0)
            return 0;
        return Math.min(100, this.progress.learnedToday / this.progress.dailyGoal * 100);
    }
    private goalMessage(): string {
        if (this.progress.learnedToday >= this.progress.dailyGoal && this.progress.dailyGoal > 0) {
            return '今日目标已达成，继续保持这份节奏。';
        }
        const remain = this.progress.dailyGoal - this.progress.learnedToday;
        return '再掌握 ' + remain.toString() + ' 个新词，就完成今天的目标。';
    }
    private HeroCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.TopStart });
            Stack.debugLine("entry/src/main/ets/pages/HomePage.ets(79:5)", "entry");
            Stack.width('100%');
            Stack.borderRadius(DesignTokens.radiusLg);
            Stack.clip(true);
            Stack.backgroundBlurStyle(DesignTokens.glassBlur);
            Stack.border({ width: 1, color: DesignTokens.glassBorder });
            Stack.shadow({ radius: 18, color: DesignTokens.shadow, offsetX: 0, offsetY: 8 });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.debugLine("entry/src/main/ets/pages/HomePage.ets(80:7)", "entry");
            Stack.width('100%');
            Stack.height('100%');
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(81:9)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.linearGradient({
                angle: 180,
                colors: [
                    [DesignTokens.heroGlassPearl, 0],
                    [DesignTokens.heroGlassGoldFoil, 0.14],
                    [DesignTokens.heroGlassBeigeGold, 0.36],
                    [DesignTokens.heroGlassGoldBrown, 0.78],
                    [DesignTokens.heroGlassGoldBrown, 1]
                ]
            });
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(95:9)", "entry");
            Column.width(260);
            Column.height(210);
            Column.borderRadius(140);
            Column.backgroundColor(DesignTokens.heroPearl);
            Column.opacity(0.92);
            Column.blur(58);
            Column.position({ x: -72, y: -104 });
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(104:9)", "entry");
            Column.width(210);
            Column.height(180);
            Column.borderRadius(120);
            Column.backgroundColor(DesignTokens.heroGoldFoil);
            Column.opacity(0.85);
            Column.blur(54);
            Column.position({ x: 182, y: -84 });
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(113:9)", "entry");
            Column.width(230);
            Column.height(220);
            Column.borderRadius(130);
            Column.backgroundColor(DesignTokens.heroMistPink);
            Column.opacity(0.62);
            Column.blur(64);
            Column.position({ x: -78, y: 72 });
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(122:9)", "entry");
            Column.width(260);
            Column.height(220);
            Column.borderRadius(130);
            Column.backgroundColor(DesignTokens.heroBeigeGold);
            Column.opacity(0.66);
            Column.blur(68);
            Column.position({ x: 152, y: 84 });
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(131:9)", "entry");
            Column.width(360);
            Column.height(170);
            Column.borderRadius(110);
            Column.backgroundColor(DesignTokens.heroBeigeGold);
            Column.opacity(0.32);
            Column.blur(76);
            Column.position({ x: -12, y: 150 });
        }, Column);
        Column.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(143:7)", "entry");
            Column.padding(20);
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/HomePage.ets(144:9)", "entry");
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(145:11)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.debugLine("entry/src/main/ets/pages/HomePage.ets(146:13)", "entry");
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831497, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
            SymbolGlyph.debugLine("entry/src/main/ets/pages/HomePage.ets(147:15)", "entry");
            SymbolGlyph.fontSize(15);
            SymbolGlyph.fontColor([DesignTokens.heroGoldBrown]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('今日学习');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(150:15)", "entry");
            Text.fontSize(12);
            Text.fontColor(DesignTokens.heroGoldBrownMuted);
            Text.letterSpacing(1);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.debugLine("entry/src/main/ets/pages/HomePage.ets(155:13)", "entry");
            Row.alignItems(VerticalAlign.Bottom);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.progress.learnedToday.toString());
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(156:15)", "entry");
            Text.fontSize(38);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.heroGoldBrown);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('/ ' + this.progress.dailyGoal.toString() + ' 个新词');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(160:15)", "entry");
            Text.fontSize(13);
            Text.fontColor(DesignTokens.heroGoldBrownMuted);
            Text.margin({ bottom: 8 });
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiProgressRing(this, {
                        percent: this.dailyPercent(),
                        ringSize: 78,
                        ringColor: DesignTokens.heroGoldBrown,
                        ringTrack: DesignTokens.heroTrack,
                        labelColor: DesignTokens.heroGoldBrown
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HomePage.ets", line: 170, col: 11 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            percent: this.dailyPercent(),
                            ringSize: 78,
                            ringColor: DesignTokens.heroGoldBrown,
                            ringTrack: DesignTokens.heroTrack,
                            labelColor: DesignTokens.heroGoldBrown
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        percent: this.dailyPercent(),
                        ringSize: 78,
                        ringColor: DesignTokens.heroGoldBrown,
                        ringTrack: DesignTokens.heroTrack,
                        labelColor: DesignTokens.heroGoldBrown
                    });
                }
            }, { name: "UiProgressRing" });
        }
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Progress.create({ value: this.dailyPercent(), total: 100 });
            Progress.debugLine("entry/src/main/ets/pages/HomePage.ets(181:9)", "entry");
            Progress.width('100%');
            Progress.height(8);
            Progress.color(DesignTokens.heroGoldFoil);
            Progress.backgroundColor(DesignTokens.heroTrack);
            Progress.borderRadius(4);
            Progress.style({ strokeWidth: 8 });
        }, Progress);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.debugLine("entry/src/main/ets/pages/HomePage.ets(189:9)", "entry");
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.debugLine("entry/src/main/ets/pages/HomePage.ets(190:11)", "entry");
            Row.padding({ left: 10, right: 10, top: 6, bottom: 6 });
            Row.backgroundColor(DesignTokens.heroChipBg);
            Row.borderRadius(DesignTokens.radiusPill);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832660, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
            SymbolGlyph.debugLine("entry/src/main/ets/pages/HomePage.ets(191:13)", "entry");
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([DesignTokens.heroGoldFoil]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('连续 ' + this.progress.streak.toString() + ' 天');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(194:13)", "entry");
            Text.fontSize(11);
            Text.fontColor(DesignTokens.heroOnDark);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.debugLine("entry/src/main/ets/pages/HomePage.ets(202:11)", "entry");
            Row.padding({ left: 10, right: 10, top: 6, bottom: 6 });
            Row.backgroundColor(DesignTokens.heroChipBg);
            Row.borderRadius(DesignTokens.radiusPill);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831838, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
            SymbolGlyph.debugLine("entry/src/main/ets/pages/HomePage.ets(203:13)", "entry");
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([DesignTokens.heroOnDarkMuted]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('今日复习 ' + this.progress.reviewedToday.toString() + ' 词');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(206:13)", "entry");
            Text.fontSize(11);
            Text.fontColor(DesignTokens.heroOnDark);
        }, Text);
        Text.pop();
        Row.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.goalMessage());
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(216:9)", "entry");
            Text.fontSize(12);
            Text.fontColor(DesignTokens.heroOnDark);
            Text.width('100%');
        }, Text);
        Text.pop();
        Column.pop();
        Stack.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/HomePage.ets(233:5)", "entry");
            Scroll.scrollBar(BarState.Off);
            Scroll.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
            Scroll.width('100%');
            Scroll.height('100%');
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 20 });
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(234:7)", "entry");
            Column.padding({
                left: 20,
                right: 20,
                top: this.scrollTopPadding(),
                bottom: this.scrollBottomPadding()
            });
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/HomePage.ets(235:9)", "entry");
            Row.width('100%');
            Row.alignItems(VerticalAlign.Top);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(236:11)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('BONJOUR !');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(237:13)", "entry");
            Text.fontSize(11);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.lake);
            Text.letterSpacing(2);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('今天，继续积累你的法语。');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(242:13)", "entry");
            Text.fontSize(24);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
            Text.textShadow({ radius: 12, color: '#D9FFFFFF', offsetX: 0, offsetY: 2 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.todayLabel());
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(247:13)", "entry");
            Text.fontSize(12);
            Text.fontColor(DesignTokens.muted);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.debugLine("entry/src/main/ets/pages/HomePage.ets(254:13)", "entry");
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/HomePage.ets(255:13)", "entry");
            Column.width(52);
            Column.height(52);
            Column.backgroundColor(DesignTokens.glassFillSoft);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(26);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777257, "type": 20000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
            Image.debugLine("entry/src/main/ets/pages/HomePage.ets(262:13)", "entry");
            Image.width(40);
            Image.height(40);
            Image.objectFit(ImageFit.Contain);
        }, Image);
        Stack.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.loading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatusView(this, { loading: true, loadingText: '正在同步今日学习进度…' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HomePage.ets", line: 272, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        loading: true,
                                        loadingText: '正在同步今日学习进度…'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    loading: true, loadingText: '正在同步今日学习进度…'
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
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HomePage.ets", line: 274, col: 11 });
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
                    this.HeroCard.bind(this)();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 10 });
                        Row.debugLine("entry/src/main/ets/pages/HomePage.ets(281:11)", "entry");
                        Row.width('100%');
                    }, Row);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatTile(this, {
                                    title: '今日复习',
                                    value: this.progress.reviewedToday.toString(),
                                    suffix: '词'
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HomePage.ets", line: 282, col: 13 });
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
                                    title: '今日复习',
                                    value: this.progress.reviewedToday.toString(),
                                    suffix: '词'
                                });
                            }
                        }, { name: "UiStatTile" });
                    }
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatTile(this, {
                                    title: '掌握词汇',
                                    value: this.progress.masteredWords.toString(),
                                    suffix: '词'
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HomePage.ets", line: 287, col: 13 });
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
                                    title: '掌握词汇',
                                    value: this.progress.masteredWords.toString(),
                                    suffix: '词'
                                });
                            }
                        }, { name: "UiStatTile" });
                    }
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 12 });
                        Column.debugLine("entry/src/main/ets/pages/HomePage.ets(295:11)", "entry");
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/HomePage.ets(296:13)", "entry");
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('快速开始');
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(297:15)", "entry");
                        Text.fontSize(16);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(DesignTokens.ink);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                        Blank.debugLine("entry/src/main/ets/pages/HomePage.ets(301:15)", "entry");
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('每日推荐');
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(302:15)", "entry");
                        Text.fontSize(11);
                        Text.fontColor(DesignTokens.lake);
                    }, Text);
                    Text.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 14 });
                        Column.debugLine("entry/src/main/ets/pages/HomePage.ets(308:13)", "entry");
                        Column.padding(16);
                        Column.width('100%');
                        Column.backgroundColor(DesignTokens.glassFill);
                        Column.backgroundBlurStyle(DesignTokens.glassBlur);
                        Column.border({ width: 1, color: DesignTokens.glassBorder });
                        Column.borderRadius(DesignTokens.radiusLg);
                        Column.shadow({ radius: 12, color: DesignTokens.shadow, offsetX: 0, offsetY: 4 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 12 });
                        Row.debugLine("entry/src/main/ets/pages/HomePage.ets(309:15)", "entry");
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Stack.create({ alignContent: Alignment.Center });
                        Stack.debugLine("entry/src/main/ets/pages/HomePage.ets(310:17)", "entry");
                    }, Stack);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/HomePage.ets(311:19)", "entry");
                        Column.width(54);
                        Column.height(54);
                        Column.backgroundColor(DesignTokens.glassFillSoft);
                        Column.backgroundBlurStyle(DesignTokens.glassBlur);
                        Column.border({ width: 1, color: DesignTokens.glassBorder });
                        Column.borderRadius(18);
                    }, Column);
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create({ "id": 16777257, "type": 20000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
                        Image.debugLine("entry/src/main/ets/pages/HomePage.ets(318:19)", "entry");
                        Image.width(40);
                        Image.height(40);
                        Image.objectFit(ImageFit.Contain);
                    }, Image);
                    Stack.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 4 });
                        Column.debugLine("entry/src/main/ets/pages/HomePage.ets(323:17)", "entry");
                        Column.alignItems(HorizontalAlign.Start);
                        Column.layoutWeight(1);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('进入今日训练');
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(324:19)", "entry");
                        Text.fontSize(17);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(DesignTokens.forestDeep);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('新词、到期复习与薄弱词汇，一次练完');
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(328:19)", "entry");
                        Text.fontSize(12);
                        Text.fontColor(DesignTokens.muted);
                        Text.lineHeight(18);
                    }, Text);
                    Text.pop();
                    Column.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithChild();
                        Button.debugLine("entry/src/main/ets/pages/HomePage.ets(338:15)", "entry");
                        Button.width('100%');
                        Button.height(48);
                        Button.backgroundColor(DesignTokens.glassAccent);
                        Button.backgroundBlurStyle(DesignTokens.glassBlur);
                        Button.border({ width: 1, color: DesignTokens.glassBorder });
                        Button.borderRadius(DesignTokens.radiusPill);
                        Button.stateEffect(true);
                        Button.onClick(() => { this.onStartStudy(); });
                    }, Button);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 6 });
                        Row.debugLine("entry/src/main/ets/pages/HomePage.ets(339:17)", "entry");
                        Row.justifyContent(FlexAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831175, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
                        SymbolGlyph.debugLine("entry/src/main/ets/pages/HomePage.ets(340:19)", "entry");
                        SymbolGlyph.fontSize(15);
                        SymbolGlyph.fontColor([DesignTokens.onPrimary]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('开始训练');
                        Text.debugLine("entry/src/main/ets/pages/HomePage.ets(343:19)", "entry");
                        Text.fontSize(15);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(DesignTokens.onPrimary);
                    }, Text);
                    Text.pop();
                    Row.pop();
                    Button.pop();
                    Column.pop();
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Rexique · apprendre chaque jour');
            Text.debugLine("entry/src/main/ets/pages/HomePage.ets(370:9)", "entry");
            Text.fontSize(11);
            Text.fontColor(DesignTokens.muted);
            Text.width('100%');
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        Column.pop();
        Scroll.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
