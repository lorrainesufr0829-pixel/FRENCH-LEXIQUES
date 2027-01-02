import { http } from '@kit.NetworkKit';
import { AuthService } from './AuthService';
import { DateUtils } from '../utils/DateUtils';
import { MemoryCurveService } from './MemoryCurveService';
import { Vocabulary, StudyProgress } from '../models/Vocabulary';

export interface ReviewState {
  vocabulary_id: string;
  due_at: string;
  interval_days: number;
  ease_factor: number;
  repetitions: number;
  lapses: number;
  last_rating: string | null;
  last_reviewed_at: string | null;
}

export interface VocabularyCategory {
  id: number;
  name: string;
  category_type: string;
}

export interface ExamCollection {
  id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  level: string;
  book_type: string;
  word_count: number;
}

export interface PersonalBook {
  id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  level: string;
  bookType: string;
  wordCount: number;
  currentGroup: number;
  groupSize: number | null;
  lastStudiedAt: string | null;
}

export interface ExamTrainingQueue {
  words: Vocabulary[];
  choicePool: Vocabulary[];
  reviewStates: Record<string, ReviewState>;
  groupNumber: number;
  dueCount: number;
  freshCount: number;
}

export interface PronunciationAsset {
  audioUrls: string[];
  source: string;
  sourceUrl: string;
  attribution: string;
  license: string;
  licenseUrl: string;
}

interface ExamQueueWord {
  id: string;
  word: string;
  meaning: string;
  meaning_zh: string | null;
  meaning_en: string | null;
  meaning_fr: string | null;
  part_of_speech: string | null;
  example_fr: string | null;
  example_translation: string | null;
  topic: string | null;
}

interface ExamQueueReview {
  due_at: string;
  interval_days: number;
  ease_factor: number;
  repetitions: number;
  lapses: number;
  last_rating: string | null;
  last_reviewed_at: string | null;
}

interface ExamQueueItem {
  word: ExamQueueWord;
  review: ExamQueueReview | null;
}

interface CollectionIdRow { collection_id: string; }
interface PersonalBookRow {
  collection_id: string;
  status: string;
  current_group: number | null;
  group_size: number | null;
  last_studied_at: string | null;
  exam_collections: ExamCollection | null;
}
interface ReviewMetricsRow {
  interval_days: number;
  ease_factor: number;
  repetitions: number;
  lapses: number;
  last_reviewed_at?: string | null;
}
interface WordStatusRow {
  id: string;
  is_mastered: boolean | null;
  last_reviewed_date: string | null;
}
interface WordIdRow { id: string; }
interface SupabaseRequestBody {
  user_id?: string;
  collection_id?: string;
  p_collection_id?: string;
  p_requested_group_size?: number | null;
  p_include_choice_pool?: boolean;
  p_focus?: string;
  p_topic?: string | null;
  collection_word_id?: string;
  vocabulary_id?: string;
  due_at?: string;
  interval_days?: number;
  ease_factor?: number;
  repetitions?: number;
  lapses?: number;
  last_rating?: string;
  last_reviewed_at?: string;
  updated_at?: string;
  is_mastered?: boolean | null;
  last_reviewed_date?: string | null;
  reviewed_today?: number;
  learned_today?: number;
  mastered_words?: number;
  streak?: number;
  last_study_date?: string;
  daily_goal?: number;
  name?: string;
  category_type?: string;
  category?: string;
  level?: string;
}

interface ExamQueueResponse {
  items: ExamQueueItem[];
  choicePool?: ExamQueueWord[];
  groupNumber: number;
  dueCount: number;
  freshCount: number;
}

interface PronunciationSegmentRaw {
  word?: string;
  audioUrl?: string;
}

interface PronunciationRawResponse {
  audioUrl?: string;
  audioSegments?: PronunciationSegmentRaw[];
  missingWords?: string[];
  error?: string;
  source?: string;
  sourceUrl?: string;
  attribution?: string;
  license?: string;
  licenseUrl?: string;
}

interface PronunciationRequestPayload {
  word: string;
}

interface VocabularyCategoryLinkRow {
  category_id: number;
  vocabulary_categories: VocabularyCategory | null;
}

interface VocabularyRow {
  id: string;
  word: string | null;
  meaning: string | null;
  category: string | null;
  level: string | null;
  is_mastered: boolean | null;
  last_reviewed_date: string | null;
  vocabulary_category_links?: VocabularyCategoryLinkRow[] | null;
}

