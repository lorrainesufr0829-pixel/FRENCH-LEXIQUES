import { DesignTokens } from '../constants/DesignTokens';
import { HomePage } from './HomePage';
import { LibraryPage } from './LibraryPage';
import { StudyPage } from './StudyPage';
import { StatisticsPage } from './StatisticsPage';
import { SettingsPage } from './SettingsPage';
import { AuthPage } from './AuthPage';
import { common } from '@kit.AbilityKit';
import { AuthService, AuthUser } from '../services/AuthService';
import EntryAbility from '../entryability/EntryAbility';

@Entry
@Component
struct Index {
  @State selectedTab: number = 0;
  @State initialized: boolean = false;
  @State authenticated: boolean = false;
  @State recoveryMode: boolean = false;
  @State userEmail: string = '';
  @State authMessage: string = '';
  @State selectedCollectionId: string = '';
  @State selectedCollectionTitle: string = '';

  private tabLabels: string[] = ['首页', '词库', '学习', '统计', '设置'];
  private tabSymbols: string[] = ['⌂', '文', '✦', '▥', '⚙'];

  async aboutToAppear(): Promise<void> {
    AuthService.setSessionExpiredHandler(() => { this.handleSessionExpired(); });
    EntryAbility.authUriHandler = (uri: string) => { this.processAuthCallback(uri); };
    try {
      await AuthService.initialize(getContext(this) as common.UIAbilityContext);
      const session = await AuthService.restoreSession();
      this.authenticated = session !== undefined;
      this.userEmail = session?.user.email || '';
      const pendingUri = EntryAbility.consumePendingAuthUri();
      if (pendingUri) await this.processAuthCallback(pendingUri);
    } catch (error) {
      this.authMessage = error instanceof Error ? error.message : '认证初始化失败，请重试。';
      console.error('Rexique auth initialization failed: ' + String(error));
    } finally {
      this.initialized = true;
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
    } catch (error) {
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
    } catch (error) {
      console.error('Rexique sign-out failed: ' + String(error));
    }
    this.authenticated = false;
    this.recoveryMode = false;
    this.userEmail = '';
    this.selectedCollectionId = '';
    this.selectedCollectionTitle = '';
    this.selectedTab = 0;
  }

  private startCollection(collectionId: string, title: string): void {
    this.selectedCollectionId = collectionId;
    this.selectedCollectionTitle = title;
    this.selectedTab = 2;
  }

  private startPersonalStudy(): void {
    this.selectedCollectionId = '';
    this.selectedCollectionTitle = '';
    this.selectedTab = 2;
  }

  private exitCollection(): void {
    this.selectedCollectionId = '';
    this.selectedCollectionTitle = '';
    this.selectedTab = 1;
  }

  @Builder
  private TabButton(index: number) {
    Column({ space: 3 }) {
      Text(this.tabSymbols[index])
        .fontSize(21)
        .fontColor(this.selectedTab === index ? DesignTokens.forest : DesignTokens.muted)
      Text(this.tabLabels[index])
        .fontSize(11)
        .fontColor(this.selectedTab === index ? DesignTokens.forest : DesignTokens.muted)
        .fontWeight(this.selectedTab === index ? FontWeight.Medium : FontWeight.Regular)
    }
    .layoutWeight(1)
    .height(56)
    .justifyContent(FlexAlign.Center)
    .alignItems(HorizontalAlign.Center)
    .onClick(() => { this.selectedTab = index; })
  }

  build() {
    if (!this.initialized) {
      Column({ space: 12 }) {
        Progress({ value: 0, total: 100 })
        Text('正在准备 Rexique…')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
      }
      .width('100%')
      .height('100%')
      .justifyContent(FlexAlign.Center)
      .backgroundColor(DesignTokens.canvas)
    } else if (this.recoveryMode) {
      AuthPage({ recoveryMode: true, onPasswordUpdated: () => { this.onPasswordUpdated(); } })
    } else if (!this.authenticated) {
      AuthPage({
        initialMessage: this.authMessage,
        onAuthenticated: () => { this.onAuthenticated(); }
      })
    } else {
      Column() {
        Column() {
          if (this.selectedTab === 0) {
            HomePage({ onStartStudy: () => { this.startPersonalStudy(); } })
          } else if (this.selectedTab === 1) {
            LibraryPage({ onStartCollection: (id: string, title: string) => { this.startCollection(id, title); } })
          } else if (this.selectedTab === 2) {
            StudyPage({
              collectionId: this.selectedCollectionId,
              collectionTitle: this.selectedCollectionTitle,
              onExitCollection: () => { this.exitCollection(); }
            })
          } else if (this.selectedTab === 3) {
            StatisticsPage()
          } else {
            SettingsPage({ email: this.userEmail, onSignOut: () => { this.logout(); } })
          }
        }
        .layoutWeight(1)
        .width('100%')

        Row() {
          ForEach([0, 1, 2, 3, 4], (index: number) => { this.TabButton(index); },
            (index: number) => index.toString())
        }
        .width('100%')
        .height(68)
        .padding({ left: 8, right: 8, bottom: 6 })
        .backgroundColor(DesignTokens.surface)
        .border({ width: { top: 1 }, color: '#E9EDE8' })
      }
      .width('100%')
      .height('100%')
      .backgroundColor(DesignTokens.canvas)
    }
  }
}
