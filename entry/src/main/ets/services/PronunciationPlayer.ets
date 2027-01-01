import { media } from '@kit.MediaKit';
import { BusinessError } from '@kit.BasicServicesKit';

export class PronunciationPlayer {
  private avPlayer: media.AVPlayer | undefined = undefined;
  private segments: string[] = [];
  private segmentIndex: number = 0;
  private runId: number = 0;
  private statusListener: (status: string) => void = (_status: string) => {};

  play(urls: string[], onStatus: (status: string) => void): void {
    this.stop();
    this.statusListener = onStatus;
    if (urls.length === 0) {
      this.emit('error');
      return;
    }
    this.segments = urls;
    this.segmentIndex = 0;
    this.runId += 1;
    const run = this.runId;
    this.emit('loading');
    this.startPlayback(run);
  }

  stop(): void {
    this.runId += 1;
    this.segments = [];
    this.segmentIndex = 0;
    const player = this.avPlayer;
    this.avPlayer = undefined;
    if (player) {
      player.release().catch((_error: BusinessError) => {
      });
    }
  }

  private emit(status: string): void {
    this.statusListener(status);
  }

  private async startPlayback(run: number): Promise<void> {
    try {
      const player = await media.createAVPlayer();
      if (run !== this.runId) {
        player.release().catch((_error: BusinessError) => {
        });
        return;
      }
      this.avPlayer = player;
      player.on('stateChange', (state: media.AVPlayerState) => {
        this.handleStateChange(run, state);
      });
      player.on('error', (error: BusinessError) => {
        this.fail(run, error.message);
      });
      this.loadCurrentSegment(run);
    } catch (error) {
      const message = error instanceof Error ? error.message : '音频播放器初始化失败。';
      this.fail(run, message);
    }
  }

  private loadCurrentSegment(run: number): void {
    if (run !== this.runId || !this.avPlayer) return;
    if (this.segmentIndex >= this.segments.length) {
      this.finish(run);
      return;
    }
    this.avPlayer.url = this.segments[this.segmentIndex];
  }

  private handleStateChange(run: number, state: media.AVPlayerState): void {
    if (run !== this.runId || !this.avPlayer) return;
    const player = this.avPlayer;
    if (state === 'idle') {
      this.loadCurrentSegment(run);
      return;
    }
    if (state === 'initialized') {
      player.prepare().catch((error: BusinessError) => {
        this.fail(run, error.message);
      });
      return;
    }
    if (state === 'prepared') {
      this.emit('playing');
      player.play().catch((error: BusinessError) => {
        this.fail(run, error.message);
      });
      return;
    }
    if (state === 'completed') {
      if (this.segmentIndex + 1 < this.segments.length) {
        this.segmentIndex += 1;
        player.reset().catch((error: BusinessError) => {
          this.fail(run, error.message);
        });
      } else {
        this.finish(run);
      }
      return;
    }
    if (state === 'error') {
      this.fail(run, '音频播放失败。');
    }
  }

  private finish(run: number): void {
    if (run !== this.runId) return;
    this.emit('ended');
    const player = this.avPlayer;
    this.avPlayer = undefined;
    this.segments = [];
    if (player) {
      player.release().catch((_error: BusinessError) => {
      });
    }
  }

  private fail(run: number, _message: string): void {
    if (run !== this.runId) return;
    this.emit('error');
    const player = this.avPlayer;
    this.avPlayer = undefined;
    this.segments = [];
    if (player) {
      player.release().catch((_error: BusinessError) => {
      });
    }
  }
}
