import { createIdleScript } from "./idleScript.mjs";

const INTERVAL = 1000;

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
  const isUrgent = document.querySelector("#is-urgent").checked;

  value += 1;

  results.insertAdjacentHTML(
    "beforeend",
    `<tr><td>Queue: #${value}</td><td>${Math.round(
      performance.now()
    )}</td></tr>`
  );

  const [init] = createIdleScript(
    ((v) => () => {
      results.insertAdjacentHTML(
        "beforeend",
        `<tr><td>Exec: #${v}</td><td>${Math.round(performance.now())}</td></tr>`
      );
    })(value)
  );
  
  console.log(init);

  // yield to the main thread to allow the browser to paint visual updates before blocking
  setTimeout(() => {
    block(amount);
    // if urgent, execute the script immediately after unblocking
    if (isUrgent) {
      init();
    }
  });

  // block periodically
  setTimeout(periodicBlock, INTERVAL);
}

function initialize() {
  periodicBlock();
}

initialize();
