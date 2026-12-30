if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface UiSectionLabel_Params {
    label?: string;
}
interface UiProgressRing_Params {
    percent?: number;
    ringSize?: number;
    ringColor?: Resource;
    ringTrack?: Resource;
    labelColor?: Resource;
}
interface UiStatTile_Params {
    title?: string;
    value?: string;
    suffix?: string;
}
interface UiStatusView_Params {
    loading?: boolean;
    loadingText?: string;
    errorMessage?: string;
    emptyIcon?: Resource;
    emptyTitle?: string;
    emptyBody?: string;
    onRetry?: () => void;
}
interface UiNotice_Params {
    message?: string;
    tone?: string;
}
interface UiSegmentedControl_Params {
    options?: UiSegmentOption[];
    selectedKey?: string;
    onSelect?: (key: string) => void;
}
interface UiPageHeader_Params {
    title?: string;
    subtitle?: string;
}
import { DesignTokens } from "@bundle:com.rexique.app/entry/ets/constants/DesignTokens";
export interface UiSegmentOption {
    key: string;
    label: string;
}
function bareDefaultBuilder(parent = null) { }
export class UiPageHeader extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__title = new SynchedPropertySimpleOneWayPU(params.title, this, "title");
        this.__subtitle = new SynchedPropertySimpleOneWayPU(params.subtitle, this, "subtitle");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: UiPageHeader_Params) {
        if (params.title === undefined) {
            this.__title.set('');
        }
        if (params.subtitle === undefined) {
            this.__subtitle.set('');
        }
    }
    updateStateVars(params: UiPageHeader_Params) {
        this.__title.reset(params.title);
        this.__subtitle.reset(params.subtitle);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__title.purgeDependencyOnElmtId(rmElmtId);
        this.__subtitle.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__title.aboutToBeDeleted();
        this.__subtitle.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __title: SynchedPropertySimpleOneWayPU<string>;
    get title() {
        return this.__title.get();
    }
    set title(newValue: string) {
        this.__title.set(newValue);
    }
    private __subtitle: SynchedPropertySimpleOneWayPU<string>;
    get subtitle() {
        return this.__subtitle.get();
    }
    set subtitle(newValue: string) {
        this.__subtitle.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.debugLine("entry/src/main/ets/components/UiKit.ets(17:5)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.title);
            Text.debugLine("entry/src/main/ets/components/UiKit.ets(18:7)", "entry");
            Text.fontSize(26);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
            Text.letterSpacing(0.3);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.subtitle) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.subtitle);
                        Text.debugLine("entry/src/main/ets/components/UiKit.ets(24:9)", "entry");
                        Text.fontSize(13);
                        Text.fontColor(DesignTokens.muted);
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
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
export class UiSegmentedControl extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__options = new SynchedPropertyObjectOneWayPU(params.options, this, "options");
        this.__selectedKey = new SynchedPropertySimpleOneWayPU(params.selectedKey, this, "selectedKey");
        this.onSelect = (_key: string) => { };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: UiSegmentedControl_Params) {
        if (params.options === undefined) {
            this.__options.set([]);
        }
        if (params.selectedKey === undefined) {
            this.__selectedKey.set('');
        }
        if (params.onSelect !== undefined) {
            this.onSelect = params.onSelect;
        }
    }
    updateStateVars(params: UiSegmentedControl_Params) {
        this.__options.reset(params.options);
        this.__selectedKey.reset(params.selectedKey);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__options.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedKey.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__options.aboutToBeDeleted();
        this.__selectedKey.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __options: SynchedPropertySimpleOneWayPU<UiSegmentOption[]>;
    get options() {
        return this.__options.get();
    }
    set options(newValue: UiSegmentOption[]) {
        this.__options.set(newValue);
    }
    private __selectedKey: SynchedPropertySimpleOneWayPU<string>;
    get selectedKey() {
        return this.__selectedKey.get();
    }
    set selectedKey(newValue: string) {
        this.__selectedKey.set(newValue);
    }
    private onSelect: (key: string) => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/components/UiKit.ets(41:5)", "entry");
            Row.padding(4);
            Row.backgroundColor(DesignTokens.glassFillSoft);
            Row.backgroundBlurStyle(DesignTokens.glassBlur);
            Row.border({ width: 1, color: DesignTokens.glassBorder });
            Row.borderRadius(DesignTokens.radiusPill);
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const option = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(option.label);
                    Text.debugLine("entry/src/main/ets/components/UiKit.ets(43:9)", "entry");
                    Text.fontSize(13);
                    Text.fontWeight(this.selectedKey === option.key ? FontWeight.Bold : FontWeight.Medium);
                    Text.fontColor(this.selectedKey === option.key ? DesignTokens.onPrimary : DesignTokens.inkSecondary);
                    Text.textAlign(TextAlign.Center);
                    Text.height(36);
                    Text.layoutWeight(1);
                    Text.backgroundColor(this.selectedKey === option.key ? DesignTokens.glassAccent : Color.Transparent);
                    Text.backgroundBlurStyle(this.selectedKey === option.key ? DesignTokens.glassBlur : BlurStyle.NONE);
                    Text.border({ width: this.selectedKey === option.key ? 1 : 0, color: DesignTokens.glassBorder });
                    Text.borderRadius(DesignTokens.radiusPill);
                    Text.onClick(() => { this.onSelect(option.key); });
                }, Text);
                Text.pop();
            };
            this.forEachUpdateFunction(elmtId, this.options, forEachItemGenFunction, (option: UiSegmentOption) => option.key, false, false);
        }, ForEach);
        ForEach.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
