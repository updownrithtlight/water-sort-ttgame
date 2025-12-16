import { _decorator, Component } from 'cc';
const { ccclass } = _decorator;

@ccclass('UIManager')
export class UIManager extends Component {
    showToast(msg: string) {
        console.log('[UI]', msg);
    }
}
