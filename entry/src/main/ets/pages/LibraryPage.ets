import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService, VocabularyCategory, ExamCollection } from '../services/SupabaseDataService';
import { Vocabulary } from '../models/Vocabulary';

@Component
export struct LibraryPage {
  onStartCollection: (collectionId: string, title: string) => void = (_id: string, _title: string) => {};
  @State words: Vocabulary[] = [];
  @State categories: VocabularyCategory[] = [];
  @State collections: ExamCollection[] = [];
  @State joinedCollectionIds: string[] = [];
  @State searchText: string = '';
  @State activeSection: string = 'words';
  @State loading: boolean = true;
  @State busyCollectionId: string = '';
  @State errorMessage: string = '';
  @State infoMessage: string = '';

  async aboutToAppear(): Promise<void> {
    await this.loadLibrary();
  }

  private async loadLibrary(): Promise<void> {
    this.loading = true;
    this.errorMessage = '';
    try {
      const results = await Promise.all([
        SupabaseDataService.getVocabulary(),
        SupabaseDataService.getCategories(),
        SupabaseDataService.getPublishedCollections(),
        SupabaseDataService.getJoinedCollectionIds()
      ]);
      this.words = results[0];
      this.categories = results[1];
      this.collections = results[2];
      this.joinedCollectionIds = results[3];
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

  private async joinCollection(item: ExamCollection): Promise<void> {
    if (this.busyCollectionId) return;
    this.busyCollectionId = item.id;
    this.infoMessage = '';
    this.errorMessage = '';
    try {
      await SupabaseDataService.joinCollection(item.id);
      this.joinedCollectionIds = await SupabaseDataService.getJoinedCollectionIds();
      this.infoMessage = '已加入词书「' + item.title + '」。';
    } catch (error) {
      this.errorMessage = error instanceof Error ? error.message : '加入词书失败。';
    } finally {
      this.busyCollectionId = '';
    }
  }

  @Builder
  private SectionButton(label: string, section: string) {
    Text(label)
      .fontSize(12)
      .fontWeight(this.activeSection === section ? FontWeight.Bold : FontWeight.Regular)
      .fontColor(this.activeSection === section ? Color.White : DesignTokens.forest)
      .padding({ left: 13, right: 13, top: 10, bottom: 10 })
      .backgroundColor(this.activeSection === section ? DesignTokens.forest : DesignTokens.softGreen)
      .borderRadius(18)
      .onClick(() => { this.activeSection = section; this.infoMessage = ''; })
  }

  build() {
    Column({ space: 13 }) {
      Column({ space: 5 }) {
        Text('词汇中心')
          .fontSize(25)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.forestDeep)
        Text('个人词汇、分类与考试词书')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
      }
      .alignItems(HorizontalAlign.Start)
      .width('100%')

      Row({ space: 7 }) {
        this.SectionButton('我的单词', 'words')
        this.SectionButton('分类', 'categories')
        this.SectionButton('考试词书', 'books')
      }
      .width('100%')

      if (this.activeSection === 'words') {
        TextInput({ placeholder: '搜索法语单词、释义或分类', text: this.searchText })
          .width('100%')
          .height(46)
          .backgroundColor(DesignTokens.surface)
          .borderRadius(13)
          .onChange((value: string) => { this.searchText = value; })
      }

      if (this.loading) {
        Column({ space: 10 }) {
          Progress({ value: 0, total: 100 })
          Text('正在同步词库数据…')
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
          .padding(12)
        Button('重新加载')
          .onClick(() => { this.loadLibrary(); })
      } else if (this.activeSection === 'words') {
        if (this.words.length === 0) {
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
      } else if (this.activeSection === 'categories') {
        Scroll() {
          Column({ space: 10 }) {
            ForEach(this.categories, (item: VocabularyCategory) => {
              Row() {
                Text(item.name)
                  .fontSize(14)
                  .fontColor(DesignTokens.ink)
                  .layoutWeight(1)
                Text(item.category_type === 'level' ? '等级' : '分类')
                  .fontSize(11)
                  .fontColor(DesignTokens.lake)
              }
              .padding(15)
              .backgroundColor(DesignTokens.surface)
              .borderRadius(13)
              .width('100%')
            }, (item: VocabularyCategory) => item.id.toString())
          }
          .width('100%')
          .padding({ bottom: 16 })
        }
        .scrollBar(BarState.Off)
        .layoutWeight(1)
        .width('100%')
      } else {
        Scroll() {
          Column({ space: 10 }) {
            ForEach(this.collections, (item: ExamCollection) => {
              Column({ space: 7 }) {
                Text(item.title)
                  .fontSize(16)
                  .fontWeight(FontWeight.Medium)
                  .fontColor(DesignTokens.forestDeep)
                Text((item.subtitle || item.description || item.level) + ' · ' + item.word_count.toString() + ' 词')
                  .fontSize(12)
                  .fontColor(DesignTokens.muted)
                if (this.joinedCollectionIds.indexOf(item.id) >= 0) {
                  Button('开始词书训练')
                    .width('100%')
                    .height(40)
                    .backgroundColor(DesignTokens.forest)
                    .fontColor(Color.White)
                    .onClick(() => { this.onStartCollection(item.id, item.title); })
                } else {
                  Button(this.busyCollectionId === item.id ? '正在加入…' : '加入词书')
                    .width('100%')
                    .height(40)
                    .backgroundColor(DesignTokens.softGreen)
                    .fontColor(DesignTokens.forest)
                    .enabled(!this.busyCollectionId)
                    .onClick(() => { this.joinCollection(item); })
                }
              }
              .padding(15)
              .backgroundColor(DesignTokens.surface)
              .borderRadius(14)
              .width('100%')
            }, (item: ExamCollection) => item.id)
          }
          .width('100%')
          .padding({ bottom: 16 })
        }
        .scrollBar(BarState.Off)
        .layoutWeight(1)
        .width('100%')
      }
      if (this.infoMessage) {
        Text(this.infoMessage)
          .fontSize(12)
          .fontColor(DesignTokens.forest)
      }
    }
    .padding({ left: 20, right: 20, top: 28, bottom: 14 })
    .width('100%')
    .height('100%')
  }
}
