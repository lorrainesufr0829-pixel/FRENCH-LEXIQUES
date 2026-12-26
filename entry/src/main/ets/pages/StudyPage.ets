import { DesignTokens } from '../constants/DesignTokens';

@Component
export struct StudyPage {
  build() {
    Column({ space: 18 }) {
      Column({ space: 5 }) {
        Text('学习训练')
          .fontSize(25)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        Text('按照记忆节奏，稳步掌握词汇。')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      Column({ space: 12 }) {
        this.TrainingOption('今日复习', '优先处理已经到期的复习词汇', '↻')
        this.TrainingOption('学习新词', '按主题和目标词书逐步学习', '＋')
        this.TrainingOption('薄弱词汇', '重新练习容易遗忘的内容', '◇')
        this.TrainingOption('考试词书', 'DELF、DALF 与专题词汇训练', '▤')
      }
      .width('100%')
      Blank()
    }
    .padding({ left: 22, right: 22, top: 34, bottom: 18 })
    .width('100%')
    .height('100%')
  }

  @Builder
  private TrainingOption(title: string, description: string, symbol: string) {
    Row({ space: 13 }) {
      Text(symbol)
        .fontSize(22)
        .fontColor(DesignTokens.forest)
        .width(30)
        .textAlign(TextAlign.Center)
      Column({ space: 4 }) {
        Text(title)
          .fontSize(15)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.ink)
        Text(description)
          .fontSize(12)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)
      Text('›')
        .fontSize(23)
        .fontColor(DesignTokens.lake)
    }
    .padding(17)
    .backgroundColor(DesignTokens.surface)
    .borderRadius(16)
    .width('100%')
  }
}
