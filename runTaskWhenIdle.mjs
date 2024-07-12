import { cIC, rIC } from "./idle-callback-polyfill.mjs";

// microtasks are executed immediately after the current task and until the microtask queue is empty
const queueMicrotask = (task) => Promise.resolve().then(task);

/**
 * Wraps `requestIdleCallback` to execute a task when the browser is idle. Also:
 * 1. Uses a polyfill if the native function is not available.
 * 2. Can guarantee that the task is executed if the page is unloaded.
 */
export function runTaskWhenIdle(task, { timeout, ensureTasksRun } = {}) {
  const idleCallbackHandle = rIC(task, { timeout });
  // execute the task immediately if the page is unloaded
  if (ensureTasksRun) {
    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.visibilityState === "hidden" && idleCallbackHandle) {
          // cancel the idle callback
          cIC(idleCallbackHandle);
          
          // remove the idle callback handler
          idleCallbackHandle = null;
          
          // execute the task as a microstask
          queueMicrotask(task);
        }
      },
      { once: true }
    );
  }
}

// TODO: the advantange of managing a queue is that we only have one visibility change event listener