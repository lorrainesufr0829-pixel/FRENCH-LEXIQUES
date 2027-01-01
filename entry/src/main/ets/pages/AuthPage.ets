import { BusinessError } from '@kit.BasicServicesKit';
import { DesignTokens } from '../constants/DesignTokens';
import { AuthService } from '../services/AuthService';
import { UiNotice, UiSegmentOption, UiSegmentedControl } from '../components/UiKit';
import {
  getHeaderLabelColor, getHeaderMetaColor, getHeaderShadowColor, getHeaderTitleColor
} from '../themes/ThemeManager';


@Component
export struct  AuthPage {
  onAuthenticated: () => void = () => {};
  onPasswordUpdated: () => void = () => {};
  @Prop recoveryMode: boolean = false;
  @Prop initialMessage: string = '';
  @State mode: string = 'login';
  @State email: string = '';
  @State password: string = '';
  @State newPassword: string = '';
  @State confirmPassword: string = '';
  @State message: string = '';
  @State messageTone: string = 'info';
  @State busy: boolean = false;
  @State focusedField: string = '';
  @Consume('themeRevision') themeRevision: number;
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';

  private authOptions: UiSegmentOption[] = [
    { key: 'login', label: '登录' },
    { key: 'signup', label: '注册' }
  ];

  aboutToAppear(): void {
    if (this.recoveryMode) this.mode = 'recovery';
    if (this.initialMessage) {
      this.message = this.initialMessage;
      this.messageTone = 'info';
    }
  }

