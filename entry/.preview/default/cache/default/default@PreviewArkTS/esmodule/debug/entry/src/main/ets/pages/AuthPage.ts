if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface AuthPage_Params {
    onAuthenticated?: () => void;
    onPasswordUpdated?: () => void;
    recoveryMode?: boolean;
    initialMessage?: string;
    mode?: string;
    email?: string;
    password?: string;
    newPassword?: string;
    confirmPassword?: string;
    message?: string;
    messageTone?: string;
    busy?: boolean;
    focusedField?: string;
    authOptions?: UiSegmentOption[];
}
import { DesignTokens } from "@bundle:com.rexique.app/entry/ets/constants/DesignTokens";
import { AuthService } from "@bundle:com.rexique.app/entry/ets/services/AuthService";
import { UiNotice, UiSegmentedControl } from "@bundle:com.rexique.app/entry/ets/components/UiKit";
import type { UiSegmentOption } from "@bundle:com.rexique.app/entry/ets/components/UiKit";
export class AuthPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.onAuthenticated = () => { };
        this.onPasswordUpdated = () => { };
        this.__recoveryMode = new SynchedPropertySimpleOneWayPU(params.recoveryMode, this, "recoveryMode");
        this.__initialMessage = new SynchedPropertySimpleOneWayPU(params.initialMessage, this, "initialMessage");
        this.__mode = new ObservedPropertySimplePU('login', this, "mode");
        this.__email = new ObservedPropertySimplePU('', this, "email");
        this.__password = new ObservedPropertySimplePU('', this, "password");
        this.__newPassword = new ObservedPropertySimplePU('', this, "newPassword");
        this.__confirmPassword = new ObservedPropertySimplePU('', this, "confirmPassword");
        this.__message = new ObservedPropertySimplePU('', this, "message");
        this.__messageTone = new ObservedPropertySimplePU('info', this, "messageTone");
        this.__busy = new ObservedPropertySimplePU(false, this, "busy");
        this.__focusedField = new ObservedPropertySimplePU('', this, "focusedField");
        this.authOptions = [
            { key: 'login', label: '登录' },
            { key: 'signup', label: '注册' }
        ];
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: AuthPage_Params) {
        if (params.onAuthenticated !== undefined) {
            this.onAuthenticated = params.onAuthenticated;
        }
        if (params.onPasswordUpdated !== undefined) {
            this.onPasswordUpdated = params.onPasswordUpdated;
        }
        if (params.recoveryMode === undefined) {
            this.__recoveryMode.set(false);
        }
        if (params.initialMessage === undefined) {
            this.__initialMessage.set('');
        }
        if (params.mode !== undefined) {
            this.mode = params.mode;
        }
        if (params.email !== undefined) {
            this.email = params.email;
        }
        if (params.password !== undefined) {
            this.password = params.password;
        }
        if (params.newPassword !== undefined) {
            this.newPassword = params.newPassword;
        }
        if (params.confirmPassword !== undefined) {
            this.confirmPassword = params.confirmPassword;
        }
        if (params.message !== undefined) {
            this.message = params.message;
        }
        if (params.messageTone !== undefined) {
            this.messageTone = params.messageTone;
        }
        if (params.busy !== undefined) {
            this.busy = params.busy;
        }
        if (params.focusedField !== undefined) {
            this.focusedField = params.focusedField;
        }
        if (params.authOptions !== undefined) {
            this.authOptions = params.authOptions;
        }
    }
    updateStateVars(params: AuthPage_Params) {
        this.__recoveryMode.reset(params.recoveryMode);
        this.__initialMessage.reset(params.initialMessage);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__recoveryMode.purgeDependencyOnElmtId(rmElmtId);
        this.__initialMessage.purgeDependencyOnElmtId(rmElmtId);
        this.__mode.purgeDependencyOnElmtId(rmElmtId);
        this.__email.purgeDependencyOnElmtId(rmElmtId);
        this.__password.purgeDependencyOnElmtId(rmElmtId);
        this.__newPassword.purgeDependencyOnElmtId(rmElmtId);
        this.__confirmPassword.purgeDependencyOnElmtId(rmElmtId);
        this.__message.purgeDependencyOnElmtId(rmElmtId);
        this.__messageTone.purgeDependencyOnElmtId(rmElmtId);
        this.__busy.purgeDependencyOnElmtId(rmElmtId);
        this.__focusedField.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__recoveryMode.aboutToBeDeleted();
        this.__initialMessage.aboutToBeDeleted();
        this.__mode.aboutToBeDeleted();
        this.__email.aboutToBeDeleted();
        this.__password.aboutToBeDeleted();
        this.__newPassword.aboutToBeDeleted();
        this.__confirmPassword.aboutToBeDeleted();
        this.__message.aboutToBeDeleted();
        this.__messageTone.aboutToBeDeleted();
        this.__busy.aboutToBeDeleted();
        this.__focusedField.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private onAuthenticated: () => void;
    private onPasswordUpdated: () => void;
    private __recoveryMode: SynchedPropertySimpleOneWayPU<boolean>;
    get recoveryMode() {
        return this.__recoveryMode.get();
    }
    set recoveryMode(newValue: boolean) {
        this.__recoveryMode.set(newValue);
    }
    private __initialMessage: SynchedPropertySimpleOneWayPU<string>;
    get initialMessage() {
        return this.__initialMessage.get();
    }
    set initialMessage(newValue: string) {
        this.__initialMessage.set(newValue);
    }
    private __mode: ObservedPropertySimplePU<string>;
    get mode() {
        return this.__mode.get();
    }
    set mode(newValue: string) {
        this.__mode.set(newValue);
    }
    private __email: ObservedPropertySimplePU<string>;
    get email() {
        return this.__email.get();
    }
    set email(newValue: string) {
        this.__email.set(newValue);
    }
    private __password: ObservedPropertySimplePU<string>;
    get password() {
        return this.__password.get();
    }
    set password(newValue: string) {
        this.__password.set(newValue);
    }
    private __newPassword: ObservedPropertySimplePU<string>;
    get newPassword() {
        return this.__newPassword.get();
    }
    set newPassword(newValue: string) {
        this.__newPassword.set(newValue);
    }
    private __confirmPassword: ObservedPropertySimplePU<string>;
    get confirmPassword() {
        return this.__confirmPassword.get();
    }
    set confirmPassword(newValue: string) {
        this.__confirmPassword.set(newValue);
    }
    private __message: ObservedPropertySimplePU<string>;
    get message() {
        return this.__message.get();
    }
    set message(newValue: string) {
        this.__message.set(newValue);
    }
    private __messageTone: ObservedPropertySimplePU<string>;
    get messageTone() {
        return this.__messageTone.get();
    }
    set messageTone(newValue: string) {
        this.__messageTone.set(newValue);
    }
    private __busy: ObservedPropertySimplePU<boolean>;
    get busy() {
        return this.__busy.get();
    }
    set busy(newValue: boolean) {
        this.__busy.set(newValue);
    }
    private __focusedField: ObservedPropertySimplePU<string>;
    get focusedField() {
        return this.__focusedField.get();
    }
    set focusedField(newValue: string) {
        this.__focusedField.set(newValue);
    }
    private authOptions: UiSegmentOption[];
    aboutToAppear(): void {
        if (this.recoveryMode)
            this.mode = 'recovery';
        if (this.initialMessage) {
            this.message = this.initialMessage;
            this.messageTone = 'info';
        }
    }
    private fieldBorder(field: string): Resource {
        if (this.focusedField === field)
            return DesignTokens.forest;
        return DesignTokens.outline;
    }
    private async submit(): Promise<void> {
        if (!this.email.trim() || !this.password) {
            this.message = '请输入邮箱和密码。';
            this.messageTone = 'error';
            return;
        }
        if (this.password.length < 6) {
            this.message = '密码至少需要 6 个字符。';
            this.messageTone = 'error';
            return;
        }
        this.busy = true;
        this.message = this.mode === 'login' ? '正在登录…' : '正在创建账户…';
        this.messageTone = 'info';
        try {
            if (this.mode === 'login') {
                await AuthService.signIn(this.email, this.password);
                this.message = '登录成功。';
                this.messageTone = 'success';
                this.onAuthenticated();
            }
            else {
                const needsConfirmation = await AuthService.signUp(this.email, this.password);
                if (needsConfirmation) {
                    this.message = '账户已创建。请检查邮箱并点击验证链接，Rexique 将自动完成验证。';
                    this.messageTone = 'success';
                    this.mode = 'login';
                }
                else {
                    this.message = '账户创建成功。';
                    this.messageTone = 'success';
                    this.onAuthenticated();
                }
            }
        }
        catch (error) {
            this.message = error instanceof Error ? error.message : '操作失败，请稍后重试。';
            this.messageTone = 'error';
        }
        finally {
            this.busy = false;
        }
    }
    private async resend(): Promise<void> {
        if (!this.email.trim()) {
            this.message = '请先输入邮箱地址。';
            this.messageTone = 'error';
            return;
        }
        this.busy = true;
        this.message = '正在发送验证邮件…';
        this.messageTone = 'info';
        try {
            await AuthService.resendConfirmation(this.email);
            this.message = '验证邮件已重新发送，请检查收件箱及垃圾邮件文件夹。';
            this.messageTone = 'success';
        }
        catch (error) {
            this.message = error instanceof Error ? error.message : '邮件发送失败，请稍后重试。';
            this.messageTone = 'error';
        }
        finally {
            this.busy = false;
        }
    }
    private async recover(): Promise<void> {
        if (!this.email.trim()) {
            this.message = '请先输入邮箱地址。';
            this.messageTone = 'error';
            return;
        }
        this.busy = true;
        this.message = '正在请求重置邮件…';
        this.messageTone = 'info';
        try {
            await AuthService.resetPassword(this.email);
            this.message = '如果该邮箱对应的账户存在，密码重置邮件将发送至该邮箱。';
            this.messageTone = 'success';
        }
        catch (error) {
            this.message = error instanceof Error ? error.message : '请求失败，请稍后重试。';
            this.messageTone = 'error';
        }
        finally {
            this.busy = false;
        }
    }
    private async updateRecoveredPassword(): Promise<void> {
        if (this.newPassword.length < 6) {
            this.message = '新密码至少需要 6 个字符。';
            this.messageTone = 'error';
            return;
        }
        if (this.newPassword !== this.confirmPassword) {
            this.message = '两次输入的新密码不一致。';
            this.messageTone = 'error';
            return;
        }
        this.busy = true;
        this.message = '正在更新密码…';
        this.messageTone = 'info';
        try {
            await AuthService.updatePassword(this.newPassword);
            this.message = '密码已更新，正在进入 Rexique…';
            this.messageTone = 'success';
            this.onPasswordUpdated();
        }
        catch (error) {
            this.message = error instanceof Error ? error.message : '密码更新失败，请重新申请重置邮件。';
            this.messageTone = 'error';
        }
        finally {
            this.busy = false;
        }
    }
    private BrandBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 8 });
            Column.debugLine("entry/src/main/ets/pages/AuthPage.ets(150:5)", "entry");
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.debugLine("entry/src/main/ets/pages/AuthPage.ets(151:7)", "entry");
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/AuthPage.ets(152:9)", "entry");
            Column.width(92);
            Column.height(92);
            Column.backgroundColor(DesignTokens.glassFillSoft);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(30);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777257, "type": 20000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
            Image.debugLine("entry/src/main/ets/pages/AuthPage.ets(159:9)", "entry");
            Image.width(70);
            Image.height(70);
            Image.objectFit(ImageFit.Contain);
        }, Image);
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Rexique');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(164:7)", "entry");
            Text.fontSize(30);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
            Text.letterSpacing(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('法语词汇学习空间');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(169:7)", "entry");
            Text.fontSize(13);
            Text.fontColor(DesignTokens.muted);
            Text.letterSpacing(0.5);
        }, Text);
        Text.pop();
        Column.pop();
    }
    private RecoveryView(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.debugLine("entry/src/main/ets/pages/AuthPage.ets(180:5)", "entry");
            Column.padding({ left: 26, right: 26, top: 56, bottom: 32 });
            Column.width('100%');
        }, Column);
        this.BrandBlock.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('设置新密码');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(182:7)", "entry");
            Text.fontSize(21);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
            Text.margin({ top: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('请为 Rexique 账户设置一个新密码。');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(187:7)", "entry");
            Text.fontSize(13);
            Text.fontColor(DesignTokens.muted);
            Text.margin({ bottom: 6 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.debugLine("entry/src/main/ets/pages/AuthPage.ets(192:7)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('新密码');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(193:9)", "entry");
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(DesignTokens.inkSecondary);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '至少 6 位字符', text: this.newPassword });
            TextInput.debugLine("entry/src/main/ets/pages/AuthPage.ets(197:9)", "entry");
            TextInput.type(InputType.Password);
            TextInput.width('100%');
            TextInput.height(50);
            TextInput.fontSize(15);
            TextInput.fontColor(DesignTokens.ink);
            TextInput.placeholderColor(DesignTokens.muted);
            TextInput.backgroundColor(DesignTokens.glassFillSoft);
            TextInput.backgroundBlurStyle(DesignTokens.glassBlur);
            TextInput.borderRadius(DesignTokens.radiusMd);
            TextInput.border({ width: 1.5, color: this.fieldBorder('newPassword') });
            TextInput.padding({ left: 14, right: 14 });
            TextInput.onFocus(() => { this.focusedField = 'newPassword'; });
            TextInput.onBlur(() => { this.focusedField = ''; });
            TextInput.onChange((value: string) => { this.newPassword = value; });
        }, TextInput);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.debugLine("entry/src/main/ets/pages/AuthPage.ets(216:7)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('确认新密码');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(217:9)", "entry");
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(DesignTokens.inkSecondary);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '再次输入新密码', text: this.confirmPassword });
            TextInput.debugLine("entry/src/main/ets/pages/AuthPage.ets(221:9)", "entry");
            TextInput.type(InputType.Password);
            TextInput.width('100%');
            TextInput.height(50);
            TextInput.fontSize(15);
            TextInput.fontColor(DesignTokens.ink);
            TextInput.placeholderColor(DesignTokens.muted);
            TextInput.backgroundColor(DesignTokens.glassFillSoft);
            TextInput.backgroundBlurStyle(DesignTokens.glassBlur);
            TextInput.borderRadius(DesignTokens.radiusMd);
            TextInput.border({ width: 1.5, color: this.fieldBorder('confirmPassword') });
            TextInput.padding({ left: 14, right: 14 });
            TextInput.onFocus(() => { this.focusedField = 'confirmPassword'; });
            TextInput.onBlur(() => { this.focusedField = ''; });
            TextInput.onChange((value: string) => { this.confirmPassword = value; });
        }, TextInput);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/AuthPage.ets(240:7)", "entry");
            Button.width('100%');
            Button.height(50);
            Button.backgroundColor(DesignTokens.glassAccent);
            Button.backgroundBlurStyle(DesignTokens.glassBlur);
            Button.border({ width: 1, color: DesignTokens.glassBorder });
            Button.borderRadius(DesignTokens.radiusPill);
            Button.margin({ top: 8 });
            Button.enabled(!this.busy);
            Button.onClick(() => { this.updateRecoveredPassword(); });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.debugLine("entry/src/main/ets/pages/AuthPage.ets(241:9)", "entry");
            Row.justifyContent(FlexAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.busy) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.debugLine("entry/src/main/ets/pages/AuthPage.ets(243:13)", "entry");
                        LoadingProgress.width(16);
                        LoadingProgress.height(16);
                        LoadingProgress.color(DesignTokens.onPrimary);
                    }, LoadingProgress);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('更新密码');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(248:11)", "entry");
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.onPrimary);
        }, Text);
        Text.pop();
        Row.pop();
        Button.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiNotice(this, { message: this.message, tone: this.messageTone }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AuthPage.ets", line: 265, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            message: this.message,
                            tone: this.messageTone
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        message: this.message, tone: this.messageTone
                    });
                }
            }, { name: "UiNotice" });
        }
        Column.pop();
    }
    private AuthForm(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.debugLine("entry/src/main/ets/pages/AuthPage.ets(273:5)", "entry");
            Column.padding({ left: 26, right: 26, top: 56, bottom: 32 });
            Column.width('100%');
        }, Column);
        this.BrandBlock.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.debugLine("entry/src/main/ets/pages/AuthPage.ets(276:7)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('欢迎回来');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(277:9)", "entry");
            Text.fontSize(21);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
            Text.margin({ top: 10 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('每天一点点，把法语变成你的表达。');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(282:9)", "entry");
            Text.fontSize(13);
            Text.fontColor(DesignTokens.muted);
        }, Text);
        Text.pop();
        Column.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiSegmentedControl(this, {
                        options: this.authOptions,
                        selectedKey: this.mode,
                        onSelect: (key: string) => {
                            this.mode = key;
                            this.message = '';
                            this.messageTone = 'info';
                        }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AuthPage.ets", line: 289, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            options: this.authOptions,
                            selectedKey: this.mode,
                            onSelect: (key: string) => {
                                this.mode = key;
                                this.message = '';
                                this.messageTone = 'info';
                            }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        options: this.authOptions,
                        selectedKey: this.mode
                    });
                }
            }, { name: "UiSegmentedControl" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.debugLine("entry/src/main/ets/pages/AuthPage.ets(299:7)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.width('100%');
            Column.margin({ top: 4 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('邮箱地址');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(300:9)", "entry");
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(DesignTokens.inkSecondary);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: 'name@example.com', text: this.email });
            TextInput.debugLine("entry/src/main/ets/pages/AuthPage.ets(304:9)", "entry");
            TextInput.type(InputType.Email);
            TextInput.width('100%');
            TextInput.height(50);
            TextInput.fontSize(15);
            TextInput.fontColor(DesignTokens.ink);
            TextInput.placeholderColor(DesignTokens.muted);
            TextInput.backgroundColor(DesignTokens.glassFillSoft);
            TextInput.backgroundBlurStyle(DesignTokens.glassBlur);
            TextInput.borderRadius(DesignTokens.radiusMd);
            TextInput.border({ width: 1.5, color: this.fieldBorder('email') });
            TextInput.padding({ left: 14, right: 14 });
            TextInput.onFocus(() => { this.focusedField = 'email'; });
            TextInput.onBlur(() => { this.focusedField = ''; });
            TextInput.onChange((value: string) => { this.email = value; });
        }, TextInput);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.debugLine("entry/src/main/ets/pages/AuthPage.ets(324:7)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('密码');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(325:9)", "entry");
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(DesignTokens.inkSecondary);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '至少 6 位字符', text: this.password });
            TextInput.debugLine("entry/src/main/ets/pages/AuthPage.ets(329:9)", "entry");
            TextInput.type(InputType.Password);
            TextInput.width('100%');
            TextInput.height(50);
            TextInput.fontSize(15);
            TextInput.fontColor(DesignTokens.ink);
            TextInput.placeholderColor(DesignTokens.muted);
            TextInput.backgroundColor(DesignTokens.glassFillSoft);
            TextInput.backgroundBlurStyle(DesignTokens.glassBlur);
            TextInput.borderRadius(DesignTokens.radiusMd);
            TextInput.border({ width: 1.5, color: this.fieldBorder('password') });
            TextInput.padding({ left: 14, right: 14 });
            TextInput.onFocus(() => { this.focusedField = 'password'; });
            TextInput.onBlur(() => { this.focusedField = ''; });
            TextInput.onChange((value: string) => { this.password = value; });
        }, TextInput);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithChild();
            Button.debugLine("entry/src/main/ets/pages/AuthPage.ets(348:7)", "entry");
            Button.width('100%');
            Button.height(50);
            Button.backgroundColor(DesignTokens.glassAccent);
            Button.backgroundBlurStyle(DesignTokens.glassBlur);
            Button.border({ width: 1, color: DesignTokens.glassBorder });
            Button.borderRadius(DesignTokens.radiusPill);
            Button.margin({ top: 8 });
            Button.enabled(!this.busy);
            Button.onClick(() => { this.submit(); });
        }, Button);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.debugLine("entry/src/main/ets/pages/AuthPage.ets(349:9)", "entry");
            Row.justifyContent(FlexAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.busy) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.debugLine("entry/src/main/ets/pages/AuthPage.ets(351:13)", "entry");
                        LoadingProgress.width(16);
                        LoadingProgress.height(16);
                        LoadingProgress.color(DesignTokens.onPrimary);
                    }, LoadingProgress);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.mode === 'login' ? '登录' : '创建账户');
            Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(356:11)", "entry");
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.onPrimary);
        }, Text);
        Text.pop();
        Row.pop();
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.mode === 'login') {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.debugLine("entry/src/main/ets/pages/AuthPage.ets(374:9)", "entry");
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('重新发送验证邮件');
                        Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(375:11)", "entry");
                        Text.fontSize(12);
                        Text.fontColor(DesignTokens.lake);
                        Text.padding({ top: 8, bottom: 8, right: 8 });
                        Text.onClick(() => { this.resend(); });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                        Blank.debugLine("entry/src/main/ets/pages/AuthPage.ets(380:11)", "entry");
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('忘记密码');
                        Text.debugLine("entry/src/main/ets/pages/AuthPage.ets(381:11)", "entry");
                        Text.fontSize(12);
                        Text.fontColor(DesignTokens.lake);
                        Text.padding({ top: 8, bottom: 8, left: 8 });
                        Text.onClick(() => { this.recover(); });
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
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiNotice(this, { message: this.message, tone: this.messageTone }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AuthPage.ets", line: 390, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            message: this.message,
                            tone: this.messageTone
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        message: this.message, tone: this.messageTone
                    });
                }
            }, { name: "UiNotice" });
        }
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/AuthPage.ets(397:5)", "entry");
            Scroll.scrollBar(BarState.Off);
            Scroll.width('100%');
            Scroll.height('100%');
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/AuthPage.ets(398:7)", "entry");
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.mode === 'recovery') {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.RecoveryView.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.AuthForm.bind(this)();
                });
            }
        }, If);
        If.pop();
        Column.pop();
        Scroll.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
