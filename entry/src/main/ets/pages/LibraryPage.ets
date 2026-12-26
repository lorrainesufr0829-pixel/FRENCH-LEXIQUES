import { DesignTokens } from '../constants/DesignTokens';

@Component
export struct LibraryPage {
  build() {
    Column({ space: 18 }) {
      Column({ space: 5 }) {
        Text('词汇中心')
          .fontSize(25)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        Text('整理、探索并积累你的法语词汇。')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      Row() {
        Text('搜索单词或释义')
          .fontSize(14)
          .fontColor(DesignTokens.muted)
        Blank()
        Text('⌕')
          .fontSize(21)
          .fontColor(DesignTokens.lake)
      }
      .padding(15)
      .backgroundColor(DesignTokens.surface)
      .borderRadius(14)
      .width('100%')

      Column({ space: 8 }) {
        Text('我的词库')
          .fontSize(17)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.ink)
        Text('连接账户后，这里将显示你的个人词汇、分类和考试词书。')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
          .lineHeight(21)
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
