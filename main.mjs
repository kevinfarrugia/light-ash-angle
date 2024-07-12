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

  const value = Math.round(performance.now() / 1000);
  performance.mark(`Queued task #${value}`);
  runTaskWhenIdle(() => {
    performance.mark(`Execute task #${value}`);
  }, { ensureTasksRun: true });

  block(Math.random() * amount);

  // randomly block every interval
  setTimeout(periodicBlock, Math.random() * INTERVAL);
}

function initialize() {
  periodicBlock();
}

initialize();