export class UiNotice extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__message = new SynchedPropertySimpleOneWayPU(params.message, this, "message");
        this.__tone = new SynchedPropertySimpleOneWayPU(params.tone, this, "tone");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: UiNotice_Params) {
        if (params.message === undefined) {
            this.__message.set('');
        }
        if (params.tone === undefined) {
            this.__tone.set('success');
        }
    }
    updateStateVars(params: UiNotice_Params) {
        this.__message.reset(params.message);
        this.__tone.reset(params.tone);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__message.purgeDependencyOnElmtId(rmElmtId);
        this.__tone.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__message.aboutToBeDeleted();
        this.__tone.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __message: SynchedPropertySimpleOneWayPU<string>;
    get message() {
        return this.__message.get();
    }
    set message(newValue: string) {
        this.__message.set(newValue);
    }
    private __tone: SynchedPropertySimpleOneWayPU<string>;
    get tone() {
        return this.__tone.get();
    }
    set tone(newValue: string) {
        this.__tone.set(newValue);
    }
    private toneColor(): Resource {
        if (this.tone === 'error')
            return DesignTokens.error;
        if (this.tone === 'info')
            return DesignTokens.info;
        if (this.tone === 'warning')
            return DesignTokens.warning;
        return DesignTokens.success;
    }
    private toneBackground(): string {
        if (this.tone === 'error')
            return DesignTokens.glassErrorBg;
        if (this.tone === 'info')
            return DesignTokens.glassInfoBg;
        if (this.tone === 'warning')
            return DesignTokens.glassWarningBg;
        return DesignTokens.glassSuccessBg;
    }
    private toneIcon(): Resource {
        if (this.tone === 'error')
            return { "id": 125832651, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" };
        if (this.tone === 'info')
            return { "id": 125832647, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" };
        if (this.tone === 'warning')
            return { "id": 125832995, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" };
        return { "id": 125831492, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" };
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.message) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 8 });
                        Row.debugLine("entry/src/main/ets/components/UiKit.ets(94:7)", "entry");
                        Row.padding({ left: 12, right: 12, top: 10, bottom: 10 });
                        Row.backgroundColor(this.toneBackground());
                        Row.backgroundBlurStyle(DesignTokens.glassBlur);
                        Row.border({ width: 1, color: DesignTokens.glassBorder });
                        Row.borderRadius(DesignTokens.radiusSm);
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create(this.toneIcon());
                        SymbolGlyph.debugLine("entry/src/main/ets/components/UiKit.ets(95:9)", "entry");
                        SymbolGlyph.fontSize(16);
                        SymbolGlyph.fontColor([this.toneColor()]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.message);
                        Text.debugLine("entry/src/main/ets/components/UiKit.ets(98:9)", "entry");
                        Text.fontSize(12);
                        Text.fontColor(this.toneColor());
                        Text.lineHeight(18);
                        Text.layoutWeight(1);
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
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
export class UiStatusView extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__loading = new SynchedPropertySimpleOneWayPU(params.loading, this, "loading");
        this.__loadingText = new SynchedPropertySimpleOneWayPU(params.loadingText, this, "loadingText");
        this.__errorMessage = new SynchedPropertySimpleOneWayPU(params.errorMessage, this, "errorMessage");
        this.__emptyIcon = new SynchedPropertyObjectOneWayPU(params.emptyIcon, this, "emptyIcon");
        this.__emptyTitle = new SynchedPropertySimpleOneWayPU(params.emptyTitle, this, "emptyTitle");
        this.__emptyBody = new SynchedPropertySimpleOneWayPU(params.emptyBody, this, "emptyBody");
        this.onRetry = () => { };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: UiStatusView_Params) {
        if (params.loading === undefined) {
            this.__loading.set(false);
        }
        if (params.loadingText === undefined) {
            this.__loadingText.set('正在同步数据…');
        }
        if (params.errorMessage === undefined) {
            this.__errorMessage.set('');
        }
        if (params.emptyIcon === undefined) {
            this.__emptyIcon.set({ "id": 125832627, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
        }
        if (params.emptyTitle === undefined) {
            this.__emptyTitle.set('');
        }
        if (params.emptyBody === undefined) {
            this.__emptyBody.set('');
        }
        if (params.onRetry !== undefined) {
            this.onRetry = params.onRetry;
        }
    }
    updateStateVars(params: UiStatusView_Params) {
        this.__loading.reset(params.loading);
        this.__loadingText.reset(params.loadingText);
        this.__errorMessage.reset(params.errorMessage);
        this.__emptyIcon.reset(params.emptyIcon);
        this.__emptyTitle.reset(params.emptyTitle);
        this.__emptyBody.reset(params.emptyBody);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__loadingText.purgeDependencyOnElmtId(rmElmtId);
        this.__errorMessage.purgeDependencyOnElmtId(rmElmtId);
        this.__emptyIcon.purgeDependencyOnElmtId(rmElmtId);
        this.__emptyTitle.purgeDependencyOnElmtId(rmElmtId);
        this.__emptyBody.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__loading.aboutToBeDeleted();
        this.__loadingText.aboutToBeDeleted();
        this.__errorMessage.aboutToBeDeleted();
        this.__emptyIcon.aboutToBeDeleted();
        this.__emptyTitle.aboutToBeDeleted();
        this.__emptyBody.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __loading: SynchedPropertySimpleOneWayPU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __loadingText: SynchedPropertySimpleOneWayPU<string>;
    get loadingText() {
        return this.__loadingText.get();
    }
    set loadingText(newValue: string) {
        this.__loadingText.set(newValue);
    }
    private __errorMessage: SynchedPropertySimpleOneWayPU<string>;
    get errorMessage() {
        return this.__errorMessage.get();
    }
    set errorMessage(newValue: string) {
        this.__errorMessage.set(newValue);
    }
    private __emptyIcon: SynchedPropertySimpleOneWayPU<Resource>;
    get emptyIcon() {
        return this.__emptyIcon.get();
    }
    set emptyIcon(newValue: Resource) {
        this.__emptyIcon.set(newValue);
    }
    private __emptyTitle: SynchedPropertySimpleOneWayPU<string>;
    get emptyTitle() {
        return this.__emptyTitle.get();
    }
    set emptyTitle(newValue: string) {
        this.__emptyTitle.set(newValue);
    }
    private __emptyBody: SynchedPropertySimpleOneWayPU<string>;
    get emptyBody() {
        return this.__emptyBody.get();
    }
    set emptyBody(newValue: string) {
        this.__emptyBody.set(newValue);
    }
    private onRetry: () => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/UiKit.ets(125:5)", "entry");
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.loading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 12 });
                        Column.debugLine("entry/src/main/ets/components/UiKit.ets(127:9)", "entry");
                        Column.justifyContent(FlexAlign.Center);
                        Column.padding({ top: 36, bottom: 36 });
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.debugLine("entry/src/main/ets/components/UiKit.ets(128:11)", "entry");
                        LoadingProgress.width(34);
                        LoadingProgress.height(34);
                        LoadingProgress.color(DesignTokens.forest);
                    }, LoadingProgress);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.loadingText);
                        Text.debugLine("entry/src/main/ets/components/UiKit.ets(132:11)", "entry");
                        Text.fontSize(13);
                        Text.fontColor(DesignTokens.muted);
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else if (this.errorMessage) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 10 });
                        Column.debugLine("entry/src/main/ets/components/UiKit.ets(140:9)", "entry");
                        Column.padding(22);
                        Column.backgroundColor(DesignTokens.glassErrorBg);
                        Column.backgroundBlurStyle(DesignTokens.glassBlur);
                        Column.border({ width: 1, color: DesignTokens.glassBorder });
                        Column.borderRadius(DesignTokens.radiusMd);
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125832995, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
                        SymbolGlyph.debugLine("entry/src/main/ets/components/UiKit.ets(141:11)", "entry");
                        SymbolGlyph.fontSize(30);
                        SymbolGlyph.fontColor([DesignTokens.error]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.errorMessage);
                        Text.debugLine("entry/src/main/ets/components/UiKit.ets(144:11)", "entry");
                        Text.fontSize(13);
                        Text.lineHeight(20);
                        Text.fontColor(DesignTokens.inkSecondary);
                        Text.textAlign(TextAlign.Center);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('重新加载');
                        Button.debugLine("entry/src/main/ets/components/UiKit.ets(149:11)", "entry");
                        Button.height(40);
                        Button.fontSize(13);
                        Button.fontColor(DesignTokens.onPrimary);
                        Button.backgroundColor(DesignTokens.glassAccent);
                        Button.backgroundBlurStyle(DesignTokens.glassBlur);
                        Button.border({ width: 1, color: DesignTokens.glassBorder });
                        Button.borderRadius(DesignTokens.radiusPill);
                        Button.padding({ left: 22, right: 22 });
                        Button.onClick(() => { this.onRetry(); });
                    }, Button);
                    Button.pop();
                    Column.pop();
                });
            }
            else if (this.emptyTitle) {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 8 });
                        Column.debugLine("entry/src/main/ets/components/UiKit.ets(167:9)", "entry");
                        Column.padding({ left: 22, right: 22, top: 26, bottom: 26 });
                        Column.backgroundColor(DesignTokens.glassFillSoft);
                        Column.backgroundBlurStyle(DesignTokens.glassBlur);
                        Column.border({ width: 1, color: DesignTokens.glassBorder });
                        Column.borderRadius(DesignTokens.radiusMd);
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create(this.emptyIcon);
                        SymbolGlyph.debugLine("entry/src/main/ets/components/UiKit.ets(168:11)", "entry");
                        SymbolGlyph.fontSize(34);
                        SymbolGlyph.fontColor([DesignTokens.lake]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.emptyTitle);
                        Text.debugLine("entry/src/main/ets/components/UiKit.ets(171:11)", "entry");
                        Text.fontSize(15);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor(DesignTokens.ink);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.emptyBody) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(this.emptyBody);
                                    Text.debugLine("entry/src/main/ets/components/UiKit.ets(176:13)", "entry");
                                    Text.fontSize(13);
                                    Text.lineHeight(21);
                                    Text.fontColor(DesignTokens.muted);
                                    Text.textAlign(TextAlign.Center);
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
                this.ifElseBranchUpdateFunction(3, () => {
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
export class UiStatTile extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__title = new SynchedPropertySimpleOneWayPU(params.title, this, "title");
        this.__value = new SynchedPropertySimpleOneWayPU(params.value, this, "value");
        this.__suffix = new SynchedPropertySimpleOneWayPU(params.suffix, this, "suffix");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: UiStatTile_Params) {
        if (params.title === undefined) {
            this.__title.set('');
        }
        if (params.value === undefined) {
            this.__value.set('');
        }
        if (params.suffix === undefined) {
            this.__suffix.set('');
        }
    }
    updateStateVars(params: UiStatTile_Params) {
        this.__title.reset(params.title);
        this.__value.reset(params.value);
        this.__suffix.reset(params.suffix);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__title.purgeDependencyOnElmtId(rmElmtId);
        this.__value.purgeDependencyOnElmtId(rmElmtId);
        this.__suffix.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__title.aboutToBeDeleted();
        this.__value.aboutToBeDeleted();
        this.__suffix.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __title: SynchedPropertySimpleOneWayPU<string>;
    get title() {
        return this.__title.get();
    }
    set title(newValue: string) {
        this.__title.set(newValue);
    }
    private __value: SynchedPropertySimpleOneWayPU<string>;
    get value() {
        return this.__value.get();
    }
    set value(newValue: string) {
        this.__value.set(newValue);
    }
    private __suffix: SynchedPropertySimpleOneWayPU<string>;
    get suffix() {
        return this.__suffix.get();
    }
    set suffix(newValue: string) {
        this.__suffix.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.debugLine("entry/src/main/ets/components/UiKit.ets(202:5)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.padding(16);
            Column.layoutWeight(1);
            Column.backgroundColor(DesignTokens.glassFill);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(DesignTokens.radiusMd);
            Column.shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 4 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.debugLine("entry/src/main/ets/components/UiKit.ets(203:7)", "entry");
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/components/UiKit.ets(204:9)", "entry");
            Column.width(4);
            Column.height(12);
            Column.backgroundColor(DesignTokens.lake);
            Column.borderRadius(2);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.title);
            Text.debugLine("entry/src/main/ets/components/UiKit.ets(209:9)", "entry");
            Text.fontSize(12);
            Text.fontColor(DesignTokens.muted);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.debugLine("entry/src/main/ets/components/UiKit.ets(214:7)", "entry");
            Row.alignItems(VerticalAlign.Bottom);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.value);
            Text.debugLine("entry/src/main/ets/components/UiKit.ets(215:9)", "entry");
            Text.fontSize(26);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.suffix) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.suffix);
                        Text.debugLine("entry/src/main/ets/components/UiKit.ets(220:11)", "entry");
                        Text.fontSize(11);
                        Text.fontColor(DesignTokens.muted);
                        Text.margin({ bottom: 4 });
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
        Row.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
