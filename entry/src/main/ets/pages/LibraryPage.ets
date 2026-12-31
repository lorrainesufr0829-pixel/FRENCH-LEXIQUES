import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService, VocabularyCategory, ExamCollection } from '../services/SupabaseDataService';
import { Vocabulary } from '../models/Vocabulary';
import {
  UiNotice, UiPageHeader, UiSegmentOption, UiSegmentedControl, UiStatusView
} from '../components/UiKit';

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
  @State refreshing: boolean = false;
  @State busyCollectionId: string = '';
  @State loadError: string = '';
  @State actionError: string = '';
  @State infoMessage: string = '';
  @Consume('themeRevision') themeRevision: number;


  private sectionOptions: UiSegmentOption[] = [
    { key: 'words', label: '我的单词' },
    { key: 'categories', label: '分类' },
    { key: 'books', label: '考试词书' }
  ];

  async aboutToAppear(): Promise<void> {
    await this.loadLibrary();
  }

  private async loadLibrary(showLoading: boolean = true): Promise<void> {
    if (showLoading) this.loading = true;
    this.loadError = '';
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
      this.loadError = error instanceof Error ? error.message : '词库加载失败，请稍后重试。';
    } finally {
      this.loading = false;
    }
  }

  private async refreshLibrary(): Promise<void> {
    this.refreshing = true;
    this.actionError = '';
    await this.loadLibrary(false);
    this.refreshing = false;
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

  private wordInitial(word: string): string {
    if (!word) return '·';
    return word.substring(0, 1).toUpperCase();
  }

  private titleInitial(title: string): string {
    if (!title) return '·';
    return title.substring(0, 1).toUpperCase();
  }

  private isJoined(collectionId: string): boolean {
    return this.joinedCollectionIds.indexOf(collectionId) >= 0;
  }

  private async joinCollection(item: ExamCollection): Promise<void> {
    if (this.busyCollectionId) return;
    this.busyCollectionId = item.id;
    this.infoMessage = '';
    this.actionError = '';
    try {
      await SupabaseDataService.joinCollection(item.id);
      this.joinedCollectionIds = await SupabaseDataService.getJoinedCollectionIds();
      this.infoMessage = '已加入词书「' + item.title + '」，可以立即开始训练。';
    } catch (error) {
      this.actionError = error instanceof Error ? error.message : '加入词书失败。';
    } finally {
      this.busyCollectionId = '';
    }
  }

  @Builder
  private SearchBar() {
    Row({ space: 8 }) {
      SymbolGlyph($r('sys.symbol.magnifyingglass'))
        .fontSize(17)
        .fontColor([DesignTokens.muted])
      TextInput({ placeholder: '搜索法语单词、释义或分类', text: this.searchText })
        .layoutWeight(1)
        .height(44)
        .fontSize(14)
        .fontColor(DesignTokens.ink)
        .placeholderColor(DesignTokens.muted)
        .backgroundColor(Color.Transparent)
        .padding(0)
        .onChange((value: string) => { this.searchText = value; })
      if (this.searchText) {
        SymbolGlyph($r('sys.symbol.xmark_circle_fill'))
          .fontSize(17)
          .fontColor([DesignTokens.muted])
          .onClick(() => { this.searchText = ''; })
      }
    }
    .padding({ left: 14, right: 12 })
    .height(46)
    .width('100%')
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .borderRadius(DesignTokens.radiusPill)
    .border({ width: 1, color: DesignTokens.glassBorder })
  }

  @Builder
  private WordRow(item: Vocabulary) {
    Row({ space: 12 }) {
      Stack({ alignContent: Alignment.Center }) {
        Column()
          .width(42)
          .height(42)
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(14)
        Text(this.wordInitial(item.word))
          .fontSize(17)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.textBrand)
      }
      Column({ space: 4 }) {
        Text(item.word)
          .fontSize(16)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.forestDeep)
        Text(item.meaningZh || '暂无释义')
          .fontSize(13)
          .fontColor(DesignTokens.muted)
          .maxLines(1)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
        if (item.topic) {
          Text(item.topic)
            .fontSize(11)
            .fontColor(DesignTokens.textBrand)
            .padding({ left: 7, right: 7, top: 2, bottom: 2 })
            .backgroundColor(DesignTokens.glassFillSoft)
            .border({ width: 1, color: DesignTokens.glassBorderSoft })
            .borderRadius(DesignTokens.radiusPill)
        }
      }
      .alignItems(HorizontalAlign.Start)
      .layoutWeight(1)

      Text(item.isMastered ? '已掌握' : '学习中')
        .fontSize(11)
        .fontWeight(FontWeight.Medium)
        .fontColor(item.isMastered ? DesignTokens.success : DesignTokens.muted)
        .padding({ left: 8, right: 8, top: 4, bottom: 4 })
        .backgroundColor(item.isMastered ? DesignTokens.glassSuccessBg : DesignTokens.glassFillSoft)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorderSoft })
        .borderRadius(DesignTokens.radiusPill)
    }
    .padding(14)
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusMd)
    .width('100%')
    .shadow({ radius: 8, color: DesignTokens.shadow, offsetX: 0, offsetY: 2 })
  }

  @Builder
  private CategoryChip(item: VocabularyCategory) {
    Row({ space: 7 }) {
      SymbolGlyph($r('sys.symbol.doc_text'))
        .fontSize(14)
        .fontColor([DesignTokens.lake])
      Text(item.name)
        .fontSize(13)
        .fontWeight(FontWeight.Medium)
        .fontColor(DesignTokens.ink)
      Text(item.category_type === 'level' ? '等级' : '分类')
        .fontSize(11)
        .fontColor(DesignTokens.muted)
        .padding({ left: 6, right: 6, top: 2, bottom: 2 })
        .backgroundColor(DesignTokens.glassFillSoft)
        .border({ width: 1, color: DesignTokens.glassBorderSoft })
        .borderRadius(DesignTokens.radiusPill)
    }
    .padding({ left: 12, right: 10, top: 9, bottom: 9 })
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .borderRadius(DesignTokens.radiusPill)
    .border({ width: 1, color: DesignTokens.glassBorder })
  }

  @Builder
  private CollectionCard(item: ExamCollection) {
    Column({ space: 12 }) {
      Row({ space: 12 }) {
        Column({ space: 2 }) {
          Text(this.titleInitial(item.title))
            .fontSize(24)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.onHero)
          Text(item.level)
            .fontSize(9)
            .fontColor(DesignTokens.onHeroMuted)
            .maxLines(1)
        }
        .width(56)
        .height(70)
        .justifyContent(FlexAlign.Center)
        .alignItems(HorizontalAlign.Center)
        .borderRadius(14)
        .backgroundColor(DesignTokens.glassAccent)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })

        Column({ space: 5 }) {
          Text(item.title)
            .fontSize(16)
            .fontWeight(FontWeight.Bold)
            .fontColor(DesignTokens.forestDeep)
            .maxLines(1)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
          Text(item.subtitle || item.description || item.level)
            .fontSize(12)
            .fontColor(DesignTokens.muted)
            .maxLines(2)
            .lineHeight(17)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
          Row({ space: 6 }) {
            Text(item.word_count.toString() + ' 词')
              .fontSize(11)
              .fontColor(DesignTokens.textBrand)
              .padding({ left: 7, right: 7, top: 2, bottom: 2 })
              .backgroundColor(DesignTokens.glassFillSoft)
              .border({ width: 1, color: DesignTokens.glassBorderSoft })
              .borderRadius(DesignTokens.radiusPill)
            if (this.isJoined(item.id)) {
              Row({ space: 3 }) {
                SymbolGlyph($r('sys.symbol.checkmark_circle_fill'))
                  .fontSize(11)
                  .fontColor([DesignTokens.success])
                Text('已加入')
                  .fontSize(11)
                  .fontColor(DesignTokens.success)
              }
              .padding({ left: 7, right: 7, top: 2, bottom: 2 })
              .backgroundColor(DesignTokens.glassSuccessBg)
              .border({ width: 1, color: DesignTokens.glassBorderSoft })
              .borderRadius(DesignTokens.radiusPill)
            }
          }
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)
      }
      .width('100%')

      if (this.isJoined(item.id)) {
        Button() {
          Row({ space: 6 }) {
            SymbolGlyph($r('sys.symbol.play_fill'))
              .fontSize(13)
              .fontColor([DesignTokens.onPrimary])
            Text('开始词书训练')
              .fontSize(14)
              .fontWeight(FontWeight.Bold)
              .fontColor(DesignTokens.textOnGlass)
          }
          .justifyContent(FlexAlign.Center)
        }
        .width('100%')
        .height(44)
        .backgroundColor(DesignTokens.glassAccent)
        .backgroundBlurStyle(DesignTokens.glassBlur)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusPill)
        .onClick(() => { this.onStartCollection(item.id, item.title); })
      } else {
        Button(this.busyCollectionId === item.id ? '正在加入…' : '加入词书')
          .width('100%')
          .height(44)
          .fontSize(14)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.textBrand)
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(DesignTokens.radiusPill)
          .enabled(!this.busyCollectionId)
          .onClick(() => { this.joinCollection(item); })
      }
    }
    .padding(14)
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusLg)
    .width('100%')
    .shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 3 })
  }

  @Builder
  private WordsSection() {
    if (this.words.length === 0) {
      UiStatusView({
        emptyIcon: $r('sys.symbol.bookmark'),
        emptyTitle: '词库还是空的',
        emptyBody: '你可以先在网页版导入或添加词汇，之后在这里同步练习。'
      })
    } else if (this.filteredWords().length === 0) {
      UiStatusView({
        emptyIcon: $r('sys.symbol.magnifyingglass'),
        emptyTitle: '没有找到匹配的单词',
        emptyBody: '换个关键词试试，支持搜索法语、中文释义和分类。'
      })
    } else {
      ForEach(this.filteredWords(), (item: Vocabulary) => {
        this.WordRow(item);
      }, (item: Vocabulary) => item.id)
    }
  }

  @Builder
  private CategoriesSection() {
    if (this.categories.length === 0) {
      UiStatusView({
        emptyIcon: $r('sys.symbol.doc_text'),
        emptyTitle: '还没有分类',
        emptyBody: '网页版创建的词汇分类会显示在这里。'
      })
    } else {
      Flex({ wrap: FlexWrap.Wrap }) {
        ForEach(this.categories, (item: VocabularyCategory) => {
          Column() {
            this.CategoryChip(item);
          }
          .margin({ right: 8, bottom: 8 })
        }, (item: VocabularyCategory) => item.id.toString())
      }
      .width('100%')
    }
  }

  @Builder
  private BooksSection() {
    if (this.collections.length === 0) {
      UiStatusView({
        emptyIcon: $r('sys.symbol.square_grid_2x2'),
        emptyTitle: '暂无公开词书',
        emptyBody: '有新发布的考试词书时会出现在这里。'
      })
    } else {
      ForEach(this.collections, (item: ExamCollection) => {
        this.CollectionCard(item);
      }, (item: ExamCollection) => item.id)
    }
  }

  build() {
    Column({ space: 12 }) {
      UiPageHeader({
        title: '词汇中心',
        subtitle: '个人词汇、分类与考试词书'
      })

      UiSegmentedControl({
        options: this.sectionOptions,
        selectedKey: this.activeSection,
        onSelect: (key: string) => {
          this.activeSection = key;
          this.infoMessage = '';
          this.actionError = '';
        }
      })

      if (this.activeSection === 'words') {
        this.SearchBar()
      }

      UiNotice({ message: this.infoMessage, tone: 'success' })
      UiNotice({ message: this.actionError, tone: 'error' })

      if (this.loading) {
        UiStatusView({ loading: true, loadingText: '正在同步词库数据…' })
      } else if (this.loadError) {
        UiStatusView({
          errorMessage: this.loadError,
          onRetry: () => { this.loadLibrary(); }
        })
      } else {
        Refresh({ refreshing: this.refreshing }) {
          Scroll() {
            Column({ space: 10 }) {
              if (this.activeSection === 'words') {
                this.WordsSection()
              } else if (this.activeSection === 'categories') {
                this.CategoriesSection()
              } else {
                this.BooksSection()
              }
            }
            .width('100%')
            .padding({ bottom: 18 })
          }
          .scrollBar(BarState.Off)
          .width('100%')
          .height('100%')
        }
        .layoutWeight(1)
        .width('100%')
        .onRefreshing(() => { this.refreshLibrary(); })
      }
    }
    .padding({ left: 20, right: 20, top: 28, bottom: 6 })
    .width('100%')
    .height('100%')
  }
}