  private fieldBorder(field: string): ResourceColor {

    if (this.focusedField === field) {
      return DesignTokens.borderFocused;
    }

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
      } else {
        const needsConfirmation = await AuthService.signUp(this.email, this.password);
        if (needsConfirmation) {
          this.message = '账户已创建。请检查邮箱并点击验证链接，Rexique 将自动完成验证。';
          this.messageTone = 'success';
          this.mode = 'login';
        } else {
          this.message = '账户创建成功。';
          this.messageTone = 'success';
          this.onAuthenticated();
        }
      }
    } catch (error) {
      const err = error as BusinessError;
      const detail: string = err.message ? err.message : '操作失败，请稍后重试。';
      this.message = detail;
      this.messageTone = 'error';
      console.error('Rexique auth submit failed: ' + detail);
    } finally {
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
    } catch (error) {
      this.message = error instanceof Error ? error.message : '邮件发送失败，请稍后重试。';
      this.messageTone = 'error';
    } finally {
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
    } catch (error) {
      this.message = error instanceof Error ? error.message : '请求失败，请稍后重试。';
      this.messageTone = 'error';
    } finally {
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
    } catch (error) {
      this.message = error instanceof Error ? error.message : '密码更新失败，请重新申请重置邮件。';
      this.messageTone = 'error';
    } finally {
      this.busy = false;
    }
  }

  @Builder
  private BrandBlock() {
    Column({ space: 8 }) {
      Stack({ alignContent: Alignment.Center }) {
        Column()
          .width(92)
          .height(92)
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(30)
        Image($r('app.media.mascot_default'))
          .width(70)
          .height(70)
          .objectFit(ImageFit.Contain)
      }
      Text('Rexique')
        .fontSize(30)
        .fontWeight(FontWeight.Bold)
        .fontColor(getHeaderTitleColor(this.currentThemeKey))
        .letterSpacing(1)
        .textShadow({
          radius: 12,
          color: getHeaderShadowColor(this.currentThemeKey),
          offsetX: 0,
          offsetY: 2
        })
      Text('法语词汇学习空间')
        .fontSize(13)
        .fontColor(getHeaderMetaColor(this.currentThemeKey))
        .letterSpacing(0.5)
        .textShadow({
          radius: 8,
          color: getHeaderShadowColor(this.currentThemeKey),
          offsetX: 0,
          offsetY: 1
        })
    }
    .width('100%')
    .alignItems(HorizontalAlign.Center)
  }

  @Builder
  private RecoveryView() {
    Column({ space: 14 }) {
      this.BrandBlock()
      Text('设置新密码')
        .fontSize(21)
        .fontWeight(FontWeight.Bold)
        .fontColor(getHeaderTitleColor(this.currentThemeKey))
        .margin({ top: 8 })
        .textShadow({
          radius: 12,
          color: getHeaderShadowColor(this.currentThemeKey),
          offsetX: 0,
          offsetY: 2
        })
      Text('请为 Rexique 账户设置一个新密码。')
        .fontSize(13)
        .fontColor(getHeaderMetaColor(this.currentThemeKey))
        .margin({ bottom: 6 })
        .textShadow({
          radius: 8,
          color: getHeaderShadowColor(this.currentThemeKey),
          offsetX: 0,
          offsetY: 1
        })

      Column({ space: 6 }) {
        Text('新密码')
          .fontSize(12)
          .fontWeight(FontWeight.Medium)
          .fontColor(getHeaderLabelColor(this.currentThemeKey))
          .textShadow({
            radius: 8,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 1
          })
        TextInput({ placeholder: '至少 6 位字符', text: this.newPassword })
          .type(InputType.Password)
          .width('100%')
          .height(50)
          .fontSize(15)
          .fontColor(DesignTokens.ink)
          .placeholderColor(DesignTokens.muted)
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .borderRadius(DesignTokens.radiusMd)
          .border({ width: 1.5, color: this.fieldBorder('newPassword') })
          .padding({ left: 14, right: 14 })
          .onFocus(() => { this.focusedField = 'newPassword'; })
          .onBlur(() => { this.focusedField = ''; })
          .onChange((value: string) => { this.newPassword = value; })
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      Column({ space: 6 }) {
        Text('确认新密码')
          .fontSize(12)
          .fontWeight(FontWeight.Medium)
          .fontColor(getHeaderLabelColor(this.currentThemeKey))
          .textShadow({
            radius: 8,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 1
          })
        TextInput({ placeholder: '再次输入新密码', text: this.confirmPassword })
          .type(InputType.Password)
          .width('100%')
          .height(50)
          .fontSize(15)
          .fontColor(DesignTokens.ink)
          .placeholderColor(DesignTokens.muted)
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .borderRadius(DesignTokens.radiusMd)
          .border({ width: 1.5, color: this.fieldBorder('confirmPassword') })
          .padding({ left: 14, right: 14 })
          .onFocus(() => { this.focusedField = 'confirmPassword'; })
          .onBlur(() => { this.focusedField = ''; })
          .onChange((value: string) => { this.confirmPassword = value; })
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      Button() {
        Row({ space: 8 }) {
          if (this.busy) {
            LoadingProgress()
              .width(16)
              .height(16)
              .color(DesignTokens.onPrimary)
          }
          Text('更新密码')
            .fontSize(15)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.textOnGlass)
        }
        .justifyContent(FlexAlign.Center)
      }
      .width('100%')
      .height(50)
      .backgroundColor(DesignTokens.glassAccent)
      .backgroundBlurStyle(DesignTokens.glassBlur)
      .border({ width: 1, color: DesignTokens.glassBorder })
      .borderRadius(DesignTokens.radiusPill)
      .margin({ top: 8 })
      .enabled(!this.busy)
      .onClick(() => { this.updateRecoveredPassword(); })

      UiNotice({ message: this.message, tone: this.messageTone })
    }
    .padding({ left: 26, right: 26, top: 56, bottom: 32 })
    .width('100%')
  }

  @Builder
  private AuthForm() {
    Column({ space: 14 }) {
      this.BrandBlock()

      Column({ space: 6 }) {
        Text('欢迎回来')
          .fontSize(21)
          .fontWeight(FontWeight.Bold)
          .fontColor(getHeaderTitleColor(this.currentThemeKey))
          .margin({ top: 10 })
          .textShadow({
            radius: 12,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 2
          })
        Text('每天一点点，把法语变成你的表达。')
          .fontSize(13)
          .fontColor(getHeaderMetaColor(this.currentThemeKey))
          .textShadow({
            radius: 8,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 1
          })
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      UiSegmentedControl({
        options: this.authOptions,
        selectedKey: this.mode,
        onSelect: (key: string) => {
          this.mode = key;
          this.message = '';
          this.messageTone = 'info';
        }
      })

      Column({ space: 6 }) {
        Text('邮箱地址')
          .fontSize(12)
          .fontWeight(FontWeight.Medium)
          .fontColor(getHeaderLabelColor(this.currentThemeKey))
          .textShadow({
            radius: 8,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 1
          })
        TextInput({ placeholder: 'name@example.com', text: this.email })
          .type(InputType.Email)
          .width('100%')
          .height(50)
          .fontSize(15)
          .fontColor(DesignTokens.ink)
          .placeholderColor(DesignTokens.muted)
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .borderRadius(DesignTokens.radiusMd)
          .border({ width: 1.5, color: this.fieldBorder('email') })
          .padding({ left: 14, right: 14 })
          .onFocus(() => { this.focusedField = 'email'; })
          .onBlur(() => { this.focusedField = ''; })
          .onChange((value: string) => { this.email = value; })
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')
      .margin({ top: 4 })

      Column({ space: 6 }) {
        Text('密码')
          .fontSize(12)
          .fontWeight(FontWeight.Medium)
          .fontColor(getHeaderLabelColor(this.currentThemeKey))
          .textShadow({
            radius: 8,
            color: getHeaderShadowColor(this.currentThemeKey),
            offsetX: 0,
            offsetY: 1
          })
        TextInput({ placeholder: '至少 6 位字符', text: this.password })
          .type(InputType.Password)
          .width('100%')
          .height(50)
          .fontSize(15)
          .fontColor(DesignTokens.ink)
          .placeholderColor(DesignTokens.muted)
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .borderRadius(DesignTokens.radiusMd)
          .border({ width: 1.5, color: this.fieldBorder('password') })
          .padding({ left: 14, right: 14 })
          .onFocus(() => { this.focusedField = 'password'; })
          .onBlur(() => { this.focusedField = ''; })
          .onChange((value: string) => { this.password = value; })
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      Button() {
        Row({ space: 8 }) {
          if (this.busy) {
            LoadingProgress()
              .width(16)
              .height(16)
              .color(DesignTokens.onPrimary)
          }
          Text(this.mode === 'login' ? '登录' : '创建账户')
            .fontSize(15)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.textOnGlass)
        }
        .justifyContent(FlexAlign.Center)
      }
      .width('100%')
      .height(50)
      .backgroundColor(DesignTokens.glassAccent)
      .backgroundBlurStyle(DesignTokens.glassBlur)
      .border({ width: 1, color: DesignTokens.glassBorder })
      .borderRadius(DesignTokens.radiusPill)
      .margin({ top: 8 })
      .enabled(!this.busy)
      .onClick(() => { this.submit(); })

      if (this.mode === 'login') {
        Row() {
          Text('重新发送验证邮件')
            .fontSize(12)
            .fontColor(getHeaderLabelColor(this.currentThemeKey))
            .textShadow({
              radius: 8,
              color: getHeaderShadowColor(this.currentThemeKey),
              offsetX: 0,
              offsetY: 1
            })
            .padding({ top: 8, bottom: 8, right: 8 })
            .onClick(() => { this.resend(); })
          Blank()
          Text('忘记密码')
            .fontSize(12)
            .fontColor(getHeaderLabelColor(this.currentThemeKey))
            .textShadow({
              radius: 8,
              color: getHeaderShadowColor(this.currentThemeKey),
              offsetX: 0,
              offsetY: 1
            })
            .padding({ top: 8, bottom: 8, left: 8 })
            .onClick(() => { this.recover(); })
        }
        .width('100%')
      }

      UiNotice({ message: this.message, tone: this.messageTone })
    }
    .padding({ left: 26, right: 26, top: 56, bottom: 32 })
    .width('100%')
  }

  build() {
    Scroll() {
      Column() {
        if (this.mode === 'recovery') {
          this.RecoveryView()
        } else {
          this.AuthForm()
        }
      }
      .width('100%')
    }
    .scrollBar(BarState.Off)
    .width('100%')
    .height('100%')
  }
}
