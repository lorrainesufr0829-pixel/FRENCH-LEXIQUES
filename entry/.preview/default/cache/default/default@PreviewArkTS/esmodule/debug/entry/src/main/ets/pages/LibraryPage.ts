if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface LibraryPage_Params {
    onStartCollection?: (collectionId: string, title: string) => void;
    words?: Vocabulary[];
    categories?: VocabularyCategory[];
    collections?: ExamCollection[];
    joinedCollectionIds?: string[];
    searchText?: string;
    activeSection?: string;
    loading?: boolean;
    refreshing?: boolean;
    busyCollectionId?: string;
    loadError?: string;
    actionError?: string;
    infoMessage?: string;
    sectionOptions?: UiSegmentOption[];
}
import { DesignTokens } from "@bundle:com.rexique.app/entry/ets/constants/DesignTokens";
import { SupabaseDataService } from "@bundle:com.rexique.app/entry/ets/services/SupabaseDataService";
import type { VocabularyCategory, ExamCollection } from "@bundle:com.rexique.app/entry/ets/services/SupabaseDataService";
import type { Vocabulary } from '../models/Vocabulary';
import { UiNotice, UiPageHeader, UiSegmentedControl, UiStatusView } from "@bundle:com.rexique.app/entry/ets/components/UiKit";
import type { UiSegmentOption } from "@bundle:com.rexique.app/entry/ets/components/UiKit";
export class LibraryPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.onStartCollection = (_id: string, _title: string) => { };
        this.__words = new ObservedPropertyObjectPU([], this, "words");
        this.__categories = new ObservedPropertyObjectPU([], this, "categories");
        this.__collections = new ObservedPropertyObjectPU([], this, "collections");
        this.__joinedCollectionIds = new ObservedPropertyObjectPU([], this, "joinedCollectionIds");
        this.__searchText = new ObservedPropertySimplePU('', this, "searchText");
        this.__activeSection = new ObservedPropertySimplePU('words', this, "activeSection");
        this.__loading = new ObservedPropertySimplePU(true, this, "loading");
        this.__refreshing = new ObservedPropertySimplePU(false, this, "refreshing");
        this.__busyCollectionId = new ObservedPropertySimplePU('', this, "busyCollectionId");
        this.__loadError = new ObservedPropertySimplePU('', this, "loadError");
        this.__actionError = new ObservedPropertySimplePU('', this, "actionError");
        this.__infoMessage = new ObservedPropertySimplePU('', this, "infoMessage");
        this.sectionOptions = [
            { key: 'words', label: '我的单词' },
            { key: 'categories', label: '分类' },
            { key: 'books', label: '考试词书' }
        ];
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: LibraryPage_Params) {
        if (params.onStartCollection !== undefined) {
            this.onStartCollection = params.onStartCollection;
        }
        if (params.words !== undefined) {
            this.words = params.words;
        }
        if (params.categories !== undefined) {
            this.categories = params.categories;
        }
        if (params.collections !== undefined) {
            this.collections = params.collections;
        }
        if (params.joinedCollectionIds !== undefined) {
            this.joinedCollectionIds = params.joinedCollectionIds;
        }
        if (params.searchText !== undefined) {
            this.searchText = params.searchText;
        }
        if (params.activeSection !== undefined) {
            this.activeSection = params.activeSection;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.refreshing !== undefined) {
            this.refreshing = params.refreshing;
        }
        if (params.busyCollectionId !== undefined) {
            this.busyCollectionId = params.busyCollectionId;
        }
        if (params.loadError !== undefined) {
            this.loadError = params.loadError;
        }
        if (params.actionError !== undefined) {
            this.actionError = params.actionError;
        }
        if (params.infoMessage !== undefined) {
            this.infoMessage = params.infoMessage;
        }
        if (params.sectionOptions !== undefined) {
            this.sectionOptions = params.sectionOptions;
        }
    }
    updateStateVars(params: LibraryPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__words.purgeDependencyOnElmtId(rmElmtId);
        this.__categories.purgeDependencyOnElmtId(rmElmtId);
        this.__collections.purgeDependencyOnElmtId(rmElmtId);
        this.__joinedCollectionIds.purgeDependencyOnElmtId(rmElmtId);
        this.__searchText.purgeDependencyOnElmtId(rmElmtId);
        this.__activeSection.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__busyCollectionId.purgeDependencyOnElmtId(rmElmtId);
        this.__loadError.purgeDependencyOnElmtId(rmElmtId);
        this.__actionError.purgeDependencyOnElmtId(rmElmtId);
        this.__infoMessage.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__words.aboutToBeDeleted();
        this.__categories.aboutToBeDeleted();
        this.__collections.aboutToBeDeleted();
        this.__joinedCollectionIds.aboutToBeDeleted();
        this.__searchText.aboutToBeDeleted();
        this.__activeSection.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__refreshing.aboutToBeDeleted();
        this.__busyCollectionId.aboutToBeDeleted();
        this.__loadError.aboutToBeDeleted();
        this.__actionError.aboutToBeDeleted();
        this.__infoMessage.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private onStartCollection: (collectionId: string, title: string) => void;
    private __words: ObservedPropertyObjectPU<Vocabulary[]>;
    get words() {
        return this.__words.get();
    }
    set words(newValue: Vocabulary[]) {
        this.__words.set(newValue);
    }
    private __categories: ObservedPropertyObjectPU<VocabularyCategory[]>;
    get categories() {
        return this.__categories.get();
    }
    set categories(newValue: VocabularyCategory[]) {
        this.__categories.set(newValue);
    }
    private __collections: ObservedPropertyObjectPU<ExamCollection[]>;
    get collections() {
        return this.__collections.get();
    }
    set collections(newValue: ExamCollection[]) {
        this.__collections.set(newValue);
    }
    private __joinedCollectionIds: ObservedPropertyObjectPU<string[]>;
    get joinedCollectionIds() {
        return this.__joinedCollectionIds.get();
    }
    set joinedCollectionIds(newValue: string[]) {
        this.__joinedCollectionIds.set(newValue);
    }
    private __searchText: ObservedPropertySimplePU<string>;
    get searchText() {
        return this.__searchText.get();
    }
    set searchText(newValue: string) {
        this.__searchText.set(newValue);
    }
    private __activeSection: ObservedPropertySimplePU<string>;
    get activeSection() {
        return this.__activeSection.get();
    }
    set activeSection(newValue: string) {
        this.__activeSection.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __refreshing: ObservedPropertySimplePU<boolean>;
    get refreshing() {
        return this.__refreshing.get();
    }
    set refreshing(newValue: boolean) {
        this.__refreshing.set(newValue);
    }
    private __busyCollectionId: ObservedPropertySimplePU<string>;
    get busyCollectionId() {
        return this.__busyCollectionId.get();
    }
    set busyCollectionId(newValue: string) {
        this.__busyCollectionId.set(newValue);
    }
    private __loadError: ObservedPropertySimplePU<string>;
    get loadError() {
        return this.__loadError.get();
    }
    set loadError(newValue: string) {
        this.__loadError.set(newValue);
    }
    private __actionError: ObservedPropertySimplePU<string>;
    get actionError() {
        return this.__actionError.get();
    }
    set actionError(newValue: string) {
        this.__actionError.set(newValue);
    }
    private __infoMessage: ObservedPropertySimplePU<string>;
    get infoMessage() {
        return this.__infoMessage.get();
    }
    set infoMessage(newValue: string) {
        this.__infoMessage.set(newValue);
    }
    private sectionOptions: UiSegmentOption[];
    async aboutToAppear(): Promise<void> {
        await this.loadLibrary();
    }
    private async loadLibrary(showLoading: boolean = true): Promise<void> {
        if (showLoading)
            this.loading = true;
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
        }
        catch (error) {
            this.loadError = error instanceof Error ? error.message : '词库加载失败，请稍后重试。';
        }
        finally {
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
        if (!query)
            return this.words;
        return this.words.filter((item: Vocabulary) => item.word.toLowerCase().indexOf(query) >= 0 ||
            item.meaningZh.toLowerCase().indexOf(query) >= 0 ||
            (item.topic || '').toLowerCase().indexOf(query) >= 0);
    }
    private wordInitial(word: string): string {
        if (!word)
            return '·';
        return word.substring(0, 1).toUpperCase();
    }
    private titleInitial(title: string): string {
        if (!title)
            return '·';
        return title.substring(0, 1).toUpperCase();
    }
    private isJoined(collectionId: string): boolean {
        return this.joinedCollectionIds.indexOf(collectionId) >= 0;
    }
    private async joinCollection(item: ExamCollection): Promise<void> {
        if (this.busyCollectionId)
            return;
        this.busyCollectionId = item.id;
        this.infoMessage = '';
        this.actionError = '';
        try {
            await SupabaseDataService.joinCollection(item.id);
            this.joinedCollectionIds = await SupabaseDataService.getJoinedCollectionIds();
            this.infoMessage = '已加入词书「' + item.title + '」，可以立即开始训练。';
        }
        catch (error) {
            this.actionError = error instanceof Error ? error.message : '加入词书失败。';
        }
        finally {
            this.busyCollectionId = '';
        }
    }
    private SearchBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.debugLine("entry/src/main/ets/pages/LibraryPage.ets(104:5)", "entry");
            Row.padding({ left: 14, right: 12 });
            Row.height(46);
            Row.width('100%');
            Row.backgroundColor(DesignTokens.glassFill);
            Row.backgroundBlurStyle(DesignTokens.glassBlur);
            Row.borderRadius(DesignTokens.radiusPill);
            Row.border({ width: 1, color: DesignTokens.glassBorder });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831500, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
            SymbolGlyph.debugLine("entry/src/main/ets/pages/LibraryPage.ets(105:7)", "entry");
            SymbolGlyph.fontSize(17);
            SymbolGlyph.fontColor([DesignTokens.muted]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '搜索法语单词、释义或分类', text: this.searchText });
            TextInput.debugLine("entry/src/main/ets/pages/LibraryPage.ets(108:7)", "entry");
            TextInput.layoutWeight(1);
            TextInput.height(44);
            TextInput.fontSize(14);
            TextInput.fontColor(DesignTokens.ink);
            TextInput.placeholderColor(DesignTokens.muted);
            TextInput.backgroundColor(Color.Transparent);
            TextInput.padding(0);
            TextInput.onChange((value: string) => { this.searchText = value; });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.searchText) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831489, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
                        SymbolGlyph.debugLine("entry/src/main/ets/pages/LibraryPage.ets(118:9)", "entry");
                        SymbolGlyph.fontSize(17);
                        SymbolGlyph.fontColor([DesignTokens.muted]);
                        SymbolGlyph.onClick(() => { this.searchText = ''; });
                    }, SymbolGlyph);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Row.pop();
    }
    private WordRow(item: Vocabulary, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.debugLine("entry/src/main/ets/pages/LibraryPage.ets(135:5)", "entry");
            Row.padding(14);
            Row.backgroundColor(DesignTokens.glassFill);
            Row.backgroundBlurStyle(DesignTokens.glassBlur);
            Row.border({ width: 1, color: DesignTokens.glassBorder });
            Row.borderRadius(DesignTokens.radiusMd);
            Row.width('100%');
            Row.shadow({ radius: 8, color: DesignTokens.shadow, offsetX: 0, offsetY: 2 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.debugLine("entry/src/main/ets/pages/LibraryPage.ets(136:7)", "entry");
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/LibraryPage.ets(137:9)", "entry");
            Column.width(42);
            Column.height(42);
            Column.backgroundColor(DesignTokens.glassFillSoft);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(14);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.wordInitial(item.word));
            Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(144:9)", "entry");
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forest);
        }, Text);
        Text.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.debugLine("entry/src/main/ets/pages/LibraryPage.ets(149:7)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.word);
            Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(150:9)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(DesignTokens.forestDeep);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.meaningZh || '暂无释义');
            Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(154:9)", "entry");
            Text.fontSize(13);
            Text.fontColor(DesignTokens.muted);
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.topic) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(item.topic);
                        Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(160:11)", "entry");
                        Text.fontSize(10);
                        Text.fontColor(DesignTokens.lake);
                        Text.padding({ left: 7, right: 7, top: 2, bottom: 2 });
                        Text.backgroundColor(DesignTokens.glassFillSoft);
                        Text.border({ width: 1, color: DesignTokens.glassBorderSoft });
                        Text.borderRadius(DesignTokens.radiusPill);
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.isMastered ? '已掌握' : '学习中');
            Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(172:7)", "entry");
            Text.fontSize(10);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(item.isMastered ? DesignTokens.success : DesignTokens.muted);
            Text.padding({ left: 8, right: 8, top: 4, bottom: 4 });
            Text.backgroundColor(item.isMastered ? DesignTokens.glassSuccessBg : DesignTokens.glassFillSoft);
            Text.backgroundBlurStyle(DesignTokens.glassBlur);
            Text.border({ width: 1, color: DesignTokens.glassBorderSoft });
            Text.borderRadius(DesignTokens.radiusPill);
        }, Text);
        Text.pop();
        Row.pop();
    }
    private CategoryChip(item: VocabularyCategory, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 7 });
            Row.debugLine("entry/src/main/ets/pages/LibraryPage.ets(193:5)", "entry");
            Row.padding({ left: 12, right: 10, top: 9, bottom: 9 });
            Row.backgroundColor(DesignTokens.glassFill);
            Row.backgroundBlurStyle(DesignTokens.glassBlur);
            Row.borderRadius(DesignTokens.radiusPill);
            Row.border({ width: 1, color: DesignTokens.glassBorder });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831910, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
            SymbolGlyph.debugLine("entry/src/main/ets/pages/LibraryPage.ets(194:7)", "entry");
            SymbolGlyph.fontSize(14);
            SymbolGlyph.fontColor([DesignTokens.lake]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.name);
            Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(197:7)", "entry");
            Text.fontSize(13);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(DesignTokens.ink);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.category_type === 'level' ? '等级' : '分类');
            Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(201:7)", "entry");
            Text.fontSize(10);
            Text.fontColor(DesignTokens.muted);
            Text.padding({ left: 6, right: 6, top: 2, bottom: 2 });
            Text.backgroundColor(DesignTokens.glassFillSoft);
            Text.border({ width: 1, color: DesignTokens.glassBorderSoft });
            Text.borderRadius(DesignTokens.radiusPill);
        }, Text);
        Text.pop();
        Row.pop();
    }
    private CollectionCard(item: ExamCollection, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.debugLine("entry/src/main/ets/pages/LibraryPage.ets(218:5)", "entry");
            Column.padding(14);
            Column.backgroundColor(DesignTokens.glassFill);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
            Column.borderRadius(DesignTokens.radiusLg);
            Column.width('100%');
            Column.shadow({ radius: 10, color: DesignTokens.shadow, offsetX: 0, offsetY: 3 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.debugLine("entry/src/main/ets/pages/LibraryPage.ets(219:7)", "entry");
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.debugLine("entry/src/main/ets/pages/LibraryPage.ets(220:9)", "entry");
            Column.width(56);
            Column.height(70);
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.borderRadius(14);
            Column.backgroundColor(DesignTokens.glassAccent);
            Column.backgroundBlurStyle(DesignTokens.glassBlur);
            Column.border({ width: 1, color: DesignTokens.glassBorder });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.titleInitial(item.title));
            Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(221:11)", "entry");
            Text.fontSize(24);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.onHero);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.level);
            Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(225:11)", "entry");
            Text.fontSize(9);
            Text.fontColor(DesignTokens.onHeroMuted);
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 5 });
            Column.debugLine("entry/src/main/ets/pages/LibraryPage.ets(239:9)", "entry");
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.title);
            Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(240:11)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(DesignTokens.forestDeep);
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.subtitle || item.description || item.level);
            Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(246:11)", "entry");
            Text.fontSize(12);
            Text.fontColor(DesignTokens.muted);
            Text.maxLines(2);
            Text.lineHeight(17);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.debugLine("entry/src/main/ets/pages/LibraryPage.ets(252:11)", "entry");
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.word_count.toString() + ' 词');
            Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(253:13)", "entry");
            Text.fontSize(10);
            Text.fontColor(DesignTokens.lake);
            Text.padding({ left: 7, right: 7, top: 2, bottom: 2 });
            Text.backgroundColor(DesignTokens.glassFillSoft);
            Text.border({ width: 1, color: DesignTokens.glassBorderSoft });
            Text.borderRadius(DesignTokens.radiusPill);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isJoined(item.id)) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 3 });
                        Row.debugLine("entry/src/main/ets/pages/LibraryPage.ets(261:15)", "entry");
                        Row.padding({ left: 7, right: 7, top: 2, bottom: 2 });
                        Row.backgroundColor(DesignTokens.glassSuccessBg);
                        Row.border({ width: 1, color: DesignTokens.glassBorderSoft });
                        Row.borderRadius(DesignTokens.radiusPill);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831492, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
                        SymbolGlyph.debugLine("entry/src/main/ets/pages/LibraryPage.ets(262:17)", "entry");
                        SymbolGlyph.fontSize(11);
                        SymbolGlyph.fontColor([DesignTokens.success]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('已加入');
                        Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(265:17)", "entry");
                        Text.fontSize(10);
                        Text.fontColor(DesignTokens.success);
                    }, Text);
                    Text.pop();
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Row.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isJoined(item.id)) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithChild();
                        Button.debugLine("entry/src/main/ets/pages/LibraryPage.ets(282:9)", "entry");
                        Button.width('100%');
                        Button.height(44);
                        Button.backgroundColor(DesignTokens.glassAccent);
                        Button.backgroundBlurStyle(DesignTokens.glassBlur);
                        Button.border({ width: 1, color: DesignTokens.glassBorder });
                        Button.borderRadius(DesignTokens.radiusPill);
                        Button.onClick(() => { this.onStartCollection(item.id, item.title); });
                    }, Button);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 6 });
                        Row.debugLine("entry/src/main/ets/pages/LibraryPage.ets(283:11)", "entry");
                        Row.justifyContent(FlexAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831175, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" });
                        SymbolGlyph.debugLine("entry/src/main/ets/pages/LibraryPage.ets(284:13)", "entry");
                        SymbolGlyph.fontSize(13);
                        SymbolGlyph.fontColor([DesignTokens.onPrimary]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('开始词书训练');
                        Text.debugLine("entry/src/main/ets/pages/LibraryPage.ets(287:13)", "entry");
                        Text.fontSize(14);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(DesignTokens.onPrimary);
                    }, Text);
                    Text.pop();
                    Row.pop();
                    Button.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel(this.busyCollectionId === item.id ? '正在加入…' : '加入词书');
                        Button.debugLine("entry/src/main/ets/pages/LibraryPage.ets(302:9)", "entry");
                        Button.width('100%');
                        Button.height(44);
                        Button.fontSize(14);
                        Button.fontWeight(FontWeight.Medium);
                        Button.fontColor(DesignTokens.forest);
                        Button.backgroundColor(DesignTokens.glassFillSoft);
                        Button.backgroundBlurStyle(DesignTokens.glassBlur);
                        Button.border({ width: 1, color: DesignTokens.glassBorder });
                        Button.borderRadius(DesignTokens.radiusPill);
                        Button.enabled(!this.busyCollectionId);
                        Button.onClick(() => { this.joinCollection(item); });
                    }, Button);
                    Button.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    private WordsSection(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.words.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatusView(this, {
                                    emptyIcon: { "id": 125831605, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                    emptyTitle: '词库还是空的',
                                    emptyBody: '你可以先在网页版导入或添加词汇，之后在这里同步练习。'
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 328, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        emptyIcon: { "id": 125831605, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                        emptyTitle: '词库还是空的',
                                        emptyBody: '你可以先在网页版导入或添加词汇，之后在这里同步练习。'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    emptyIcon: { "id": 125831605, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                    emptyTitle: '词库还是空的',
                                    emptyBody: '你可以先在网页版导入或添加词汇，之后在这里同步练习。'
                                });
                            }
                        }, { name: "UiStatusView" });
                    }
                });
            }
            else if (this.filteredWords().length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatusView(this, {
                                    emptyIcon: { "id": 125831500, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                    emptyTitle: '没有找到匹配的单词',
                                    emptyBody: '换个关键词试试，支持搜索法语、中文释义和分类。'
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 334, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        emptyIcon: { "id": 125831500, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                        emptyTitle: '没有找到匹配的单词',
                                        emptyBody: '换个关键词试试，支持搜索法语、中文释义和分类。'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    emptyIcon: { "id": 125831500, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                    emptyTitle: '没有找到匹配的单词',
                                    emptyBody: '换个关键词试试，支持搜索法语、中文释义和分类。'
                                });
                            }
                        }, { name: "UiStatusView" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.WordRow.bind(this)(item);
                        };
                        this.forEachUpdateFunction(elmtId, this.filteredWords(), forEachItemGenFunction, (item: Vocabulary) => item.id, false, false);
                    }, ForEach);
                    ForEach.pop();
                });
            }
        }, If);
        If.pop();
    }
    private CategoriesSection(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.categories.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatusView(this, {
                                    emptyIcon: { "id": 125831910, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                    emptyTitle: '还没有分类',
                                    emptyBody: '网页版创建的词汇分类会显示在这里。'
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 349, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        emptyIcon: { "id": 125831910, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                        emptyTitle: '还没有分类',
                                        emptyBody: '网页版创建的词汇分类会显示在这里。'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    emptyIcon: { "id": 125831910, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                    emptyTitle: '还没有分类',
                                    emptyBody: '网页版创建的词汇分类会显示在这里。'
                                });
                            }
                        }, { name: "UiStatusView" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Flex.create({ wrap: FlexWrap.Wrap });
                        Flex.debugLine("entry/src/main/ets/pages/LibraryPage.ets(355:7)", "entry");
                        Flex.width('100%');
                    }, Flex);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.debugLine("entry/src/main/ets/pages/LibraryPage.ets(357:11)", "entry");
                                Column.margin({ right: 8, bottom: 8 });
                            }, Column);
                            this.CategoryChip.bind(this)(item);
                            Column.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.categories, forEachItemGenFunction, (item: VocabularyCategory) => item.id.toString(), false, false);
                    }, ForEach);
                    ForEach.pop();
                    Flex.pop();
                });
            }
        }, If);
        If.pop();
    }
    private BooksSection(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.collections.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatusView(this, {
                                    emptyIcon: { "id": 125831558, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                    emptyTitle: '暂无公开词书',
                                    emptyBody: '有新发布的考试词书时会出现在这里。'
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 370, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        emptyIcon: { "id": 125831558, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                        emptyTitle: '暂无公开词书',
                                        emptyBody: '有新发布的考试词书时会出现在这里。'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    emptyIcon: { "id": 125831558, "type": 40000, params: [], "bundleName": "com.rexique.app", "moduleName": "entry" },
                                    emptyTitle: '暂无公开词书',
                                    emptyBody: '有新发布的考试词书时会出现在这里。'
                                });
                            }
                        }, { name: "UiStatusView" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.CollectionCard.bind(this)(item);
                        };
                        this.forEachUpdateFunction(elmtId, this.collections, forEachItemGenFunction, (item: ExamCollection) => item.id, false, false);
                    }, ForEach);
                    ForEach.pop();
                });
            }
        }, If);
        If.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.debugLine("entry/src/main/ets/pages/LibraryPage.ets(383:5)", "entry");
            Column.padding({ left: 20, right: 20, top: 28, bottom: 6 });
            Column.width('100%');
            Column.height('100%');
        }, Column);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiPageHeader(this, {
                        title: '词汇中心',
                        subtitle: '个人词汇、分类与考试词书'
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 384, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            title: '词汇中心',
                            subtitle: '个人词汇、分类与考试词书'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        title: '词汇中心',
                        subtitle: '个人词汇、分类与考试词书'
                    });
                }
            }, { name: "UiPageHeader" });
        }
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiSegmentedControl(this, {
                        options: this.sectionOptions,
                        selectedKey: this.activeSection,
                        onSelect: (key: string) => {
                            this.activeSection = key;
                            this.infoMessage = '';
                            this.actionError = '';
                        }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 389, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            options: this.sectionOptions,
                            selectedKey: this.activeSection,
                            onSelect: (key: string) => {
                                this.activeSection = key;
                                this.infoMessage = '';
                                this.actionError = '';
                            }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        options: this.sectionOptions,
                        selectedKey: this.activeSection
                    });
                }
            }, { name: "UiSegmentedControl" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.activeSection === 'words') {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.SearchBar.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiNotice(this, { message: this.infoMessage, tone: 'success' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 403, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            message: this.infoMessage,
                            tone: 'success'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        message: this.infoMessage, tone: 'success'
                    });
                }
            }, { name: "UiNotice" });
        }
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new UiNotice(this, { message: this.actionError, tone: 'error' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 404, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            message: this.actionError,
                            tone: 'error'
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        message: this.actionError, tone: 'error'
                    });
                }
            }, { name: "UiNotice" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.loading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatusView(this, { loading: true, loadingText: '正在同步词库数据…' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 407, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        loading: true,
                                        loadingText: '正在同步词库数据…'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    loading: true, loadingText: '正在同步词库数据…'
                                });
                            }
                        }, { name: "UiStatusView" });
                    }
                });
            }
            else if (this.loadError) {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new UiStatusView(this, {
                                    errorMessage: this.loadError,
                                    onRetry: () => { this.loadLibrary(); }
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 409, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        errorMessage: this.loadError,
                                        onRetry: () => { this.loadLibrary(); }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    errorMessage: this.loadError
                                });
                            }
                        }, { name: "UiStatusView" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Refresh.create({ refreshing: this.refreshing });
                        Refresh.debugLine("entry/src/main/ets/pages/LibraryPage.ets(414:9)", "entry");
                        Refresh.layoutWeight(1);
                        Refresh.width('100%');
                        Refresh.onRefreshing(() => { this.refreshLibrary(); });
                    }, Refresh);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.debugLine("entry/src/main/ets/pages/LibraryPage.ets(415:11)", "entry");
                        Scroll.scrollBar(BarState.Off);
                        Scroll.width('100%');
                        Scroll.height('100%');
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 10 });
                        Column.debugLine("entry/src/main/ets/pages/LibraryPage.ets(416:13)", "entry");
                        Column.width('100%');
                        Column.padding({ bottom: 18 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.activeSection === 'words') {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.WordsSection.bind(this)();
                            });
                        }
                        else if (this.activeSection === 'categories') {
                            this.ifElseBranchUpdateFunction(1, () => {
                                this.CategoriesSection.bind(this)();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(2, () => {
                                this.BooksSection.bind(this)();
                            });
                        }
                    }, If);
                    If.pop();
                    Column.pop();
                    Scroll.pop();
                    Refresh.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
