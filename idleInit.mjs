import { cIC, rIC } from "./idleCallbackPolyfill.mjs";
/**
 * Wraps a callback in a requestIdleCallback to execute when the browser is idle. Also:
 * 1. Uses a polyfill if the native function is not available.
 * 2. Can guarantee that the task will be executed immediately when called.
 */
export class IdleInit {
    constructor(callback) {
        this.isInitialized = false;
        this.callback = callback;
        this.idleHandle = rIC(() => {
            this.callback();
            console.log("rIC");
            this.isInitialized = true;
        });
    }
    /**
     * If callback has not been called, it will cancel any scheduled requestIdleCallback and be called immediately.
     */
    init() {
        if (!this.isInitialized) {
            console.log("init");
            this.cancleIdleInit();
        }
        this.callback();
    }
    /**
     * Cancels any scheduled requestIdleCallback and resets the handle.
     */
    cancleIdleInit() {
        if (this.idleHandle) {
            cIC(this.idleHandle);
            this.idleHandle = null;
        }
    }
}
