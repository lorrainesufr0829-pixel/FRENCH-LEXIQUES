import { DesignTokens } from '../constants/DesignTokens';

@Component
export struct HomePage {
  build() {
    Scroll() {
      Column({ space: 22 }) {
        Column({ space: 6 }) {
          Text('BONJOUR !')
            .fontSize(11)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.lake)
            .letterSpacing(2)
          Text('今天，继续积累你的法语。')
            .fontSize(25)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.forestDeep)
          Text('每一次复习，都会让表达更自然。')
            .fontSize(14)
            .fontColor(DesignTokens.muted)
        }
        .alignItems(HorizontalAlign.Start)
        .width('100%')

        Column({ space: 12 }) {
          Text('今日学习')
            .fontSize(17)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.ink)
          Row() {
            Column({ space: 5 }) {
              Text('学习目标')
                .fontSize(12)
                .fontColor(DesignTokens.muted)
              Text('等待同步')
                .fontSize(19)
                .fontWeight(FontWeight.Bold)
                .fontColor(DesignTokens.forest)
            }
            .alignItems(HorizontalAlign.Start)
            .layoutWeight(1)
            Column({ space: 5 }) {
              Text('复习进度')
                .fontSize(12)
                .fontColor(DesignTokens.muted)
              Text('登录后查看')
                .fontSize(15)
                .fontColor(DesignTokens.ink)
            }
            .alignItems(HorizontalAlign.Start)
            .layoutWeight(1)
          }
          .padding(18)
          .backgroundColor(DesignTokens.softGreen)
          .borderRadius(18)
          .width('100%')
        }
        .alignItems(HorizontalAlign.Start)
        .width('100%')

        Column({ space: 10 }) {
          Text('开始学习')
            .fontSize(17)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.ink)
          Row() {
            Text('✦')
              .fontSize(22)
              .fontColor(DesignTokens.forest)
            Column({ space: 4 }) {
              Text('进入今日训练')
                .fontSize(16)
                .fontWeight(FontWeight.Medium)
                .fontColor(DesignTokens.ink)
              Text('新词、复习与薄弱词汇')
                .fontSize(12)
                .fontColor(DesignTokens.muted)
            }
            .alignItems(HorizontalAlign.Start)
            .layoutWeight(1)
            Text('›')
              .fontSize(25)
              .fontColor(DesignTokens.lake)
          }
          .padding(18)
          .backgroundColor(DesignTokens.surface)
          .borderRadius(18)
          .width('100%')
        }
        .alignItems(HorizontalAlign.Start)
        .width('100%')

        Text('Rexique · apprendre chaque jour')
          .fontSize(11)
          .fontColor(DesignTokens.muted)
          .width('100%')
          .textAlign(TextAlign.Center)
      }
      .padding({ left: 22, right: 22, top: 34, bottom: 28 })
      .width('100%')
    }
    .scrollBar(BarState.Off)
    .width('100%')
    .height('100%')
  }
}
