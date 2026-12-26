import { UIAbility } from '@kit.AbilityKit';
import { window } from '@kit.ArkUI';
import { Want } from '@kit.AbilityKit';

export default class EntryAbility extends UIAbility {
  onCreate(_want: Want): void {
    // App initialization is intentionally kept free of network calls.
    // Authentication and remote data loading will be added in dedicated services.
  }

  onWindowStageCreate(windowStage: window.WindowStage): void {
    windowStage.loadContent('pages/Index', (error) => {
      if (error.code) {
        console.error('Rexique loadContent failed: ' + JSON.stringify(error));
      }
    });
  }
}
