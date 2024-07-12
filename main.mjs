import { runTaskWhenIdle } from "./runTaskWhenIdle.mjs";

const INTERVAL = 5000;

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
  
  results.insertAdjacentHTML("beforeend", `<tr><td>Queue #${value}</td><td>${performance.now()}</td></tr>`);
  
  runTaskWhenIdle(
    () => {
      results.insertAdjacentHTML("beforeend", `<tr><td>Execute #${value}</td><td>${performance.now()}</td></tr>`);
    },
    { ensureTasksRun: true }
  );

  // yield to the main thread to allow the browser to paint visual updates before blocking
  setTimeout(() => {
    block(Math.random() * amount);    
  })

  // randomly block every interval
  setTimeout(periodicBlock, Math.random() * INTERVAL);
}

function initialize() {
  periodicBlock();
}

initialize();
