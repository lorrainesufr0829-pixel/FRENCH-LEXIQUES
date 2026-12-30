if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface Index_Params {
    selectedTab?: number;
    initialized?: boolean;
    authenticated?: boolean;
    recoveryMode?: boolean;
    userEmail?: string;
    authMessage?: string;
    selectedCollectionId?: string;
    selectedCollectionTitle?: string;
    autoStartStudy?: boolean;
}
import { DesignTokens } from "@bundle:com.rexique.app/entry/ets/constants/DesignTokens";
import { AppTabBar } from "@bundle:com.rexique.app/entry/ets/components/AppTabBar";
import { HomePage } from "@bundle:com.rexique.app/entry/ets/pages/HomePage";
import { LibraryPage } from "@bundle:com.rexique.app/entry/ets/pages/LibraryPage";
import { StudyPage } from "@bundle:com.rexique.app/entry/ets/pages/StudyPage";
import { StatisticsPage } from "@bundle:com.rexique.app/entry/ets/pages/StatisticsPage";
import { SettingsPage } from "@bundle:com.rexique.app/entry/ets/pages/SettingsPage";
import { AuthPage } from "@bundle:com.rexique.app/entry/ets/pages/AuthPage";
import type common from "@ohos:app.ability.common";
import { AuthService } from "@bundle:com.rexique.app/entry/ets/services/AuthService";
import type { AuthUser } from "@bundle:com.rexique.app/entry/ets/services/AuthService";
import EntryAbility from "@bundle:com.rexique.app/entry/ets/entryability/EntryAbility";
class Index extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__selectedTab = new ObservedPropertySimplePU(0, this, "selectedTab");
        this.__initialized = new ObservedPropertySimplePU(false, this, "initialized");
        this.__authenticated = new ObservedPropertySimplePU(false, this, "authenticated");
        this.__recoveryMode = new ObservedPropertySimplePU(false, this, "recoveryMode");
        this.__userEmail = new ObservedPropertySimplePU('', this, "userEmail");
        this.__authMessage = new ObservedPropertySimplePU('', this, "authMessage");
        this.__selectedCollectionId = new ObservedPropertySimplePU('', this, "selectedCollectionId");
        this.__selectedCollectionTitle = new ObservedPropertySimplePU('', this, "selectedCollectionTitle");
        this.__autoStartStudy = new ObservedPropertySimplePU(false, this, "autoStartStudy");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: Index_Params) {
        if (params.selectedTab !== undefined) {
            this.selectedTab = params.selectedTab;
        }
        if (params.initialized !== undefined) {
            this.initialized = params.initialized;
        }
        if (params.authenticated !== undefined) {
            this.authenticated = params.authenticated;
        }
        if (params.recoveryMode !== undefined) {
            this.recoveryMode = params.recoveryMode;
        }
        if (params.userEmail !== undefined) {
            this.userEmail = params.userEmail;
        }
        if (params.authMessage !== undefined) {
            this.authMessage = params.authMessage;
        }
        if (params.selectedCollectionId !== undefined) {
            this.selectedCollectionId = params.selectedCollectionId;
        }
        if (params.selectedCollectionTitle !== undefined) {
            this.selectedCollectionTitle = params.selectedCollectionTitle;
        }
        if (params.autoStartStudy !== undefined) {
            this.autoStartStudy = params.autoStartStudy;
        }
    }
    updateStateVars(params: Index_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__selectedTab.purgeDependencyOnElmtId(rmElmtId);
        this.__initialized.purgeDependencyOnElmtId(rmElmtId);
        this.__authenticated.purgeDependencyOnElmtId(rmElmtId);
        this.__recoveryMode.purgeDependencyOnElmtId(rmElmtId);
        this.__userEmail.purgeDependencyOnElmtId(rmElmtId);
        this.__authMessage.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedCollectionId.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedCollectionTitle.purgeDependencyOnElmtId(rmElmtId);
        this.__autoStartStudy.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__selectedTab.aboutToBeDeleted();
        this.__initialized.aboutToBeDeleted();
        this.__authenticated.aboutToBeDeleted();
        this.__recoveryMode.aboutToBeDeleted();
        this.__userEmail.aboutToBeDeleted();
        this.__authMessage.aboutToBeDeleted();
        this.__selectedCollectionId.aboutToBeDeleted();
        this.__selectedCollectionTitle.aboutToBeDeleted();
        this.__autoStartStudy.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __selectedTab: ObservedPropertySimplePU<number>;
    get selectedTab() {
        return this.__selectedTab.get();
    }
    set selectedTab(newValue: number) {
        this.__selectedTab.set(newValue);
    }
    private __initialized: ObservedPropertySimplePU<boolean>;
    get initialized() {
        return this.__initialized.get();
    }
    set initialized(newValue: boolean) {
        this.__initialized.set(newValue);
    }
    private __authenticated: ObservedPropertySimplePU<boolean>;
    get authenticated() {
        return this.__authenticated.get();
    }
    set authenticated(newValue: boolean) {
        this.__authenticated.set(newValue);
    }
    private __recoveryMode: ObservedPropertySimplePU<boolean>;
    get recoveryMode() {
        return this.__recoveryMode.get();
    }
    set recoveryMode(newValue: boolean) {
        this.__recoveryMode.set(newValue);
    }
    private __userEmail: ObservedPropertySimplePU<string>;
    get userEmail() {
        return this.__userEmail.get();
    }
    set userEmail(newValue: string) {
        this.__userEmail.set(newValue);
    }
    private __authMessage: ObservedPropertySimplePU<string>;
    get authMessage() {
        return this.__authMessage.get();
    }
    set authMessage(newValue: string) {
        this.__authMessage.set(newValue);
    }
    private __selectedCollectionId: ObservedPropertySimplePU<string>;
    get selectedCollectionId() {
        return this.__selectedCollectionId.get();
    }
    set selectedCollectionId(newValue: string) {
        this.__selectedCollectionId.set(newValue);
    }
    private __selectedCollectionTitle: ObservedPropertySimplePU<string>;
    get selectedCollectionTitle() {
        return this.__selectedCollectionTitle.get();
    }
    set selectedCollectionTitle(newValue: string) {
        this.__selectedCollectionTitle.set(newValue);
    }
    private __autoStartStudy: ObservedPropertySimplePU<boolean>;
    get autoStartStudy() {
        return this.__autoStartStudy.get();
    }
    set autoStartStudy(newValue: boolean) {
        this.__autoStartStudy.set(newValue);
    }
    async aboutToAppear(): Promise<void> {
        AuthService.setSessionExpiredHandler(() => { this.handleSessionExpired(); });
        EntryAbility.authUriHandler = (uri: string) => { this.processAuthCallback(uri); };
        try {
            await AuthService.initialize(getContext(this) as common.UIAbilityContext);
            const session = await AuthService.restoreSession();
            this.authenticated = session !== undefined;
            this.userEmail = session?.user.email || '';
            const pendingUri = EntryAbility.consumePendingAuthUri();
            if (pendingUri)
                await this.processAuthCallback(pendingUri);
        }
        catch (error) {
            this.authMessage = error instanceof Error ? error.message : '认证初始化失败，请重试。';
            console.error('Rexique auth initialization failed: ' + String(error));
        }
        finally {
            this.initialized = true;
            this.selectedTab = 0;
        }
    }
    private async processAuthCallback(uri: string): Promise<void> {
        try {
            await AuthService.initialize(getContext(this) as common.UIAbilityContext);
            const callbackType = await AuthService.handleRedirectUri(uri);
            const user: AuthUser | undefined = AuthService.getCurrentUser();
            this.userEmail = user?.email || '';
            this.authenticated = true;
            this.recoveryMode = callbackType === 'recovery';
            this.authMessage = this.recoveryMode ? '' : '邮箱验证成功，欢迎使用 Rexique。';
            this.selectedTab = 0;
        }
        catch (error) {
            this.recoveryMode = false;
            this.authMessage = error instanceof Error ? error.message : '验证链接处理失败，请重新申请。';
            this.authenticated = false;
            console.error('Rexique auth callback failed: ' + String(error));
        }
    }
    private handleSessionExpired(): void {
        this.authenticated = false;
        this.recoveryMode = false;
        this.userEmail = '';
        this.selectedCollectionId = '';
        this.selectedCollectionTitle = '';
        this.autoStartStudy = false;
        this.selectedTab = 0;
    }
    private onAuthenticated(): void {
        const user: AuthUser | undefined = AuthService.getCurrentUser();
        this.userEmail = user?.email || '';
        this.authenticated = true;
        this.authMessage = '';
        this.selectedTab = 0;
    }
    private onPasswordUpdated(): void {
        this.recoveryMode = false;
        this.authenticated = true;
        this.authMessage = '';
        this.selectedTab = 0;
    }
    private async logout(): Promise<void> {
        try {
            await AuthService.signOut();
        }
        catch (error) {
            console.error('Rexique sign-out failed: ' + String(error));
        }
        this.authenticated = false;
        this.recoveryMode = false;
        this.userEmail = '';
        this.selectedCollectionId = '';
        this.selectedCollectionTitle = '';
        this.autoStartStudy = false;
        this.selectedTab = 0;
    }
    private startCollection(collectionId: string, title: string): void {
        this.selectedCollectionId = collectionId;
        this.selectedCollectionTitle = title;
        this.autoStartStudy = true;
        this.selectedTab = 2;
    }
    private startPersonalStudy(): void {
        this.selectedCollectionId = '';
        this.selectedCollectionTitle = '';
        this.autoStartStudy = true;
        this.selectedTab = 2;
    }
    private exitCollection(): void {
        this.selectedCollectionId = '';
        this.selectedCollectionTitle = '';
        this.autoStartStudy = false;
        this.selectedTab = 1;
    }
    private selectTab(index: number): void {
        this.autoStartStudy = false;
        this.selectedTab = index;
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.TopStart });
            Stack.debugLine("entry/src/main/ets/pages/Index.ets(130:5)", "entry");
            Stack.width('100%');
            Stack.height('100%');
            Stack.backgroundColor('#D5BBB5');
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/Index.ets(131:7)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundImage({ "id": 16777259, "type": 20000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
            Column.backgroundImageSize(ImageSize.Cover);
            Column.backgroundImagePosition(Alignment.Top);
            Column.hitTestBehavior(HitTestMode.None);
            Column.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (!this.initialized) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 14 });
                        Column.debugLine("entry/src/main/ets/pages/Index.ets(141:9)", "entry");
                        Column.width('100%');
                        Column.height('100%');
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Stack.create({ alignContent: Alignment.Center });
                        Stack.debugLine("entry/src/main/ets/pages/Index.ets(142:11)", "entry");
                    }, Stack);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Index.ets(143:13)", "entry");
                        Column.width(108);
                        Column.height(108);
                        Column.backgroundColor(DesignTokens.glassFillSoft);
                        Column.backgroundBlurStyle(DesignTokens.glassBlur);
                        Column.border({ width: 1, color: DesignTokens.glassBorder });
                        Column.borderRadius(54);
                    }, Column);
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create({ "id": 16777257, "type": 20000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
                        Image.debugLine("entry/src/main/ets/pages/Index.ets(150:13)", "entry");
                        Image.width(84);
                        Image.height(84);
                        Image.objectFit(ImageFit.Contain);
                    }, Image);
                    Stack.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('Rexique');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(155:11)", "entry");
                        Text.fontSize(28);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(DesignTokens.forestDeep);
                        Text.letterSpacing(1);
                        Text.textShadow({ radius: 12, color: '#D9FFFFFF', offsetX: 0, offsetY: 2 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('apprendre chaque jour');
                        Text.debugLine("entry/src/main/ets/pages/Index.ets(161:11)", "entry");
                        Text.fontSize(13);
                        Text.fontColor(DesignTokens.muted);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.debugLine("entry/src/main/ets/pages/Index.ets(164:11)", "entry");
                        LoadingProgress.width(26);
                        LoadingProgress.height(26);
                        LoadingProgress.color(DesignTokens.forest);
                        LoadingProgress.margin({ top: 12 });
                    }, LoadingProgress);
                    Column.pop();
                });
            }
            else if (this.recoveryMode) {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new AuthPage(this, { recoveryMode: true, onPasswordUpdated: () => { this.onPasswordUpdated(); } }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 174, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        recoveryMode: true,
                                        onPasswordUpdated: () => { this.onPasswordUpdated(); }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    recoveryMode: true
                                });
                            }
                        }, { name: "AuthPage" });
                    }
                });
            }
            else if (!this.authenticated) {
                this.ifElseBranchUpdateFunction(2, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new AuthPage(this, {
                                    initialMessage: this.authMessage,
                                    onAuthenticated: () => { this.onAuthenticated(); }
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 176, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        initialMessage: this.authMessage,
                                        onAuthenticated: () => { this.onAuthenticated(); }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    initialMessage: this.authMessage
                                });
                            }
                        }, { name: "AuthPage" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Index.ets(181:9)", "entry");
                        Column.width('100%');
                        Column.height('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/Index.ets(182:11)", "entry");
                        Column.layoutWeight(1);
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.selectedTab === 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        if (isInitialRender) {
                                            let componentCall = new HomePage(this, { onStartStudy: () => { this.startPersonalStudy(); } }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 184, col: 15 });
                                            ViewPU.create(componentCall);
                                            let paramsLambda = () => {
                                                return {
                                                    onStartStudy: () => { this.startPersonalStudy(); }
                                                };
                                            };
                                            componentCall.paramsGenerator_ = paramsLambda;
                                        }
                                        else {
                                            this.updateStateVarsOfChildByElmtId(elmtId, {});
                                        }
                                    }, { name: "HomePage" });
                                }
                            });
                        }
                        else if (this.selectedTab === 1) {
                            this.ifElseBranchUpdateFunction(1, () => {
                                {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        if (isInitialRender) {
                                            let componentCall = new LibraryPage(this, { onStartCollection: (id: string, title: string) => { this.startCollection(id, title); } }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 186, col: 15 });
                                            ViewPU.create(componentCall);
                                            let paramsLambda = () => {
                                                return {
                                                    onStartCollection: (id: string, title: string) => { this.startCollection(id, title); }
                                                };
                                            };
                                            componentCall.paramsGenerator_ = paramsLambda;
                                        }
                                        else {
                                            this.updateStateVarsOfChildByElmtId(elmtId, {});
                                        }
                                    }, { name: "LibraryPage" });
                                }
                            });
                        }
                        else if (this.selectedTab === 2) {
                            this.ifElseBranchUpdateFunction(2, () => {
                                {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        if (isInitialRender) {
                                            let componentCall = new StudyPage(this, {
                                                collectionId: this.selectedCollectionId,
                                                collectionTitle: this.selectedCollectionTitle,
                                                autoStart: this.autoStartStudy,
                                                onExitCollection: () => { this.exitCollection(); }
                                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 188, col: 15 });
                                            ViewPU.create(componentCall);
                                            let paramsLambda = () => {
                                                return {
                                                    collectionId: this.selectedCollectionId,
                                                    collectionTitle: this.selectedCollectionTitle,
                                                    autoStart: this.autoStartStudy,
                                                    onExitCollection: () => { this.exitCollection(); }
                                                };
                                            };
                                            componentCall.paramsGenerator_ = paramsLambda;
                                        }
                                        else {
                                            this.updateStateVarsOfChildByElmtId(elmtId, {
                                                collectionId: this.selectedCollectionId,
                                                collectionTitle: this.selectedCollectionTitle,
                                                autoStart: this.autoStartStudy
                                            });
                                        }
                                    }, { name: "StudyPage" });
                                }
                            });
                        }
                        else if (this.selectedTab === 3) {
                            this.ifElseBranchUpdateFunction(3, () => {
                                {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        if (isInitialRender) {
                                            let componentCall = new StatisticsPage(this, {}, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 195, col: 15 });
                                            ViewPU.create(componentCall);
                                            let paramsLambda = () => {
                                                return {};
                                            };
                                            componentCall.paramsGenerator_ = paramsLambda;
                                        }
                                        else {
                                            this.updateStateVarsOfChildByElmtId(elmtId, {});
                                        }
                                    }, { name: "StatisticsPage" });
                                }
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(4, () => {
                                {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        if (isInitialRender) {
                                            let componentCall = new SettingsPage(this, { email: this.userEmail, onSignOut: () => { this.logout(); } }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 197, col: 15 });
                                            ViewPU.create(componentCall);
                                            let paramsLambda = () => {
                                                return {
                                                    email: this.userEmail,
                                                    onSignOut: () => { this.logout(); }
                                                };
                                            };
                                            componentCall.paramsGenerator_ = paramsLambda;
                                        }
                                        else {
                                            this.updateStateVarsOfChildByElmtId(elmtId, {});
                                        }
                                    }, { name: "SettingsPage" });
                                }
                            });
                        }
                    }, If);
                    If.pop();
                    Column.pop();
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new AppTabBar(this, {
                                    selectedIndex: this.selectedTab,
                                    onSelect: (index: number) => { this.selectTab(index); }
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 203, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        selectedIndex: this.selectedTab,
                                        onSelect: (index: number) => { this.selectTab(index); }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    selectedIndex: this.selectedTab
                                });
                            }
                        }, { name: "AppTabBar" });
                    }
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "Index";
    }
}
registerNamedRoute(() => new Index(undefined, {}), "", { bundleName: "com.rexique.app", moduleName: "entry", pagePath: "pages/Index", pageFullPath: "entry/src/main/ets/pages/Index", integratedHsp: "false", moduleType: "followWithHap" });
