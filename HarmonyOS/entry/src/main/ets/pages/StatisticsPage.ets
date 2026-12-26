import { DesignTokens } from '../constants/DesignTokens';

@Component
export struct StatisticsPage {
  build() {
    Column({ space: 16 }) {
      Column({ space: 5 }) {
        Text('学习统计')
          .fontSize(25)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        Text('持续追踪你的学习节奏与进步。')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      Column({ space: 8 }) {
        Text('你的学习数据')
          .fontSize(17)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.ink)
        Text('登录并同步学习记录后，将在这里展示每日学习量、连续学习天数、掌握词汇和复习情况。')
          .fontSize(13)
          .lineHeight(22)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(HorizontalAlign.Start)
      .padding(18)
      .backgroundColor(DesignTokens.softGreen)
      .borderRadius(18)
      .width('100%')
      Blank()
    }
    .padding({ left: 22, right: 22, top: 34, bottom: 18 })
    .width('100%')
    .height('100%')
  }
}
