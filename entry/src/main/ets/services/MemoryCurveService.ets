import { PreferencesService } from './PreferenceService';

interface MemoryReviewEvent {
  elapsedDays: number;
  quality: number;
  at: number;
}

interface MemoryCurveRaw {
  events: MemoryReviewEvent[];
}

function computeCurveLoss(events: MemoryReviewEvent[], lambda: number): number {
  if (events.length === 0) return 0;
  let total = 0;
  for (let i = 0; i < events.length; i += 1) {
    const event = events[i];
    const predicted = Math.exp(-lambda * event.elapsedDays);
    const diff = event.quality - predicted;
    total += diff * diff;
  }
  return total / events.length;
}

export class MemoryCurveService {
  private static readonly DEFAULT_DECAY: number = 0.15;
  private static readonly MIN_DECAY: number = 0.03;
  private static readonly MAX_DECAY: number = 0.8;
  private static readonly MIN_REGULARIZED_LOSS: number = 0.15;
  private static readonly MIN_ELAPSED_DAYS: number = 0.25;
  private static readonly MAX_ELAPSED_DAYS: number = 90;
  private static readonly MIN_FIT_EVENTS: number = 8;
  private static readonly MAX_EVENTS: number = 400;
  private static readonly MIN_MULTIPLIER: number = 0.6;
  private static readonly MAX_MULTIPLIER: number = 1.6;

  static async recordReview(elapsedDays: number, rating: string): Promise<void> {
    if (!Number.isFinite(elapsedDays) || elapsedDays <= 0) return;
    const quality = rating === 'easy' ? 1 : (rating === 'good' ? 1 : (rating === 'hard' ? 0.6 : 0));
    const event: MemoryReviewEvent = {
      elapsedDays: Math.min(elapsedDays, MemoryCurveService.MAX_ELAPSED_DAYS),
      quality: quality,
      at: Date.now()
    };
    const events = await MemoryCurveService.loadEvents();
    events.push(event);
    if (events.length > MemoryCurveService.MAX_EVENTS) {
      events.splice(0, events.length - MemoryCurveService.MAX_EVENTS);
    }
    try {
      await PreferencesService.setMemoryCurveEvents(JSON.stringify({ events: events }));
    } catch (_error) {
      console.warn('Rexique memory curve history save failed.');
    }
  }

  static async getIntervalMultiplier(): Promise<number> {
    const events = await MemoryCurveService.loadEvents();
    const usable: MemoryReviewEvent[] = [];
    for (let i = 0; i < events.length; i += 1) {
      const event = events[i];
      if (event.elapsedDays >= MemoryCurveService.MIN_ELAPSED_DAYS &&
        event.elapsedDays <= MemoryCurveService.MAX_ELAPSED_DAYS) {
        usable.push(event);
      }
    }
    if (usable.length < MemoryCurveService.MIN_FIT_EVENTS) return 1;
    const decay = MemoryCurveService.fitDecay(usable);
    if (!Number.isFinite(decay) || decay <= 0) return 1;
    const raw = MemoryCurveService.DEFAULT_DECAY / decay;
    return Math.max(MemoryCurveService.MIN_MULTIPLIER, Math.min(MemoryCurveService.MAX_MULTIPLIER, raw));
  }

  static async resetHistory(): Promise<void> {
    try {
      await PreferencesService.setMemoryCurveEvents(JSON.stringify({ events: [] }));
    } catch (_error) {
      console.warn('Rexique memory curve history reset failed.');
    }
  }

  private static fitDecay(events: MemoryReviewEvent[]): number {
    const range = MemoryCurveService.MAX_DECAY - MemoryCurveService.MIN_DECAY;
    let bestLambda = MemoryCurveService.DEFAULT_DECAY;
    let bestLoss = Number.MAX_VALUE;
    const coarseSteps = 80;
    for (let i = 0; i <= coarseSteps; i += 1) {
      const lambda = MemoryCurveService.MIN_DECAY + range * i / coarseSteps;
      const loss = MemoryCurveService.regularizedLoss(events, lambda);
      if (loss < bestLoss) {
        bestLoss = loss;
        bestLambda = lambda;
      }
    }
    const step = range / coarseSteps;
    const low = Math.max(MemoryCurveService.MIN_DECAY, bestLambda - step);
    const high = Math.min(MemoryCurveService.MAX_DECAY, bestLambda + step);
    const fineSteps = 40;
    for (let i = 0; i <= fineSteps; i += 1) {
      const lambda = low + (high - low) * i / fineSteps;
      const loss = MemoryCurveService.regularizedLoss(events, lambda);
      if (loss < bestLoss) {
        bestLoss = loss;
        bestLambda = lambda;
      }
    }
    return bestLambda;
  }

  private static regularizedLoss(events: MemoryReviewEvent[], lambda: number): number {
    const dataLoss = computeCurveLoss(events, lambda);
    const decayOffset = (lambda - MemoryCurveService.DEFAULT_DECAY) / MemoryCurveService.DEFAULT_DECAY;
    const priorWeight = events.length < 20 ? 0.25 : MemoryCurveService.MIN_REGULARIZED_LOSS * 0.1;
    return dataLoss + priorWeight * decayOffset * decayOffset;
  }

  private static async loadEvents(): Promise<MemoryReviewEvent[]> {
    const raw = await PreferencesService.getMemoryCurveEvents();
    try {
      const parsed = JSON.parse(raw) as MemoryCurveRaw;
      if (!parsed || !Array.isArray(parsed.events)) return [];
      const events: MemoryReviewEvent[] = [];
      parsed.events.forEach((item: MemoryReviewEvent) => {
        if (typeof item.elapsedDays !== 'number' || typeof item.quality !== 'number') return;
        if (!Number.isFinite(item.elapsedDays) || !Number.isFinite(item.quality)) return;
        events.push({
          elapsedDays: item.elapsedDays,
          quality: item.quality,
          at: typeof item.at === 'number' ? item.at : 0
        });
      });
      return events;
    } catch (_error) {
      return [];
    }
  }
}
