import { AbilityConstant, UIAbility, Want } from '@kit.AbilityKit';
import { window } from '@kit.ArkUI';

export default class EntryAbility extends UIAbility {
  static pendingAuthUri: string = '';
  static authUriHandler: ((uri: string) => void) | undefined = undefined;

  static consumePendingAuthUri(): string {
    const uri = EntryAbility.pendingAuthUri;
    EntryAbility.pendingAuthUri = '';
    return uri;
  }

  private captureAuthUri(want: Want): void {
    const uri = want?.uri || '';
    if (!uri || uri.toLowerCase().indexOf('rexique://auth/callback') !== 0) return;
    if (EntryAbility.authUriHandler) {
      EntryAbility.authUriHandler(uri);
    } else {
      EntryAbility.pendingAuthUri = uri;
    }
  }

  onCreate(want: Want, _launchParam: AbilityConstant.LaunchParam): void {
    this.captureAuthUri(want);
  }

  onNewWant(want: Want, _launchParam: AbilityConstant.LaunchParam): void {
    this.captureAuthUri(want);
  }

  onWindowStageCreate(windowStage: window.WindowStage): void {
    windowStage.loadContent('pages/Index', (error) => {
      if (error.code) {
        console.error('Rexique loadContent failed: ' + JSON.stringify(error));
      }
    });
  }
}
