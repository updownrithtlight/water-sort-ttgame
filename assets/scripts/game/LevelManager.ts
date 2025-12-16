import { _decorator, Component } from 'cc';
const { ccclass } = _decorator;

@ccclass('LevelManager')
export class LevelManager extends Component {
    currentLevel = 1;

    loadLevel(level: number) {
        console.log('[LevelManager] load level', level);
    }

    checkWin(): boolean {
        return false;
    }
}
