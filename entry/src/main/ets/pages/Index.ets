import { DesignTokens } from '../constants/DesignTokens';
import { AppTabBar } from '../components/AppTabBar';
import { HomePage } from './HomePage';
import { LibraryPage } from './LibraryPage';
import { StudyPage } from './StudyPage';
import { StatisticsPage } from './StatisticsPage';
import { SettingsPage } from './SettingsPage';
import { AuthPage } from './AuthPage';
import { common } from '@kit.AbilityKit';
import { AuthService, AuthUser } from '../services/AuthService';
import EntryAbility from '../entryability/EntryAbility'
import { RexiqueThemeConfig } from '../themes/ThemeConfig';
import { ThemeManager } from '../themes/ThemeManager';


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
  @State autoStartStudy: boolean = false;
  @State currentTheme: RexiqueThemeConfig = ThemeManager.getCurrentTheme();
  @Provide('themeRevision') themeRevision: number = 0;

  async aboutToAppear(): Promise<void> {
    AuthService.setSessionExpiredHandler(() => { this.handleSessionExpired(); });
    EntryAbility.authUriHandler = (uri: string) => { this.processAuthCallback(uri); };
    try {

      await ThemeManager.initialize(
        getContext(this) as common.UIAbilityContext
      );
      this.currentTheme = ThemeManager.getCurrentTheme();
      this.themeRevision += 1;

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
    } catch (error) {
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

  build() {
    Stack({ alignContent: Alignment.TopStart }) {
      Column()
        .width('100%')
        .height('100%')
        .backgroundImage(this.currentTheme.backgroundImage)
        .backgroundImageSize(ImageSize.Cover)
        .backgroundImagePosition(Alignment.Top)
        .hitTestBehavior(HitTestMode.None)
        .expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM])

      if (!this.initialized) {
        Column({ space: 14 }) {
          Stack({ alignContent: Alignment.Center }) {
            Column()
              .width(108)
              .height(108)
              .backgroundColor(DesignTokens.glassFillSoft)
              .backgroundBlurStyle(DesignTokens.glassBlur)
              .border({ width: 1, color: DesignTokens.glassBorder })
              .borderRadius(54)
            Image($r('app.media.mascot_default'))
              .width(84)
              .height(84)
              .objectFit(ImageFit.Contain)
          }
          Text('Rexique')
            .fontSize(28)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.forestDeep)
            .letterSpacing(1)
            .textShadow({ radius: 12, color: '#D9FFFFFF', offsetX: 0, offsetY: 2 })
          Text('apprendre chaque jour')
            .fontSize(13)
            .fontColor(DesignTokens.muted)
          LoadingProgress()
            .width(26)
            .height(26)
            .color(DesignTokens.forest)
            .margin({ top: 12 })
        }
        .width('100%')
        .height('100%')
        .justifyContent(FlexAlign.Center)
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
                autoStart: this.autoStartStudy,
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

          AppTabBar({
            selectedIndex: this.selectedTab,
            onSelect: (index: number) => { this.selectTab(index); }
          })
        }
        .width('100%')
        .height('100%')
      }
    }
    .width('100%')
    .height('100%')
    .backgroundColor(this.currentTheme.colors.background)
  }
}
