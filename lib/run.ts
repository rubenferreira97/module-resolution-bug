import { piNumber } from "."; // BUG: "." is resolving to lib.ts instead of lib/index.ts

console.log(piNumber);

// import { eulerNumber } from "."; // The IDE reports errors, but the code runs fine.

// console.log(eulerNumber);