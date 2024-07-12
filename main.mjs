import { runTaskWhenIdle } from "./runTaskWhenIdle.mjs";

const INTERVAL = 3000;

function block(blockingTime = 0) {
  const blockingStart = performance.now();
  while (performance.now() < blockingStart + blockingTime) {
    // Block...
  }
}

function periodicBlock() {
  const amount = Number(
    document.querySelector("#periodic-blocking-amount").value
  );
  const max = Number(document.querySelector("#periodic-blocking-amount").max);

  block(Math.random() * amount);

  // Randomly block (based on amount) three times per revolution.
  setTimeout(periodicBlock, Math.random() * (INTERVAL / 3));
}

function initialize() {
  setInterval(() => {
    const value = performance.now();
  console.log("Queued task")
    runTaskWhenIdle(
      () => {
        console.log(value);
      },
      { ensureTasksRun: true }
    );
  }, INTERVAL);

  periodicBlock();
}

initialize();
