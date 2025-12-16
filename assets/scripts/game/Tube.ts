import { _decorator, Component } from 'cc';
const { ccclass } = _decorator;

@ccclass('Tube')
export class Tube extends Component {
    tubeId: number = -1;
    layers: number[] = []; // 颜色索引数组

    canPourTo(target: Tube): boolean {
        return false;
    }

    pourTo(target: Tube) {
        // TODO: 倒水逻辑
    }
}
