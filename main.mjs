import { runTaskWhenIdle } from "./runTaskWhenIdle.mjs";

const input = $(`#blocking-time`);
const value = $(`#blocking-time-value`);

setInterval(() => {
  console.log(value)
}, 5000);

runTaskWhenIdle(() => {
  console.log("A");
});
