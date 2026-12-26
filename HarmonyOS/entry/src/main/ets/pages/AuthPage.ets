import { DesignTokens } from '../constants/DesignTokens';
import { AuthService } from '../services/AuthService';

@Component
export struct AuthPage {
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
  @State busy: boolean = false;

  aboutToAppear(): void {
    if (this.recoveryMode) this.mode = 'recovery';
    if (this.initialMessage) this.message = this.initialMessage;
  }

  private async submit(): Promise<void> {
    if (!this.email.trim() || !this.password) {
      this.message = '请输入邮箱和密码。';
      return;
    }
    if (this.password.length < 6) {
      this.message = '密码至少需要 6 个字符。';
      return;
    }
    this.busy = true;
    this.message = this.mode === 'login' ? '正在登录…' : '正在创建账户…';
    try {
      if (this.mode === 'login') {
        await AuthService.signIn(this.email, this.password);
        this.message = '登录成功。';
        this.onAuthenticated();
      } else {
        const needsConfirmation = await AuthService.signUp(this.email, this.password);
        if (needsConfirmation) {
          this.message = '账户已创建。请检查邮箱并点击验证链接，Rexique 将自动完成验证。';
          this.mode = 'login';
        } else {
          this.message = '账户创建成功。';
          this.onAuthenticated();
        }
      }
    } catch (error) {
      this.message = error instanceof Error ? error.message : '操作失败，请稍后重试。';
    } finally {
      this.busy = false;
    }
  }

  private async resend(): Promise<void> {
    if (!this.email.trim()) {
      this.message = '请先输入邮箱地址。';
      return;
    }
    this.busy = true;
    try {
      await AuthService.resendConfirmation(this.email);
      this.message = '验证邮件已重新发送，请检查收件箱及垃圾邮件文件夹。';
    } catch (error) {
      this.message = error instanceof Error ? error.message : '邮件发送失败，请稍后重试。';
    } finally {
      this.busy = false;
    }
  }

  private async recover(): Promise<void> {
    if (!this.email.trim()) {
      this.message = '请先输入邮箱地址。';
      return;
    }
    this.busy = true;
    try {
      await AuthService.resetPassword(this.email);
      this.message = '如果该邮箱对应的账户存在，密码重置邮件将发送至该邮箱。';
    } catch (error) {
      this.message = error instanceof Error ? error.message : '请求失败，请稍后重试。';
    } finally {
      this.busy = false;
    }
  }

  private async updateRecoveredPassword(): Promise<void> {
    if (this.newPassword.length < 6) {
      this.message = '新密码至少需要 6 个字符。';
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.message = '两次输入的新密码不一致。';
      return;
    }
    this.busy = true;
    this.message = '正在更新密码…';
    try {
      await AuthService.updatePassword(this.newPassword);
      this.message = '密码已更新，正在进入 Rexique…';
      this.onPasswordUpdated();
    } catch (error) {
      this.message = error instanceof Error ? error.message : '密码更新失败，请重新申请重置邮件。';
    } finally {
      this.busy = false;
    }
  }

  build() {
    if (this.mode === 'recovery') {
      Column({ space: 14 }) {
        Image($r('app.media.mascot_default'))
          .width(76)
          .height(76)
          .objectFit(ImageFit.Contain)
        Text('设置新密码')
          .fontSize(25)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        Text('请为 Rexique 账户设置一个新密码。')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
        TextInput({ placeholder: '新密码（至少 6 位）', text: this.newPassword })
          .type(InputType.Password)
          .width('100%')
          .height(52)
          .backgroundColor(DesignTokens.surface)
          .borderRadius(12)
          .onChange((value: string) => { this.newPassword = value; })
        TextInput({ placeholder: '再次输入新密码', text: this.confirmPassword })
          .type(InputType.Password)
          .width('100%')
          .height(52)
          .backgroundColor(DesignTokens.surface)
          .borderRadius(12)
          .onChange((value: string) => { this.confirmPassword = value; })
        Button('更新密码')
          .width('100%')
          .height(50)
          .backgroundColor(DesignTokens.forest)
          .fontColor(Color.White)
          .borderRadius(14)
          .enabled(!this.busy)
          .onClick(() => { this.updateRecoveredPassword(); })
        Text(this.message)
          .fontSize(12)
          .fontColor(DesignTokens.forest)
          .width('100%')
          .textAlign(TextAlign.Center)
      }
      .padding({ left: 28, right: 28, top: 52, bottom: 28 })
      .width('100%')
      .height('100%')
      .justifyContent(FlexAlign.Center)
      .backgroundColor(DesignTokens.canvas)
    } else {
      Column() {
        Column({ space: 8 }) {
          Image($r('app.media.mascot_default'))
            .width(76)
            .height(76)
            .objectFit(ImageFit.Contain)
          Text('Rexique')
            .fontSize(30)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.forestDeep)
          Text('法语词汇学习空间')
            .fontSize(13)
            .fontColor(DesignTokens.muted)
        }
        .margin({ bottom: 28 })

        Row() {
          Text('登录')
            .fontColor(this.mode === 'login' ? DesignTokens.forest : DesignTokens.muted)
            .fontWeight(FontWeight.Bold)
            .layoutWeight(1)
            .textAlign(TextAlign.Center)
            .padding(12)
            .onClick(() => { this.mode = 'login'; this.message = ''; })
          Text('注册')
            .fontColor(this.mode === 'signup' ? DesignTokens.forest : DesignTokens.muted)
            .fontWeight(FontWeight.Bold)
            .layoutWeight(1)
            .textAlign(TextAlign.Center)
            .padding(12)
            .onClick(() => { this.mode = 'signup'; this.message = ''; })
        }
        .backgroundColor(DesignTokens.softGreen)
        .borderRadius(14)

        TextInput({ placeholder: '邮箱地址', text: this.email })
          .type(InputType.Email)
          .width('100%')
          .height(52)
          .backgroundColor(DesignTokens.surface)
          .borderRadius(12)
          .margin({ top: 20 })
          .onChange((value: string) => { this.email = value; })

        TextInput({ placeholder: '密码', text: this.password })
          .type(InputType.Password)
          .width('100%')
          .height(52)
          .backgroundColor(DesignTokens.surface)
          .borderRadius(12)
          .margin({ top: 12 })
          .onChange((value: string) => { this.password = value; })

        Button(this.mode === 'login' ? '登录' : '创建账户')
          .width('100%')
          .height(50)
          .backgroundColor(DesignTokens.forest)
          .fontColor(Color.White)
          .borderRadius(14)
          .margin({ top: 22 })
          .enabled(!this.busy)
          .onClick(() => { this.submit(); })

        if (this.mode === 'login') {
          Row() {
            Text('重新发送验证邮件')
              .fontSize(12)
              .fontColor(DesignTokens.lake)
              .onClick(() => { this.resend(); })
            Blank()
            Text('忘记密码')
              .fontSize(12)
              .fontColor(DesignTokens.lake)
              .onClick(() => { this.recover(); })
          }
          .width('100%')
          .margin({ top: 16 })
        }

        Text(this.message)
          .fontSize(12)
          .fontColor(DesignTokens.forest)
          .width('100%')
          .textAlign(TextAlign.Center)
          .margin({ top: 18 })
      }
      .padding({ left: 28, right: 28, top: 52, bottom: 28 })
      .width('100%')
      .height('100%')
      .justifyContent(FlexAlign.Center)
      .backgroundColor(DesignTokens.canvas)
    }
  }
}
