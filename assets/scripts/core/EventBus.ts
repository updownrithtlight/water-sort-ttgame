type EventCallback = (...args: any[]) => void;

export class EventBus {
    private static events: Map<string, EventCallback[]> = new Map();

    static on(event: string, cb: EventCallback) {
        const list = this.events.get(event) || [];
        list.push(cb);
        this.events.set(event, list);
    }

    static off(event: string, cb: EventCallback) {
        const list = this.events.get(event);
        if (!list) return;
        const idx = list.indexOf(cb);
        if (idx !== -1) list.splice(idx, 1);
    }

    static emit(event: string, ...args: any[]) {
        const list = this.events.get(event);
        if (!list) return;
        list.forEach(cb => cb(...args));
    }
}
