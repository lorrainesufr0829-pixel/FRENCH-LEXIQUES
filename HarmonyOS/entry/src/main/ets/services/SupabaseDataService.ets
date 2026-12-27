import { http } from '@kit.NetworkKit';
import { AuthService } from './AuthService';
import { DateUtils } from '../utils/DateUtils';
import { Vocabulary, StudyProgress } from '../models/Vocabulary';

interface VocabularyRow {
  id: string;
  word: string | null;
  meaning: string | null;
  category: string | null;
  level: string | null;
  is_mastered: boolean | null;
  last_reviewed_date: string | null;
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

interface CategoryRow {
  id: number;
  name: string;
  category_type: string;
}

interface CollectionRow {
  id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  level: string;
  book_type: string;
  word_count: number;
}

interface ApiError {
  message?: string;
  details?: string;
  hint?: string;
}

export class SupabaseDataService {
  private static readonly BASE_URL: string = 'https://uccznppecrkdbgykrucx.supabase.co/rest/v1/';
  private static readonly PUBLIC_KEY: string = 'sb_publishable_TWW6H1Xuq8gXp1xgDRKSbA_Gq2aNXwA';

  private static async request<T>(
    path: string,
    method: http.RequestMethod = http.RequestMethod.GET,
    body?: Object,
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
      'vocabulary?select=id,word,meaning,category,level,is_mastered,last_reviewed_date&user_id=eq.' +
      encodeURIComponent(session.user.id) + '&order=created_at.desc&limit=300'
    );
    return rows.map((row: VocabularyRow) => ({
      id: row.id,
      word: row.word || '',
      meaningZh: row.meaning || '',
      topic: row.category || '',
      partOfSpeech: row.level || '',
      isMastered: row.is_mastered === true,
      lastReviewedDate: row.last_reviewed_date || undefined
    }));
  }

  static async getProgress(): Promise<StudyProgress> {
    const session = await AuthService.getValidSession();
    const rows = await SupabaseDataService.request<ProgressRow[]>(
      'user_progress?select=id,learned_today,reviewed_today,streak,mastered_words,daily_goal,last_study_date&user_id=eq.' +
      encodeURIComponent(session.user.id) + '&limit=1'
    );
    if (!rows || rows.length === 0) {
      return {
        learnedToday: 0,
        reviewedToday: 0,
        streak: 0,
        masteredWords: 0,
        dailyGoal: 20
      };
    }
    const row = rows[0];
    return {
      learnedToday: Number(row.learned_today || 0),
      reviewedToday: Number(row.reviewed_today || 0),
      streak: Number(row.streak || 0),
      masteredWords: Number(row.mastered_words || 0),
      dailyGoal: Number(row.daily_goal || 20),
      lastStudyDate: row.last_study_date || undefined
    };
  }

  static async getCategories(): Promise<CategoryRow[]> {
    return await SupabaseDataService.request<CategoryRow[]>(
      'vocabulary_categories?select=id,name,category_type&order=name.asc'
    );
  }

  static async getPublishedCollections(): Promise<CollectionRow[]> {
    return await SupabaseDataService.request<CollectionRow[]>(
      'exam_collections?select=id,title,subtitle,description,level,book_type,word_count&is_published=eq.true&order=sort_order.asc'
    );
  }

  static async markMastered(vocabularyId: string): Promise<void> {
    const session = await AuthService.getValidSession();
    await SupabaseDataService.request<null>(
      'vocabulary?id=eq.' + encodeURIComponent(vocabularyId) +
      '&user_id=eq.' + encodeURIComponent(session.user.id),
      http.RequestMethod.PATCH,
      { is_mastered: true, last_reviewed_date: DateUtils.localDateKey() },
      'return=minimal'
    );
  }

  static async recordStudy(reviewed: boolean): Promise<StudyProgress> {
    const session = await AuthService.getValidSession();
    const today = DateUtils.localDateKey();
    const rows = await SupabaseDataService.request<ProgressRow[]>(
      'user_progress?select=id,learned_today,reviewed_today,streak,mastered_words,daily_goal,last_study_date&user_id=eq.' +
      encodeURIComponent(session.user.id) + '&limit=1'
    );
    const previous = rows && rows.length > 0 ? rows[0] : undefined;
    const lastDate = previous?.last_study_date || '';
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = DateUtils.localDateKey(yesterday);
    const nextStreak = lastDate === today ? Number(previous?.streak || 0) :
      (lastDate === yesterdayKey ? Number(previous?.streak || 0) + 1 : 1);
    const payload = {
      learned_today: (lastDate === today ? Number(previous?.learned_today || 0) : 0) + (reviewed ? 0 : 1),
      reviewed_today: (lastDate === today ? Number(previous?.reviewed_today || 0) : 0) + (reviewed ? 1 : 0),
      streak: nextStreak,
      mastered_words: Number(previous?.mastered_words || 0),
      daily_goal: Number(previous?.daily_goal || 20),
      last_study_date: today
    };
    if (previous) {
      await SupabaseDataService.request<null>(
        'user_progress?id=eq.' + encodeURIComponent(previous.id) +
        '&user_id=eq.' + encodeURIComponent(session.user.id),
        http.RequestMethod.PATCH,
        payload,
        'return=minimal'
      );
    } else {
      await SupabaseDataService.request<null>(
        'user_progress',
        http.RequestMethod.POST,
        { user_id: session.user.id, ...payload },
        'return=minimal'
      );
    }
    return await SupabaseDataService.getProgress();
  }
}