export class UiProgressRing extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__percent = new SynchedPropertySimpleOneWayPU(params.percent, this, "percent");
        this.__ringSize = new SynchedPropertySimpleOneWayPU(params.ringSize, this, "ringSize");
        this.__ringColor = new SynchedPropertyObjectOneWayPU(params.ringColor, this, "ringColor");
        this.__ringTrack = new SynchedPropertyObjectOneWayPU(params.ringTrack, this, "ringTrack");
        this.__labelColor = new SynchedPropertyObjectOneWayPU(params.labelColor, this, "labelColor");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: UiProgressRing_Params) {
        if (params.percent === undefined) {
            this.__percent.set(0);
        }
        if (params.ringSize === undefined) {
            this.__ringSize.set(74);
        }
        if (params.ringColor === undefined) {
            this.__ringColor.set(DesignTokens.gooseYellow);
        }
        if (params.ringTrack === undefined) {
            this.__ringTrack.set(DesignTokens.barTrack);
        }
        if (params.labelColor === undefined) {
            this.__labelColor.set(DesignTokens.onHero);
        }
    }
    updateStateVars(params: UiProgressRing_Params) {
        this.__percent.reset(params.percent);
        this.__ringSize.reset(params.ringSize);
        this.__ringColor.reset(params.ringColor);
        this.__ringTrack.reset(params.ringTrack);
        this.__labelColor.reset(params.labelColor);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__percent.purgeDependencyOnElmtId(rmElmtId);
        this.__ringSize.purgeDependencyOnElmtId(rmElmtId);
        this.__ringColor.purgeDependencyOnElmtId(rmElmtId);
        this.__ringTrack.purgeDependencyOnElmtId(rmElmtId);
        this.__labelColor.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__percent.aboutToBeDeleted();
        this.__ringSize.aboutToBeDeleted();
        this.__ringColor.aboutToBeDeleted();
        this.__ringTrack.aboutToBeDeleted();
        this.__labelColor.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __percent: SynchedPropertySimpleOneWayPU<number>;
    get percent() {
        return this.__percent.get();
    }
    set percent(newValue: number) {
        this.__percent.set(newValue);
    }
    private __ringSize: SynchedPropertySimpleOneWayPU<number>;
    get ringSize() {
        return this.__ringSize.get();
    }
    set ringSize(newValue: number) {
        this.__ringSize.set(newValue);
    }
    private __ringColor: SynchedPropertySimpleOneWayPU<Resource>;
    get ringColor() {
        return this.__ringColor.get();
    }
    set ringColor(newValue: Resource) {
        this.__ringColor.set(newValue);
    }
    private __ringTrack: SynchedPropertySimpleOneWayPU<Resource>;
    get ringTrack() {
        return this.__ringTrack.get();
    }
    set ringTrack(newValue: Resource) {
        this.__ringTrack.set(newValue);
    }
    private __labelColor: SynchedPropertySimpleOneWayPU<Resource>;
    get labelColor() {
        return this.__labelColor.get();
    }
    set labelColor(newValue: Resource) {
        this.__labelColor.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.debugLine("entry/src/main/ets/components/UiKit.ets(248:5)", "entry");
            Stack.width(this.ringSize);
            Stack.height(this.ringSize);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Progress.create({ value: this.percent, total: 100, type: ProgressType.Ring });
            Progress.debugLine("entry/src/main/ets/components/UiKit.ets(249:7)", "entry");
            Progress.width(this.ringSize);
            Progress.height(this.ringSize);
            Progress.color(ObservedObject.GetRawObject(this.ringColor));
            Progress.backgroundColor(ObservedObject.GetRawObject(this.ringTrack));
            Progress.style({ strokeWidth: 6 });
        }, Progress);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(Math.round(this.percent).toString() + '%');
            Text.debugLine("entry/src/main/ets/components/UiKit.ets(255:7)", "entry");
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(ObservedObject.GetRawObject(this.labelColor));
        }, Text);
        Text.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
export class UiSectionLabel extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__label = new SynchedPropertySimpleOneWayPU(params.label, this, "label");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: UiSectionLabel_Params) {
        if (params.label === undefined) {
            this.__label.set('');
        }
    }
    updateStateVars(params: UiSectionLabel_Params) {
        this.__label.reset(params.label);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__label.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__label.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __label: SynchedPropertySimpleOneWayPU<string>;
    get label() {
        return this.__label.get();
    }
    set label(newValue: string) {
        this.__label.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.label);
            Text.debugLine("entry/src/main/ets/components/UiKit.ets(270:5)", "entry");
            Text.fontSize(13);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.inkSecondary);
            Text.letterSpacing(1);
            Text.width('100%');
        }, Text);
        Text.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
export { bareDefaultBuilder };
