import { DesignTokens } from '../constants/DesignTokens';
import { HomePage } from './HomePage';
import { LibraryPage } from './LibraryPage';
import { StudyPage } from './StudyPage';
import { StatisticsPage } from './StatisticsPage';
import { SettingsPage } from './SettingsPage';

@Entry
@Component
struct Index {
  @State selectedTab: number = 0;

  private tabLabels: string[] = ['首页', '词库', '学习', '统计', '设置'];
  private tabSymbols: string[] = ['⌂', '文', '✦', '▥', '⚙'];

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
          SettingsPage()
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
