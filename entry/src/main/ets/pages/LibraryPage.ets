import { DesignTokens } from '../constants/DesignTokens';
import { SupabaseDataService, VocabularyCategory, ExamCollection, PersonalBook } from '../services/SupabaseDataService';
import { Vocabulary } from '../models/Vocabulary';
import {
  getHeaderLabelColor, getHeaderMetaColor, getHeaderShadowColor
} from '../themes/ThemeManager';
import {
  UiNotice, UiPageHeader, UiSegmentOption, UiSegmentedControl, UiStatusView
} from '../components/UiKit';

@Component
export struct LibraryPage {
  onStartCollection: (collectionId: string, title: string) => void = (_id: string, _title: string) => {};
  @State words: Vocabulary[] = [];
  @State categories: VocabularyCategory[] = [];
  @State collections: ExamCollection[] = [];
  @State personalBooks: PersonalBook[] = [];
  @State joinedCollectionIds: string[] = [];
  @State searchText: string = '';
  @State activeSection: string = 'words';
  @State loading: boolean = true;
  @State refreshing: boolean = false;
  @State busyCollectionId: string = '';
  @State selectedCategoryId: number = 0;
  @State showCategoryForm: boolean = false;
  @State newCategoryName: string = '';
  @State newCategoryType: string = 'collection';
  @State renamingCategoryId: number = 0;
  @State renameDraft: string = '';
  @State categoryBusy: boolean = false;
  @State loadError: string = '';
  @State actionError: string = '';
  @State infoMessage: string = '';
  @Consume('themeRevision') themeRevision: number;
  @StorageProp('currentThemeKey') currentThemeKey: string = 'theme1';


