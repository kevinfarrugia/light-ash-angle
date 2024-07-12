import { runTaskWhenIdle } from "./runTaskWhenIdle.mjs";

const INTERVAL = 3000;

let value = 0;

const results = document.getElementById("results");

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

  value += 1;
  
  results.insertAdjacentHTML("afterend", `<tr><td>Queue #${value}</td><td>${performance.now()}</td></tr>`);
  
  runTaskWhenIdle(
    () => {
      results.insertAdjacentHTML("afterend", `<tr><td>Execute #${value}</td><td>${performance.now()}</td></tr>`);
    },
    { ensureTasksRun: true }
  );

  block(Math.random() * amount);

  // randomly block every interval
  setTimeout(periodicBlock, Math.random() * INTERVAL);
}

function initialize() {
  periodicBlock();
}

initialize();
