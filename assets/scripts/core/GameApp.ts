import { _decorator, Component, director } from 'cc';
const { ccclass } = _decorator;

@ccclass('GameApp')
export class GameApp extends Component {
    private static _instance: GameApp;

    static get instance(): GameApp {
        return this._instance;
    }

    onLoad() {
        if (GameApp._instance) {
            this.node.destroy();
            return;
        }
        GameApp._instance = this;
        director.addPersistRootNode(this.node);
    }

    start() {
        console.log('[GameApp] start');
    }
}
