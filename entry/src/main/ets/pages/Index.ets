import { DesignTokens } from '../constants/DesignTokens';
import { HomePage } from './HomePage';
import { LibraryPage } from './LibraryPage';
import { StudyPage } from './StudyPage';
import { StatisticsPage } from './StatisticsPage';
import { SettingsPage } from './SettingsPage';
import { AuthPage } from './AuthPage';
import { AuthService, AuthUser } from '../services/AuthService';

@Entry
@Component
struct Index {
  @State selectedTab: number = 0;
  @State initialized: boolean = false;
  @State authenticated: boolean = false;
  @State userEmail: string = '';

  private tabLabels: string[] = ['首页', '词库', '学习', '统计', '设置'];
  private tabSymbols: string[] = ['⌂', '文', '✦', '▥', '⚙'];

  async aboutToAppear(): Promise<void> {
    try {
      await AuthService.initialize(getContext(this));
      const session = await AuthService.restoreSession();
      this.authenticated = session !== undefined;
      this.userEmail = session?.user.email || '';
    } catch (error) {
      console.error('Rexique auth initialization failed: ' + String(error));
    } finally {
      this.initialized = true;
    }
  }

  private onAuthenticated(): void {
    const user: AuthUser | undefined = AuthService.getCurrentUser();
    this.userEmail = user?.email || '';
    this.authenticated = true;
  }

  private async logout(): Promise<void> {
    try {
      await AuthService.signOut();
    } catch (error) {
      console.error('Rexique sign-out failed: ' + String(error));
    }
    this.authenticated = false;
    this.userEmail = '';
    this.selectedTab = 0;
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
    .height(54)
    .justifyContent(FlexAlign.Center)
    .onClick(() => {
      this.selectedTab = index;
    })
  }

  build() {
    if (!this.initialized) {
      Column({ space: 12 }) {
        Progress()
        Text('正在准备 Rexique…')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
      }
      .width('100%')
      .height('100%')
      .justifyContent(FlexAlign.Center)
      .backgroundColor(DesignTokens.canvas)
    } else if (!this.authenticated) {
      AuthPage({ onAuthenticated: () => { this.onAuthenticated(); } })
    } else {
      Column() {
        Column() {
          if (this.selectedTab === 0) {
            HomePage()
          } else if (this.selectedTab === 1) {
            LibraryPage()
          } else if (this.selectedTab === 2) {
            StudyPage()
          } else if (this.selectedTab === 3) {
            StatisticsPage()
          } else {
            SettingsPage({ email: this.userEmail, onSignOut: () => { this.logout(); } })
          }
        }
        .layoutWeight(1)
        .width('100%')

        Row() {
          ForEach([0, 1, 2, 3, 4], (index: number) => {
            this.TabButton(index)
          }, (index: number) => index.toString())
        }
        .width('100%')
        .height(62)
        .backgroundColor(DesignTokens.surface)
        .border({ width: { top: 1 }, color: '#E9EDE8' })
      }
      .width('100%')
      .height('100%')
      .backgroundColor(DesignTokens.canvas)
    }
  }
}
