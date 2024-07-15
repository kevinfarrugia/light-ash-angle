import { IdleInit } from "./idleInit.mjs";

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
  
  results.insertAdjacentHTML("beforeend", `<tr><td>Queue #${value}</td><td>${performance.now()}</td></tr>`);
  
  new IdleInit(((v) => {
    results.insertAdjacentHTML("beforeend", `<tr><td>Init #${v}</td><td>${performance.now()}</td></tr>`);  
  })(value));
  
  // yield to the main thread to allow the browser to paint visual updates before blocking
  setTimeout(() => {
    block(amount);    
  })

  // randomly block every interval
  setTimeout(periodicBlock, INTERVAL);
}

function initialize() {
  periodicBlock();
}

initialize();
