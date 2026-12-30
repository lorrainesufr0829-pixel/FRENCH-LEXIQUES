if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface AppTabBar_Params {
    selectedIndex?: number;
    onSelect?: (index: number) => void;
    tabItems?: RexiqueTabItem[];
}
import { DesignTokens } from "@bundle:com.rexique.app/entry/ets/constants/DesignTokens";
interface RexiqueTabItem {
    label: string;
    iconOn: Resource;
    iconOff: Resource;
}
export class AppTabBar extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__selectedIndex = new SynchedPropertySimpleOneWayPU(params.selectedIndex, this, "selectedIndex");
        this.onSelect = (_index: number) => { };
        this.tabItems = [
            { label: '首页', iconOn: { "id": 125831534, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" }, iconOff: { "id": 125831533, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" } },
            { label: '词库', iconOn: { "id": 125831606, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" }, iconOff: { "id": 125831605, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" } },
            { label: '学习', iconOn: { "id": 125833296, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" }, iconOff: { "id": 125832415, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" } },
            { label: '统计', iconOn: { "id": 125831558, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" }, iconOff: { "id": 125831558, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" } },
            { label: '设置', iconOn: { "id": 125831494, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" }, iconOff: { "id": 125831493, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" } }
        ];
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: AppTabBar_Params) {
        if (params.selectedIndex === undefined) {
            this.__selectedIndex.set(0);
        }
        if (params.onSelect !== undefined) {
            this.onSelect = params.onSelect;
        }
        if (params.tabItems !== undefined) {
            this.tabItems = params.tabItems;
        }
    }
    updateStateVars(params: AppTabBar_Params) {
        this.__selectedIndex.reset(params.selectedIndex);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__selectedIndex.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__selectedIndex.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __selectedIndex: SynchedPropertySimpleOneWayPU<number>;
    get selectedIndex() {
        return this.__selectedIndex.get();
    }
    set selectedIndex(newValue: number) {
        this.__selectedIndex.set(newValue);
    }
    private onSelect: (index: number) => void;
    private tabItems: RexiqueTabItem[];
    private TabItem(index: number, item: RexiqueTabItem, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.debugLine("entry/src/main/ets/components/AppTabBar.ets(24:5)", "entry");
            Column.layoutWeight(1);
            Column.height(56);
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(() => { this.onSelect(index); });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.debugLine("entry/src/main/ets/components/AppTabBar.ets(25:7)", "entry");
            Stack.width(42);
            Stack.height(28);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.selectedIndex === index) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/components/AppTabBar.ets(27:11)", "entry");
                        Column.width(42);
                        Column.height(28);
                        Column.backgroundColor(DesignTokens.glassFillStrong);
                        Column.backgroundBlurStyle(DesignTokens.glassBlur);
                        Column.border({ width: 1, color: DesignTokens.glassBorder });
                        Column.borderRadius(DesignTokens.radiusPill);
                    }, Column);
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(this.selectedIndex === index ? item.iconOn : item.iconOff);
            SymbolGlyph.debugLine("entry/src/main/ets/components/AppTabBar.ets(35:9)", "entry");
            SymbolGlyph.fontSize(21);
            SymbolGlyph.fontColor([this.selectedIndex === index ? DesignTokens.forest : DesignTokens.muted]);
        }, SymbolGlyph);
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.label);
            Text.debugLine("entry/src/main/ets/components/AppTabBar.ets(41:7)", "entry");
            Text.fontSize(10);
            Text.fontWeight(this.selectedIndex === index ? FontWeight.Bold : FontWeight.Regular);
            Text.fontColor(this.selectedIndex === index ? DesignTokens.forest : DesignTokens.muted);
        }, Text);
        Text.pop();
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/components/AppTabBar.ets(54:5)", "entry");
            Row.width('100%');
            Row.height(62);
            Row.padding({ left: 8, right: 8, bottom: 4 });
            Row.backgroundColor(DesignTokens.glassFill);
            Row.backgroundBlurStyle(DesignTokens.glassBlur);
            Row.border({ width: { top: 1 }, color: DesignTokens.glassBorder });
            Row.shadow({ radius: 18, color: '#1F3A3230', offsetX: 0, offsetY: -4 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const item = _item;
                this.TabItem.bind(this)(index, item);
            };
            this.forEachUpdateFunction(elmtId, this.tabItems, forEachItemGenFunction, (item: RexiqueTabItem) => item.label, true, false);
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
