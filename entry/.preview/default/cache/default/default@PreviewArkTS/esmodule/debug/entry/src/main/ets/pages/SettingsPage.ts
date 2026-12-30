if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SettingsPage_Params {
    email?: string;
    onSignOut?: () => void;
}
import { DesignTokens } from "@bundle:com.rexique.app/entry/ets/constants/DesignTokens";
import { UiPageHeader, UiSectionLabel } from "@bundle:com.rexique.app/entry/ets/components/UiKit";
export class SettingsPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.email = '';
        this.onSignOut = () => { };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SettingsPage_Params) {
        if (params.email !== undefined) {
            this.email = params.email;
        }
        if (params.onSignOut !== undefined) {
            this.onSignOut = params.onSignOut;
        }
    }
    updateStateVars(params: SettingsPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
    }
    aboutToBeDeleted() {
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private email: string;
    private onSignOut: () => void;
    private avatarInitial(): string {
        if (!this.email)
            return 'R';
        return this.email.substring(0, 1).toUpperCase();
    }
    private confirmSignOut(): void {
        this.getUIContext().showAlertDialog({
            title: '退出登录',
            message: '确定要退出当前账户吗？退出后需要重新登录才能继续学习。',
            primaryButton: {
                value: '取消',
                action: () => { }
            },
            secondaryButton: {
                value: '退出',
                fontColor: DesignTokens.error,
                action: () => { this.onSignOut(); }
            }
        });
    }
    private ProfileCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 14 });
            Row.debugLine("entry/src/main/ets/pages/SettingsPage.ets(32:5)", "entry");
            Row.padding(20);
            Row.width('100%');
            Row.borderRadius(DesignTokens.radiusLg);
            Row.backgroundColor(DesignTokens.glassAccent);
            Row.backgroundBlurStyle(DesignTokens.glassBlur);
            Row.border({ width: 1, color: DesignTokens.glassBorder });
            Row.shadow({ radius: 16, color: DesignTokens.shadow, offsetX: 0, offsetY: 7 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.debugLine("entry/src/main/ets/pages/SettingsPage.ets(33:7)", "entry");
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(34:9)", "entry");
            Column.width(54);
            Column.height(54);
            Column.backgroundColor(DesignTokens.glassFillSoft);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(27);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.avatarInitial());
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(41:9)", "entry");
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.onHero);
        }, Text);
        Text.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(46:7)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.email ? this.email : 'Rexique 学习者');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(47:9)", "entry");
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.onHero);
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Rexique 学习者 · 已同步账户');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(53:9)", "entry");
            Text.fontSize(12);
            Text.fontColor(DesignTokens.onHeroMuted);
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
    }
    private SettingRow(icon: Resource, title: string, detail: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.debugLine("entry/src/main/ets/pages/SettingsPage.ets(71:5)", "entry");
            Row.padding({ top: 12, bottom: 12 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.debugLine("entry/src/main/ets/pages/SettingsPage.ets(72:7)", "entry");
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(73:9)", "entry");
            Column.width(34);
            Column.height(34);
            Column.backgroundColor(DesignTokens.glassFillSoft);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(12);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(icon);
            SymbolGlyph.debugLine("entry/src/main/ets/pages/SettingsPage.ets(80:9)", "entry");
            SymbolGlyph.fontSize(17);
            SymbolGlyph.fontColor([DesignTokens.forest]);
        }, SymbolGlyph);
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(84:7)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(85:9)", "entry");
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(DesignTokens.ink);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(detail);
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(89:9)", "entry");
            Text.fontSize(11);
            Text.fontColor(DesignTokens.muted);
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/SettingsPage.ets(101:5)", "entry");
            Scroll.scrollBar(BarState.Off);
            Scroll.width('100%');
            Scroll.height('100%');
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 16 });
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(102:7)", "entry");
            Column.padding({ left: 20, right: 20, top: 28, bottom: 24 });
            Column.width('100%');
        }, Column);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiPageHeader(this, {
                        title: '设置',
                        subtitle: '管理账户与应用信息。'
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SettingsPage.ets", line: 103, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            title: '设置',
                            subtitle: '管理账户与应用信息。'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        title: '设置',
                        subtitle: '管理账户与应用信息。'
                    });
                }
            }, { name: "UiPageHeader" });
        }
        this.ProfileCard.bind(this)();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiSectionLabel(this, { label: '偏好' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SettingsPage.ets", line: 110, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            label: '偏好'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        label: '偏好'
                    });
                }
            }, { name: "UiSectionLabel" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(111:9)", "entry");
            Column.padding({ left: 14, right: 14, top: 4, bottom: 4 });
            Column.width('100%');
            Column.backgroundColor(DesignTokens.glassFill);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(DesignTokens.radiusLg);
            Column.shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 3 });
        }, Column);
        this.SettingRow.bind(this)({ "id": 125832107, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" }, '界面语言', '简体中文 · 默认');
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.debugLine("entry/src/main/ets/pages/SettingsPage.ets(113:11)", "entry");
            Divider.color(DesignTokens.outlineSoft);
        }, Divider);
        this.SettingRow.bind(this)({ "id": 125831497, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" }, '外观主题', '跟随系统 · 浅色 / 深色');
        Column.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiSectionLabel(this, { label: '关于' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SettingsPage.ets", line: 124, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            label: '关于'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        label: '关于'
                    });
                }
            }, { name: "UiSectionLabel" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/SettingsPage.ets(125:9)", "entry");
            Column.padding({ left: 14, right: 14, top: 4, bottom: 4 });
            Column.width('100%');
            Column.backgroundColor(DesignTokens.glassFill);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(DesignTokens.radiusLg);
            Column.shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 3 });
        }, Column);
        this.SettingRow.bind(this)({ "id": 125832647, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" }, '关于 Rexique', '版本 1.0.0');
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.debugLine("entry/src/main/ets/pages/SettingsPage.ets(127:11)", "entry");
            Divider.color(DesignTokens.outlineSoft);
        }, Divider);
        this.SettingRow.bind(this)({ "id": 125832628, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" }, '学习理念', 'apprendre chaque jour');
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('退出登录');
            Button.debugLine("entry/src/main/ets/pages/SettingsPage.ets(138:9)", "entry");
            Button.width('100%');
            Button.height(50);
            Button.fontSize(15);
            Button.fontWeight(FontWeight.Medium);
            Button.fontColor(DesignTokens.error);
            Button.backgroundColor(DesignTokens.glassErrorBg);
            Button.backgroundBlurStyle(DesignTokens.glassBlur);
            Button.border({ width: 1, color: DesignTokens.glassBorder });
            Button.borderRadius(DesignTokens.radiusPill);
            Button.margin({ top: 6 });
            Button.onClick(() => { this.confirmSignOut(); });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Rexique · 法语词汇学习空间');
            Text.debugLine("entry/src/main/ets/pages/SettingsPage.ets(151:9)", "entry");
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