interface ProgressRow {
  id: string;
  learned_today: number | null;
  reviewed_today: number | null;
  streak: number | null;
  mastered_words: number | null;
  daily_goal: number | null;
  last_study_date: string | null;
}

interface ApiError {
  message?: string;
  details?: string;
  hint?: string;
}

export class SupabaseDataService {
  private static readonly BASE_URL: string = 'https://uccznppecrkdbgykrucx.supabase.co/rest/v1/';
  private static readonly PRONUNCIATION_URL: string =
    'https://uccznppecrkdbgykrucx.supabase.co/functions/v1/french-pronunciation';
  private static readonly PUBLIC_KEY: string = 'sb_publishable_TWW6H1Xuq8gXp1xgDRKSbA_Gq2aNXwA';

  private static async request<T>(
    path: string,
    method: http.RequestMethod = http.RequestMethod.GET,
    body?: SupabaseRequestBody,
    prefer?: string
  ): Promise<T> {
    const session = await AuthService.getValidSession();
    const request = http.createHttp();
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'apikey': SupabaseDataService.PUBLIC_KEY,
        'Authorization': 'Bearer ' + session.accessToken
      };
      if (prefer) headers['Prefer'] = prefer;
      const response = await request.request(SupabaseDataService.BASE_URL + path, {
        method: method,
        header: headers,
        extraData: body ? JSON.stringify(body) : '',
        connectTimeout: 20000,
        readTimeout: 20000
      });
      const responseText = String(response.result || '');
      if (response.responseCode < 200 || response.responseCode >= 300) {
        let detail = 'HTTP ' + response.responseCode;
        try {
          const error = JSON.parse(responseText) as ApiError;
          detail = error.message || error.details || detail;
        } catch (_) {
          if (responseText) detail = responseText;
        }
        throw new Error('数据同步失败：' + detail);
      }
      if (!responseText || response.responseCode === 204) return null as T;
      return JSON.parse(responseText) as T;
    } finally {
      request.destroy();
    }
  }

  static async getVocabulary(): Promise<Vocabulary[]> {
    const session = await AuthService.getValidSession();
    const rows = await SupabaseDataService.request<VocabularyRow[]>(
      'vocabulary?select=id,word,meaning,category,level,is_mastered,last_reviewed_date,' +
      'vocabulary_category_links(category_id,vocabulary_categories(id,name,category_type))&user_id=eq.' +
      encodeURIComponent(session.user.id) + '&order=created_at.asc&limit=1000'
    );
    return rows.map((row: VocabularyRow): Vocabulary => {
      const links = row.vocabulary_category_links || [];
      const categoryIds: number[] = [];
      const categoryNames: string[] = [];
      links.forEach((link: VocabularyCategoryLinkRow) => {
        categoryIds.push(link.category_id);
        const category = link.vocabulary_categories;
        if (category && category.name) categoryNames.push(category.name);
      });
      return {
        id: row.id, word: row.word || '', meaningZh: row.meaning || '',
        topic: row.category || '', partOfSpeech: row.level || '',
        isMastered: row.is_mastered === true,
        lastReviewedDate: row.last_reviewed_date || undefined,
        categoryIds: categoryIds,
        categoryNames: categoryNames
      };
    });
  }

  static async getProgress(): Promise<StudyProgress> {
    const session = await AuthService.getValidSession();
    const rows = await SupabaseDataService.request<ProgressRow[]>(
      'user_progress?select=id,learned_today,reviewed_today,streak,mastered_words,daily_goal,last_study_date&user_id=eq.' +
      encodeURIComponent(session.user.id) + '&limit=1'
    );
    if (!rows || rows.length === 0) {
      return { learnedToday: 0, reviewedToday: 0, streak: 0, masteredWords: 0, dailyGoal: 20 };
    }
    const row = rows[0];
    const today = DateUtils.localDateKey();
    const isToday = row.last_study_date === today;
    return {
      learnedToday: isToday ? Number(row.learned_today || 0) : 0,
      reviewedToday: isToday ? Number(row.reviewed_today || 0) : 0,
      streak: Number(row.streak || 0),
      masteredWords: Number(row.mastered_words || 0),
      dailyGoal: Number(row.daily_goal || 20),
      lastStudyDate: row.last_study_date || undefined
    };
  }

  static async updateDailyGoal(goal: number): Promise<void> {
    if (!Number.isFinite(goal) || goal < 1 || goal > 500) throw new Error('每日学习目标需在 1–500 词之间。');
    const session = await AuthService.getValidSession();
    const rows = await SupabaseDataService.request<ProgressRow[]>(
      'user_progress?select=id,learned_today,reviewed_today,streak,mastered_words,daily_goal,last_study_date&user_id=eq.' +
      encodeURIComponent(session.user.id) + '&limit=2'
    );
    if (!rows || rows.length === 0) {
      throw new Error('当前账户尚无学习进度记录，请先在网页版完成一次学习初始化。');
    }
    if (rows.length > 1) throw new Error('账户存在重复学习进度记录，需要先在网页版核对数据。');
    const progress = rows[0];
    const saved = await SupabaseDataService.request<ProgressRow[]>(
      'user_progress?id=eq.' + encodeURIComponent(progress.id) + '&user_id=eq.' +
      encodeURIComponent(session.user.id),
      http.RequestMethod.PATCH,
      { daily_goal: Math.round(goal), updated_at: new Date().toISOString() },
      'return=representation'
    );
    if (!saved || saved.length === 0) throw new Error('每日学习目标没有成功写入。');
  }

  static async getCategories(): Promise<VocabularyCategory[]> {
    return await SupabaseDataService.request<VocabularyCategory[]>(
      'vocabulary_categories?select=id,name,category_type&order=category_type.asc,name.asc'
    );
  }

  static async createCategory(name: string, categoryType: string): Promise<VocabularyCategory[]> {
    const cleanName = name.trim();
    if (!cleanName) throw new Error('请输入分类名称。');
    if (cleanName.length > 60) throw new Error('分类名称不能超过 60 个字符。');
    const type = categoryType === 'level' ? 'level' : 'collection';
    return await SupabaseDataService.request<VocabularyCategory[]>(
      'vocabulary_categories?select=id,name,category_type',
      http.RequestMethod.POST,
      { name: cleanName, category_type: type },
      'return=representation'
    );
  }

  static async renameCategory(category: VocabularyCategory, newName: string): Promise<void> {
    const cleanName = newName.trim();
    if (!cleanName) throw new Error('请输入新的分类名称。');
    if (cleanName.length > 60) throw new Error('分类名称不能超过 60 个字符。');
    if (cleanName === category.name) return;
    const updated = await SupabaseDataService.request<VocabularyCategory[]>(
      'vocabulary_categories?id=eq.' + encodeURIComponent(category.id.toString()),
      http.RequestMethod.PATCH,
      { name: cleanName },
      'return=representation'
    );
    if (!updated || updated.length === 0) throw new Error('分类重命名没有成功写入。');
    const session = await AuthService.getValidSession();
    if (category.category_type === 'level') {
      await SupabaseDataService.request<null>(
        'vocabulary?user_id=eq.' + encodeURIComponent(session.user.id) +
        '&level=eq.' + encodeURIComponent(category.name),
        http.RequestMethod.PATCH,
        { level: cleanName },
        'return=minimal'
      );
    } else {
      await SupabaseDataService.request<null>(
        'vocabulary?user_id=eq.' + encodeURIComponent(session.user.id) +
        '&category=eq.' + encodeURIComponent(category.name),
        http.RequestMethod.PATCH,
        { category: cleanName },
        'return=minimal'
      );
    }
  }

  static async deleteCategory(category: VocabularyCategory): Promise<void> {
    await SupabaseDataService.request<null>(
      'vocabulary_categories?id=eq.' + encodeURIComponent(category.id.toString()),
      http.RequestMethod.DELETE
    );
  }

  static async getPublishedCollections(): Promise<ExamCollection[]> {
    return await SupabaseDataService.request<ExamCollection[]>(
      'exam_collections?select=id,title,subtitle,description,level,book_type,word_count&is_published=eq.true&order=sort_order.asc'
    );
  }

  static async getJoinedCollectionIds(): Promise<string[]> {
    const session = await AuthService.getValidSession();
    const rows = await SupabaseDataService.request<CollectionIdRow[]>(
      'user_exam_collections?select=collection_id&user_id=eq.' + encodeURIComponent(session.user.id) +
      '&status=eq.active&limit=1000'
    );
    return (rows || []).map((row: CollectionIdRow) => row.collection_id);
  }

  static async getPersonalBooks(): Promise<PersonalBook[]> {
    const session = await AuthService.getValidSession();
    const rows = await SupabaseDataService.request<PersonalBookRow[]>(
      'user_exam_collections?select=collection_id,status,current_group,group_size,last_studied_at,' +
      'exam_collections(id,title,subtitle,description,level,book_type,word_count)&user_id=eq.' +
      encodeURIComponent(session.user.id) + '&status=eq.active&order=added_at.desc&limit=200'
    );
    const books: PersonalBook[] = [];
    (rows || []).forEach((row: PersonalBookRow) => {
      const book = row.exam_collections;
      if (!book) return;
      books.push({
        id: book.id,
        title: book.title,
        subtitle: book.subtitle,
        description: book.description,
        level: book.level,
        bookType: book.book_type,
        wordCount: Number(book.word_count || 0),
        currentGroup: Number(row.current_group || 0),
        groupSize: row.group_size === null || row.group_size === undefined ? null : Number(row.group_size),
        lastStudiedAt: row.last_studied_at
      });
    });
    return books;
  }

  static async joinCollection(collectionId: string): Promise<void> {
    const session = await AuthService.getValidSession();
    await SupabaseDataService.request<null>(
      'user_exam_collections?on_conflict=user_id%2Ccollection_id',
      http.RequestMethod.POST,
      { user_id: session.user.id, collection_id: collectionId },
      'resolution=ignore-duplicates,return=minimal'
    );
  }

  private static mapExamQueueWord(word: ExamQueueWord): Vocabulary {
    return {
      id: word.id,
      word: word.word || '',
      meaningZh: word.meaning || word.meaning_zh || word.meaning_en || word.meaning_fr || '',
      meaningFr: word.meaning_fr || undefined,
      partOfSpeech: word.part_of_speech || undefined,
      exampleFr: word.example_fr || undefined,
      exampleTranslation: word.example_translation || undefined,
      topic: word.topic || undefined,
      isMastered: false
    };
  }

  static async getExamCollectionTrainingQueue(
    collectionId: string,
    focus: string,
    includeChoicePool: boolean = false,
    requestedGroupSize: number | null = null
  ): Promise<ExamTrainingQueue> {
    const payload = await SupabaseDataService.request<ExamQueueResponse>(
      'rpc/get_exam_collection_scoped_training_queue',
      http.RequestMethod.POST,
      {
        p_collection_id: collectionId,
        p_requested_group_size: requestedGroupSize === 10 || requestedGroupSize === 20 ? requestedGroupSize : null,
        p_include_choice_pool: includeChoicePool,
        p_focus: focus,
        p_topic: null
      }
    );
    const words: Vocabulary[] = [];
    const reviewStates: Record<string, ReviewState> = {};
    (payload.items || []).forEach((item: ExamQueueItem) => {
      const word = item.word;
      words.push(SupabaseDataService.mapExamQueueWord(word));
      if (item.review) {
        reviewStates[word.id] = {
          vocabulary_id: word.id,
          due_at: item.review.due_at,
          interval_days: Number(item.review.interval_days || 0),
          ease_factor: Number(item.review.ease_factor || 2.5),
          repetitions: Number(item.review.repetitions || 0),
          lapses: Number(item.review.lapses || 0),
          last_rating: item.review.last_rating,
          last_reviewed_at: item.review.last_reviewed_at
        };
      }
    });
    const choicePool: Vocabulary[] = (payload.choicePool || []).map(
      (word: ExamQueueWord): Vocabulary => SupabaseDataService.mapExamQueueWord(word)
    );
    return {
      words: words,
      choicePool: choicePool,
      reviewStates: reviewStates,
      groupNumber: Number(payload.groupNumber || 0),
      dueCount: Number(payload.dueCount || 0),
      freshCount: Number(payload.freshCount || 0)
    };
  }

  static async getPronunciationAsset(word: string): Promise<PronunciationAsset> {
    const cleanWord = word.trim();
    if (!cleanWord) throw new Error('单词为空，无法获取发音。');
    const session = await AuthService.getValidSession();
    const request = http.createHttp();
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'apikey': SupabaseDataService.PUBLIC_KEY,
        'Authorization': 'Bearer ' + session.accessToken
      };
      const payload: PronunciationRequestPayload = { word: cleanWord };
      const response = await request.request(SupabaseDataService.PRONUNCIATION_URL, {
        method: http.RequestMethod.POST,
        header: headers,
        extraData: JSON.stringify(payload),
        connectTimeout: 30000,
        readTimeout: 30000
      });
      const responseText = String(response.result || '');
      let raw: PronunciationRawResponse = {};
      if (responseText) {
        try {
          raw = JSON.parse(responseText) as PronunciationRawResponse;
        } catch (_) {
          throw new Error('发音服务返回了无法识别的数据。');
        }
      }
      if (response.responseCode < 200 || response.responseCode >= 300) {
        throw new Error(raw.error || ('发音资源获取失败（HTTP ' + response.responseCode + '）。'));
      }
      if (raw.error) throw new Error(raw.error);
      const missingWords = Array.isArray(raw.missingWords) ? raw.missingWords : [];
      if (missingWords.length > 0) {
        throw new Error('暂无真人发音：' + missingWords.join(', '));
      }
      const audioUrls: string[] = [];
      const segments = Array.isArray(raw.audioSegments) ? raw.audioSegments : [];
      if (segments.length > 0) {
        segments.forEach((segment: PronunciationSegmentRaw) => {
          if (segment.audioUrl) audioUrls.push(segment.audioUrl);
        });
        if (audioUrls.length !== segments.length) {
          throw new Error('短语发音音频不完整，请稍后重试。');
        }
      } else if (raw.audioUrl) {
        audioUrls.push(raw.audioUrl);
      }
      if (audioUrls.length === 0) throw new Error('没有可用的真人发音录音。');
      return {
        audioUrls: audioUrls,
        source: raw.source || '',
        sourceUrl: raw.sourceUrl || '',
        attribution: raw.attribution || '',
        license: raw.license || '',
        licenseUrl: raw.licenseUrl || ''
      };
    } finally {
      request.destroy();
    }
  }

  static async saveExamCollectionReview(collectionId: string, wordId: string, rating: string): Promise<void> {
    if (!['again', 'hard', 'good', 'easy'].includes(rating)) throw new Error('无效的复习评价。');
    const session = await AuthService.getValidSession();
    const previousRows = await SupabaseDataService.request<ReviewMetricsRow[]>(
      'exam_collection_review_state?select=interval_days,ease_factor,repetitions,lapses,last_reviewed_at&user_id=eq.' +
      encodeURIComponent(session.user.id) + '&collection_id=eq.' + encodeURIComponent(collectionId) +
      '&collection_word_id=eq.' + encodeURIComponent(wordId) + '&limit=1'
    );
    const previous = previousRows && previousRows.length > 0 ? previousRows[0] : undefined;
    const oldInterval = Number(previous?.interval_days || 0);
    let ease = Number(previous?.ease_factor || 2.5);
    let repetitions = Number(previous?.repetitions || 0);
    let lapses = Number(previous?.lapses || 0);
    let intervalDays = 1;
    if (rating === 'again') {
      repetitions = 0; lapses += 1; ease = Math.max(1.3, ease - 0.2); intervalDays = 10 / 1440;
    } else if (rating === 'hard') {
      ease = Math.max(1.3, ease - 0.15);
      intervalDays = Math.max(1, Math.ceil(oldInterval ? oldInterval * 1.2 : 1)); repetitions += 1;
    } else if (rating === 'good') {
      intervalDays = repetitions === 0 ? 1 : (repetitions === 1 ? 3 : Math.max(1, Math.round(oldInterval * ease)));
      repetitions += 1;
    } else {
      ease = Math.min(3.0, ease + 0.15);
      intervalDays = repetitions === 0 ? 4 : Math.max(2, Math.round((oldInterval || 3) * ease * 1.3));
      repetitions += 1;
    }
    const now = new Date();
    const previousReviewedAt = previous?.last_reviewed_at ? new Date(previous.last_reviewed_at).getTime() : 0;
    const elapsedDays = previousReviewedAt > 0 ? (now.getTime() - previousReviewedAt) / 86400000 : 0;
    if (rating !== 'again') {
      const multiplier = await MemoryCurveService.getIntervalMultiplier();
      const minimumInterval = rating === 'easy' ? 2 : 1;
      intervalDays = Math.max(minimumInterval, Math.round(intervalDays * multiplier));
    }
    await SupabaseDataService.request<null>(
      'exam_collection_review_state?on_conflict=user_id%2Ccollection_word_id',
      http.RequestMethod.POST,
      {
        user_id: session.user.id, collection_id: collectionId, collection_word_id: wordId,
        due_at: new Date(now.getTime() + intervalDays * 86400000).toISOString(),
        interval_days: intervalDays, ease_factor: Number(ease.toFixed(2)),
        repetitions: repetitions, lapses: lapses, last_rating: rating,
        last_reviewed_at: now.toISOString(), updated_at: now.toISOString()
      },
      'resolution=merge-duplicates,return=minimal'
    );
    await MemoryCurveService.recordReview(elapsedDays, rating);
  }

  static async getReviewStates(): Promise<Record<string, ReviewState>> {
    const session = await AuthService.getValidSession();
    const rows = await SupabaseDataService.request<ReviewState[]>(
      'vocabulary_review_state?select=vocabulary_id,due_at,interval_days,ease_factor,repetitions,lapses,last_rating,last_reviewed_at&user_id=eq.' +
      encodeURIComponent(session.user.id) + '&limit=2000'
    );
    const states: Record<string, ReviewState> = {};
    (rows || []).forEach((row: ReviewState) => { states[row.vocabulary_id] = row; });
    return states;
  }

  private static async saveSpacedRepetitionReview(vocabularyId: string, rating: string): Promise<void> {
    if (!['again', 'hard', 'good', 'easy'].includes(rating)) throw new Error('无效的复习评价。');
    const session = await AuthService.getValidSession();
    const previousRows = await SupabaseDataService.request<ReviewMetricsRow[]>(
      'vocabulary_review_state?select=interval_days,ease_factor,repetitions,lapses,last_reviewed_at&user_id=eq.' +
      encodeURIComponent(session.user.id) + '&vocabulary_id=eq.' + encodeURIComponent(vocabularyId) + '&limit=1'
    );
    const previous = previousRows && previousRows.length > 0 ? previousRows[0] : undefined;
    const oldInterval = Number(previous?.interval_days || 0);
    let ease = Number(previous?.ease_factor || 2.5);
    let repetitions = Number(previous?.repetitions || 0);
    let lapses = Number(previous?.lapses || 0);
    let intervalDays = 1;
    if (rating === 'again') {
      repetitions = 0; lapses += 1; ease = Math.max(1.3, ease - 0.2); intervalDays = 10 / 1440;
    } else if (rating === 'hard') {
      ease = Math.max(1.3, ease - 0.15);
      intervalDays = Math.max(1, Math.ceil(oldInterval ? oldInterval * 1.2 : 1)); repetitions += 1;
    } else if (rating === 'good') {
      intervalDays = repetitions === 0 ? 1 : (repetitions === 1 ? 3 : Math.max(1, Math.round(oldInterval * ease)));
      repetitions += 1;
    } else {
      ease = Math.min(3.0, ease + 0.15);
      intervalDays = repetitions === 0 ? 4 : Math.max(2, Math.round((oldInterval || 3) * ease * 1.3));
      repetitions += 1;
    }
    const now = new Date();
    const previousReviewedAt = previous?.last_reviewed_at ? new Date(previous.last_reviewed_at).getTime() : 0;
    const elapsedDays = previousReviewedAt > 0 ? (now.getTime() - previousReviewedAt) / 86400000 : 0;
    if (rating !== 'again') {
      const multiplier = await MemoryCurveService.getIntervalMultiplier();
      const minimumInterval = rating === 'easy' ? 2 : 1;
      intervalDays = Math.max(minimumInterval, Math.round(intervalDays * multiplier));
    }
    await SupabaseDataService.request<null>(
      'vocabulary_review_state?on_conflict=user_id%2Cvocabulary_id',
      http.RequestMethod.POST,
      {
        user_id: session.user.id, vocabulary_id: vocabularyId,
        due_at: new Date(now.getTime() + intervalDays * 86400000).toISOString(),
        interval_days: intervalDays, ease_factor: Number(ease.toFixed(2)),
        repetitions: repetitions, lapses: lapses, last_rating: rating,
        last_reviewed_at: now.toISOString(), updated_at: now.toISOString()
      },
      'resolution=merge-duplicates,return=minimal'
    );
    await MemoryCurveService.recordReview(elapsedDays, rating);
  }

  static async recordStudyReview(vocabularyId: string, rating: string): Promise<StudyProgress> {
    if (!['again', 'hard', 'good', 'easy'].includes(rating)) throw new Error('无效的复习评价。');
    const session = await AuthService.getValidSession();
    const today = DateUtils.localDateKey();
    const progressRows = await SupabaseDataService.request<ProgressRow[]>(
      'user_progress?select=id,learned_today,reviewed_today,streak,mastered_words,daily_goal,last_study_date&user_id=eq.' +
      encodeURIComponent(session.user.id) + '&limit=2'
    );
    if (!progressRows || progressRows.length === 0) {
      throw new Error('当前账户尚无学习进度记录，请先在网页版完成一次学习初始化。');
    }
    if (progressRows.length > 1) throw new Error('账户存在重复学习进度记录，需要先在网页版核对数据。');
    const progress = progressRows[0];
    const wordRows = await SupabaseDataService.request<WordStatusRow[]>(
      'vocabulary?select=id,is_mastered,last_reviewed_date&id=eq.' + encodeURIComponent(vocabularyId) +
      '&user_id=eq.' + encodeURIComponent(session.user.id) + '&limit=1'
    );
    if (!wordRows || wordRows.length === 0) throw new Error('该单词不存在或不属于当前账户。');
    const latestWord = wordRows[0];
    const newlyReviewed = latestWord.last_reviewed_date !== today;
    const newlyLearned = !latestWord.last_reviewed_date;
    const newlyMastered = rating === 'easy' && latestWord.is_mastered !== true;
    const wordUpdates: SupabaseRequestBody = {};
    if (newlyReviewed) wordUpdates.last_reviewed_date = today;
    if (newlyMastered) wordUpdates.is_mastered = true;
    if (Object.keys(wordUpdates).length > 0) {
      const updated = await SupabaseDataService.request<WordIdRow[]>(
        'vocabulary?id=eq.' + encodeURIComponent(vocabularyId) + '&user_id=eq.' + encodeURIComponent(session.user.id),
        http.RequestMethod.PATCH, wordUpdates, 'return=representation'
      );
      if (!updated || updated.length === 0) throw new Error('单词状态未能保存，请检查账户权限后重试。');
    }
    const lastStudyDate = progress.last_study_date || '';
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = DateUtils.localDateKey(yesterdayDate);
    const newStudyDay = lastStudyDate !== today;
    const updates: SupabaseRequestBody = {
      reviewed_today: (newStudyDay ? 0 : Number(progress.reviewed_today || 0)) + (newlyReviewed ? 1 : 0),
      learned_today: (newStudyDay ? 0 : Number(progress.learned_today || 0)) + (newlyLearned ? 1 : 0),
      mastered_words: Number(progress.mastered_words || 0) + (newlyMastered ? 1 : 0),
      streak: newStudyDay ? (lastStudyDate === yesterday ? Number(progress.streak || 0) + 1 : 1) :
        (Number(progress.streak || 0) === 0 ? 1 : Number(progress.streak || 0)),
      last_study_date: today, updated_at: new Date().toISOString()
    };
    try {
      const saved = await SupabaseDataService.request<ProgressRow[]>(
        'user_progress?id=eq.' + encodeURIComponent(progress.id) + '&user_id=eq.' + encodeURIComponent(session.user.id),
        http.RequestMethod.PATCH, updates, 'return=representation'
      );
      if (!saved || saved.length === 0) throw new Error('学习进度没有成功写入。');
    } catch (error) {
      if (Object.keys(wordUpdates).length > 0) {
        try {
          await SupabaseDataService.request<null>(
            'vocabulary?id=eq.' + encodeURIComponent(vocabularyId) + '&user_id=eq.' + encodeURIComponent(session.user.id),
            http.RequestMethod.PATCH,
            { is_mastered: latestWord.is_mastered, last_reviewed_date: latestWord.last_reviewed_date },
            'return=minimal'
          );
        } catch (_) {
          console.error('Rexique vocabulary marker rollback failed.');
        }
      }
      throw new Error(error instanceof Error ? error.message : String(error));
    }
    await SupabaseDataService.saveSpacedRepetitionReview(vocabularyId, rating);
    return await SupabaseDataService.getProgress();
  }
}