  private sectionOptions: UiSegmentOption[] = [
    { key: 'words', label: '我的单词' },
    { key: 'personal', label: '个人词书' },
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
        SupabaseDataService.getJoinedCollectionIds(),
        SupabaseDataService.getPersonalBooks()
      ]);
      this.words = results[0];
      this.categories = results[1];
      this.collections = results[2];
      this.joinedCollectionIds = results[3];
      this.personalBooks = results[4];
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
      this.personalBooks = await SupabaseDataService.getPersonalBooks();
      this.infoMessage = '已加入词书「' + item.title + '」，可以在个人词书中开始训练。';
    } catch (error) {
      this.actionError = error instanceof Error ? error.message : '加入词书失败。';
    } finally {
      this.busyCollectionId = '';
    }
  }

  private findCategory(id: number): VocabularyCategory | undefined {
    for (let i = 0; i < this.categories.length; i += 1) {
      if (this.categories[i].id === id) return this.categories[i];
    }
    return undefined;
  }

  private selectedCategoryName(): string {
    const category = this.findCategory(this.selectedCategoryId);
    return category ? category.name : '';
  }

  private wordInCategory(word: Vocabulary, category: VocabularyCategory): boolean {
    if (word.categoryIds && word.categoryIds.indexOf(category.id) >= 0) return true;
    if (word.categoryNames && word.categoryNames.indexOf(category.name) >= 0) return true;
    if (category.category_type === 'level') return (word.partOfSpeech || '') === category.name;
    return (word.topic || '') === category.name;
  }

  private categoryWordCount(category: VocabularyCategory): number {
    let count = 0;
    this.words.forEach((word: Vocabulary) => {
      if (this.wordInCategory(word, category)) count += 1;
    });
    return count;
  }

  private selectedCategoryWords(): Vocabulary[] {
    if (this.selectedCategoryId === 0) return this.words;
    const category = this.findCategory(this.selectedCategoryId);
    if (!category) return [];
    return this.words.filter((word: Vocabulary) => this.wordInCategory(word, category));
  }

  private categoryNameExists(name: string, type: string, excludeId: number): boolean {
    const target = name.trim().toLowerCase();
    for (let i = 0; i < this.categories.length; i += 1) {
      const item = this.categories[i];
      if (item.id === excludeId) continue;
      if (item.category_type === type && item.name.trim().toLowerCase() === target) return true;
    }
    return false;
  }

  private selectCategory(id: number): void {
    this.selectedCategoryId = id;
    this.renamingCategoryId = 0;
    this.renameDraft = '';
    this.actionError = '';
    this.infoMessage = '';
  }

  private startRenameCategory(category: VocabularyCategory): void {
    this.renamingCategoryId = category.id;
    this.renameDraft = category.name;
    this.actionError = '';
    this.infoMessage = '';
  }

  private cancelRenameCategory(): void {
    this.renamingCategoryId = 0;
    this.renameDraft = '';
  }

  private async createCategory(): Promise<void> {
    if (this.categoryBusy) return;
    const name = this.newCategoryName.trim();
    if (!name) {
      this.actionError = '请输入分类名称。';
      return;
    }
    if (this.categoryNameExists(name, this.newCategoryType, 0)) {
      this.actionError = '同类型的同名分类已存在。';
      return;
    }
    this.categoryBusy = true;
    this.actionError = '';
    this.infoMessage = '';
    try {
      await SupabaseDataService.createCategory(name, this.newCategoryType);
      this.categories = await SupabaseDataService.getCategories();
      this.newCategoryName = '';
      this.newCategoryType = 'collection';
      this.showCategoryForm = false;
      this.infoMessage = '已新增分类「' + name + '」。';
    } catch (error) {
      this.actionError = error instanceof Error ? error.message : '新增分类失败。';
    } finally {
      this.categoryBusy = false;
    }
  }

  private async submitRenameCategory(): Promise<void> {
    if (this.categoryBusy) return;
    const category = this.findCategory(this.selectedCategoryId);
    if (!category) return;
    const name = this.renameDraft.trim();
    if (!name) {
      this.actionError = '请输入新的分类名称。';
      return;
    }
    if (name === category.name) {
      this.cancelRenameCategory();
      return;
    }
    if (this.categoryNameExists(name, category.category_type, category.id)) {
      this.actionError = '同类型的同名分类已存在。';
      return;
    }
    this.categoryBusy = true;
    this.actionError = '';
    this.infoMessage = '';
    try {
      await SupabaseDataService.renameCategory(category, name);
      const results = await Promise.all([
        SupabaseDataService.getCategories(),
        SupabaseDataService.getVocabulary()
      ]);
      this.categories = results[0];
      this.words = results[1];
      this.cancelRenameCategory();
      this.infoMessage = '分类已重命名为「' + name + '」。';
    } catch (error) {
      this.actionError = error instanceof Error ? error.message : '分类重命名失败。';
    } finally {
      this.categoryBusy = false;
    }
  }

  private confirmDeleteSelectedCategory(): void {
    const category = this.findCategory(this.selectedCategoryId);
    if (!category || this.categoryBusy) return;
    this.getUIContext().showAlertDialog({
      title: '删除分类',
      message: '确定删除分类「' + category.name + '」吗？关联的词汇不会被删除，但会移除与该分类的关联。',
      primaryButton: {
        value: '取消',
        action: () => {}
      },
      secondaryButton: {
        value: '删除',
        fontColor: DesignTokens.error,
        action: () => { this.deleteSelectedCategory(); }
      }
    });
  }

  private async deleteSelectedCategory(): Promise<void> {
    if (this.categoryBusy) return;
    const category = this.findCategory(this.selectedCategoryId);
    if (!category) return;
    this.categoryBusy = true;
    this.actionError = '';
    this.infoMessage = '';
    try {
      await SupabaseDataService.deleteCategory(category);
      this.selectedCategoryId = 0;
      this.cancelRenameCategory();
      await this.loadLibrary(false);
      this.infoMessage = '已删除分类「' + category.name + '」。';
    } catch (error) {
      this.actionError = error instanceof Error ? error.message : '删除分类失败。';
    } finally {
      this.categoryBusy = false;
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
        .fontColor(item.isMastered ? DesignTokens.forest : DesignTokens.muted)
        .padding({ left: 8, right: 8, top: 4, bottom: 4 })
        .backgroundColor(item.isMastered ? DesignTokens.glassAccentSoft : DesignTokens.glassFillSoft)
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
        .fontColor([this.selectedCategoryId === item.id ? DesignTokens.onPrimary : DesignTokens.lake])
      Text(item.name)
        .fontSize(13)
        .fontWeight(this.selectedCategoryId === item.id ? FontWeight.Bold : FontWeight.Medium)
        .fontColor(this.selectedCategoryId === item.id ? DesignTokens.onPrimary : DesignTokens.ink)
      Text(this.categoryWordCount(item).toString())
        .fontSize(11)
        .fontColor(this.selectedCategoryId === item.id ? DesignTokens.onPrimary : DesignTokens.textBrand)
      Text(item.category_type === 'level' ? '等级' : '分类')
        .fontSize(10)
        .fontColor(this.selectedCategoryId === item.id ? DesignTokens.onPrimary : DesignTokens.muted)
        .padding({ left: 5, right: 5, top: 2, bottom: 2 })
        .backgroundColor(DesignTokens.glassFillSoft)
        .border({ width: 1, color: DesignTokens.glassBorderSoft })
        .borderRadius(DesignTokens.radiusPill)
    }
    .padding({ left: 12, right: 10, top: 9, bottom: 9 })
    .backgroundColor(this.selectedCategoryId === item.id ? DesignTokens.glassAccent : DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .borderRadius(DesignTokens.radiusPill)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .onClick(() => { this.selectCategory(item.id); })
  }

  @Builder
  private CategoryTypeChip(label: string, type: string) {
    Text(label)
      .fontSize(12)
      .fontWeight(this.newCategoryType === type ? FontWeight.Bold : FontWeight.Medium)
      .fontColor(this.newCategoryType === type ? DesignTokens.onPrimary : DesignTokens.inkSecondary)
      .padding({ left: 12, right: 12, top: 7, bottom: 7 })
      .backgroundColor(this.newCategoryType === type ? DesignTokens.glassAccent : DesignTokens.glassFillSoft)
      .border({ width: 1, color: DesignTokens.glassBorder })
      .borderRadius(DesignTokens.radiusPill)
      .onClick(() => { this.newCategoryType = type; })
  }

  @Builder
  private CategoryForm() {
    Column({ space: 10 }) {
      Text('新建分类')
        .fontSize(14)
        .fontWeight(FontWeight.Bold)
        .fontColor(DesignTokens.ink)
        .width('100%')
      TextInput({ placeholder: '输入分类名称', text: this.newCategoryName })
        .width('100%')
        .height(44)
        .fontSize(14)
        .fontColor(DesignTokens.ink)
        .placeholderColor(DesignTokens.muted)
        .backgroundColor(DesignTokens.glassFillSoft)
        .border({ width: 1, color: DesignTokens.glassBorder })
        .borderRadius(DesignTokens.radiusMd)
        .padding({ left: 12, right: 12 })
        .onChange((value: string) => { this.newCategoryName = value; })
      Row({ space: 8 }) {
        Text('类型')
          .fontSize(12)
          .fontColor(DesignTokens.muted)
        this.CategoryTypeChip('词汇分类', 'collection')
        this.CategoryTypeChip('等级', 'level')
      }
      .width('100%')
      Row({ space: 10 }) {
        Button(this.categoryBusy ? '正在创建…' : '创建分类')
          .layoutWeight(1)
          .height(42)
          .fontSize(14)
          .fontWeight(FontWeight.Bold)
          .fontColor(DesignTokens.textOnGlass)
          .backgroundColor(DesignTokens.glassAccent)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(DesignTokens.radiusPill)
          .enabled(!this.categoryBusy)
          .onClick(() => { this.createCategory(); })
        Button('取消')
          .layoutWeight(1)
          .height(42)
          .fontSize(14)
          .fontColor(DesignTokens.textBrand)
          .backgroundColor(DesignTokens.glassFillSoft)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(DesignTokens.radiusPill)
          .enabled(!this.categoryBusy)
          .onClick(() => {
            this.showCategoryForm = false;
            this.newCategoryName = '';
            this.newCategoryType = 'collection';
          })
      }
      .width('100%')
    }
    .padding(14)
    .width('100%')
    .backgroundColor(DesignTokens.glassFill)
    .backgroundBlurStyle(DesignTokens.glassBlur)
    .border({ width: 1, color: DesignTokens.glassBorder })
    .borderRadius(DesignTokens.radiusLg)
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
  private PersonalBookCard(item: PersonalBook) {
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
            Text(item.wordCount.toString() + ' 词')
              .fontSize(11)
              .fontColor(DesignTokens.textBrand)
              .padding({ left: 7, right: 7, top: 2, bottom: 2 })
              .backgroundColor(DesignTokens.glassFillSoft)
              .border({ width: 1, color: DesignTokens.glassBorderSoft })
              .borderRadius(DesignTokens.radiusPill)
            Text(item.currentGroup > 0 ? '当前第 ' + item.currentGroup.toString() + ' 组' : '尚未开始训练')
              .fontSize(11)
              .fontColor(DesignTokens.textBrand)
              .padding({ left: 7, right: 7, top: 2, bottom: 2 })
              .backgroundColor(DesignTokens.glassFillSoft)
              .border({ width: 1, color: DesignTokens.glassBorderSoft })
              .borderRadius(DesignTokens.radiusPill)
            if (item.groupSize !== null) {
              Text('每组 ' + ((item.groupSize || 0)).toString() + ' 词')
                .fontSize(11)
                .fontColor(DesignTokens.textBrand)
                .padding({ left: 7, right: 7, top: 2, bottom: 2 })
                .backgroundColor(DesignTokens.glassFillSoft)
                .border({ width: 1, color: DesignTokens.glassBorderSoft })
                .borderRadius(DesignTokens.radiusPill)
            }
          }
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)
      }
      .width('100%')

      Button() {
        Row({ space: 6 }) {
          SymbolGlyph($r('sys.symbol.play_fill'))
            .fontSize(13)
            .fontColor([DesignTokens.onPrimary])
          Text('继续训练')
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
  private PersonalBooksSection() {
    if (this.personalBooks.length === 0) {
      UiStatusView({
        emptyIcon: $r('sys.symbol.square_grid_2x2'),
        emptyTitle: '还没有个人词书',
        emptyBody: '前往“考试词书”选择一本加入，即可在这里继续专属训练。'
      })
    } else {
      ForEach(this.personalBooks, (item: PersonalBook) => {
        this.PersonalBookCard(item);
      }, (item: PersonalBook) => item.id)
    }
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
    Column({ space: 12 }) {
      Row({ space: 10 }) {
        Column({ space: 2 }) {
          Text('分类与词汇')
            .fontSize(15)
            .fontWeight(FontWeight.Bold)
            .fontColor(getHeaderLabelColor(this.currentThemeKey))
            .textShadow({
              radius: 8,
              color: getHeaderShadowColor(this.currentThemeKey),
              offsetX: 0,
              offsetY: 1
            })
          Text('选择一个分类可筛选其中的单词')
            .fontSize(11)
            .fontColor(getHeaderMetaColor(this.currentThemeKey))
            .textShadow({
              radius: 8,
              color: getHeaderShadowColor(this.currentThemeKey),
              offsetX: 0,
              offsetY: 1
            })
        }
        .alignItems(HorizontalAlign.Start)
        .layoutWeight(1)
        Text(this.showCategoryForm ? '收起' : '＋ 新建分类')
          .fontSize(12)
          .fontWeight(FontWeight.Medium)
          .fontColor(DesignTokens.textBrand)
          .padding({ left: 12, right: 12, top: 8, bottom: 8 })
          .backgroundColor(DesignTokens.glassFillSoft)
          .backgroundBlurStyle(DesignTokens.glassBlur)
          .border({ width: 1, color: DesignTokens.glassBorder })
          .borderRadius(DesignTokens.radiusPill)
          .onClick(() => {
            this.showCategoryForm = !this.showCategoryForm;
            this.actionError = '';
          })
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)

      if (this.showCategoryForm) {
        this.CategoryForm()
      }

      if (this.categories.length === 0) {
        UiStatusView({
          emptyIcon: $r('sys.symbol.doc_text'),
          emptyTitle: '还没有分类',
          emptyBody: '可以点击“新建分类”创建一个分类。'
        })
      } else {
        Flex({ wrap: FlexWrap.Wrap }) {
          Column() {
            Row({ space: 6 }) {
              SymbolGlyph($r('sys.symbol.square_grid_2x2'))
                .fontSize(13)
                .fontColor([this.selectedCategoryId === 0 ? DesignTokens.onPrimary : DesignTokens.lake])
              Text('全部单词')
                .fontSize(13)
                .fontWeight(this.selectedCategoryId === 0 ? FontWeight.Bold : FontWeight.Medium)
                .fontColor(this.selectedCategoryId === 0 ? DesignTokens.onPrimary : DesignTokens.ink)
              Text(this.words.length.toString())
                .fontSize(11)
                .fontColor(this.selectedCategoryId === 0 ? DesignTokens.onPrimary : DesignTokens.textBrand)
            }
            .padding({ left: 12, right: 12, top: 9, bottom: 9 })
            .backgroundColor(this.selectedCategoryId === 0 ? DesignTokens.glassAccent : DesignTokens.glassFill)
            .backgroundBlurStyle(DesignTokens.glassBlur)
            .borderRadius(DesignTokens.radiusPill)
            .border({ width: 1, color: DesignTokens.glassBorder })
            .onClick(() => { this.selectCategory(0); })
          }
          .margin({ right: 8, bottom: 8 })

          ForEach(this.categories, (item: VocabularyCategory) => {
            Column() {
              this.CategoryChip(item);
            }
            .margin({ right: 8, bottom: 8 })
          }, (item: VocabularyCategory) => item.id.toString())
        }
        .width('100%')
      }

      if (this.categoryBusy) {
        Row({ space: 6 }) {
          LoadingProgress()
            .width(14)
            .height(14)
            .color(DesignTokens.forest)
          Text('正在同步分类…')
            .fontSize(11)
            .fontColor(DesignTokens.muted)
        }
        .width('100%')
      }

      Column({ space: 10 }) {
        Row({ space: 10 }) {
          Column({ space: 2 }) {
            Text(this.selectedCategoryId === 0 ? '全部单词' : this.selectedCategoryName())
              .fontSize(16)
              .fontWeight(FontWeight.Bold)
              .fontColor(DesignTokens.forestDeep)
              .maxLines(1)
              .textOverflow({ overflow: TextOverflow.Ellipsis })
            Text(this.selectedCategoryWords().length.toString() + ' 个词汇')
              .fontSize(11)
              .fontColor(DesignTokens.muted)
          }
          .alignItems(HorizontalAlign.Start)
          .layoutWeight(1)
          if (this.selectedCategoryId !== 0) {
            Text('重命名')
              .fontSize(12)
              .fontColor(DesignTokens.textBrand)
              .padding({ left: 8, right: 8, top: 6, bottom: 6 })
              .backgroundColor(DesignTokens.glassFillSoft)
              .border({ width: 1, color: DesignTokens.glassBorderSoft })
              .borderRadius(DesignTokens.radiusPill)
              .onClick(() => {
                const category = this.findCategory(this.selectedCategoryId);
                if (category) this.startRenameCategory(category);
              })
            Text('删除')
              .fontSize(12)
              .fontColor(DesignTokens.error)
              .padding({ left: 8, right: 8, top: 6, bottom: 6 })
              .backgroundColor(DesignTokens.glassErrorBg)
              .border({ width: 1, color: DesignTokens.glassBorderSoft })
              .borderRadius(DesignTokens.radiusPill)
              .onClick(() => { this.confirmDeleteSelectedCategory(); })
          }
        }
        .width('100%')
        .alignItems(VerticalAlign.Center)

        if (this.selectedCategoryId !== 0 && this.renamingCategoryId === this.selectedCategoryId) {
          Row({ space: 8 }) {
            TextInput({ placeholder: '新的分类名称', text: this.renameDraft })
              .layoutWeight(1)
              .height(42)
              .fontSize(14)
              .fontColor(DesignTokens.ink)
              .placeholderColor(DesignTokens.muted)
              .backgroundColor(DesignTokens.glassFillSoft)
              .border({ width: 1, color: DesignTokens.glassBorder })
              .borderRadius(DesignTokens.radiusMd)
              .padding({ left: 12, right: 12 })
              .onChange((value: string) => { this.renameDraft = value; })
            Button(this.categoryBusy ? '保存中…' : '保存')
              .height(42)
              .fontSize(13)
              .fontWeight(FontWeight.Bold)
              .fontColor(DesignTokens.textOnGlass)
              .backgroundColor(DesignTokens.glassAccent)
              .borderRadius(DesignTokens.radiusPill)
              .enabled(!this.categoryBusy)
              .onClick(() => { this.submitRenameCategory(); })
            Text('取消')
              .fontSize(13)
              .fontColor(DesignTokens.muted)
              .padding({ left: 6, right: 6, top: 8, bottom: 8 })
              .onClick(() => { this.cancelRenameCategory(); })
          }
          .width('100%')
        }

        if (this.selectedCategoryWords().length === 0) {
          UiStatusView({
            emptyIcon: $r('sys.symbol.doc_text'),
            emptyTitle: '该分类下还没有单词',
            emptyBody: '在网页版导入单词时选择这个分类，或为该分类添加词汇。'
          })
        } else {
          ForEach(this.selectedCategoryWords(), (item: Vocabulary) => {
            this.WordRow(item);
          }, (item: Vocabulary) => item.id)
        }
      }
      .padding(14)
      .width('100%')
      .backgroundColor(DesignTokens.glassFillSoft)
      .backgroundBlurStyle(DesignTokens.glassBlur)
      .border({ width: 1, color: DesignTokens.glassBorder })
      .borderRadius(DesignTokens.radiusLg)
    }
    .width('100%')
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
              } else if (this.activeSection === 'personal') {
                this.PersonalBooksSection()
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
