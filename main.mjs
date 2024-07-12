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

  // Randomly block (based on amount) ten times per interval.
  setTimeout(periodicBlock, (INTERVAL / 10));
}

function initialize() {
  setInterval(() => {
    const value = Math.round(performance.now() / 1000);
    console.log(`${performance.now()}: Queued task #${value}`);
    runTaskWhenIdle(
      () => {
        console.log(`${performance.now()}: Execute task #${value}`);
      }
    );
  }, INTERVAL);

  periodicBlock();
}

initialize();
