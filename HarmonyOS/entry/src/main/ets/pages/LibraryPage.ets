import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService } from '../services/SupabaseDataService';
import { Vocabulary } from '../models/Vocabulary';

@Component
export struct LibraryPage {
  @State words: Vocabulary[] = [];
  @State searchText: string = '';
  @State loading: boolean = true;
  @State errorMessage: string = '';

  async aboutToAppear(): Promise<void> {
    await this.loadWords();
  }

  private async loadWords(): Promise<void> {
    this.loading = true;
    this.errorMessage = '';
    try {
      this.words = await SupabaseDataService.getVocabulary();
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : '词库加载失败，请稍后重试。';
    } finally {
      this.loading = false;
    }
  }

  private filteredWords(): Vocabulary[] {
    const query = this.searchText.trim().toLowerCase();
    if (!query) return this.words;
    return this.words.filter((item: Vocabulary) =>
      item.word.toLowerCase().indexOf(query) >= 0 ||
      item.meaningZh.toLowerCase().indexOf(query) >= 0 ||
      (item.topic || '').toLowerCase().indexOf(query) >= 0
    );
  }

  build() {
    Column({ space: 14 }) {
      Column({ space: 5 }) {
        Text('词汇中心')
          .fontSize(25)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        Text('你的个人词汇 · ' + this.words.length.toString() + ' 个单词')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      TextInput({ placeholder: '搜索法语单词、释义或分类', text: this.searchText })
        .width('100%')
        .height(48)
        .backgroundColor(DesignTokens.surface)
        .borderRadius(13)
        .onChange((value: string) => { this.searchText = value; })

      if (this.loading) {
        Column({ space: 10 }) {
          Progress()
          Text('正在同步个人词库…')
            .fontSize(13)
            .fontColor(DesignTokens.muted)
        }
        .width('100%')
        .padding(24)
      } else if (this.errorMessage) {
        Text(this.errorMessage)
          .fontSize(13)
          .fontColor('#9A5144')
          .width('100%')
          .padding(18)
        Button('重新加载')
          .onClick(() => { this.loadWords(); })
      } else if (this.words.length === 0) {
        Text('当前账户还没有个人单词。你可以先在网页版导入或添加词汇。')
          .fontSize(13)
          .lineHeight(22)
          .fontColor(DesignTokens.muted)
          .width('100%')
          .padding(18)
          .backgroundColor(DesignTokens.softGreen)
          .borderRadius(16)
      } else {
        Scroll() {
          Column({ space: 10 }) {
            ForEach(this.filteredWords(), (item: Vocabulary) => {
              Row({ space: 12 }) {
                Column({ space: 5 }) {
                  Text(item.word)
                    .fontSize(16)
                    .fontWeight(FontWeight.Medium)
                    .fontColor(DesignTokens.forestDeep)
                  Text(item.meaningZh || '暂无释义')
                    .fontSize(13)
                    .fontColor(DesignTokens.muted)
                  if (item.topic) {
                    Text(item.topic)
                      .fontSize(10)
                      .fontColor(DesignTokens.lake)
                  }
                }
                .alignItems(HorizontalAlign.Start)
                .layoutWeight(1)
                Text(item.isMastered ? '已掌握' : '学习中')
                  .fontSize(11)
                  .fontColor(item.isMastered ? DesignTokens.forest : DesignTokens.muted)
              }
              .padding(15)
              .backgroundColor(DesignTokens.surface)
              .borderRadius(14)
              .width('100%')
            }, (item: Vocabulary) => item.id)
          }
          .width('100%')
          .padding({ bottom: 16 })
        }
        .scrollBar(BarState.Off)
        .layoutWeight(1)
        .width('100%')
      }
    }
    .padding({ left: 20, right: 20, top: 28, bottom: 14 })
    .width('100%')
    .height('100%')
  }
}
