import { sort } from "./src/sort";

console.log("Examples:");
console.log("10x10x10, 1kg =>", sort(10, 10, 10, 1));           // STANDARD
console.log("100x100x100, 1kg =>", sort(100, 100, 100, 1));     // SPECIAL (bulky by volume)
console.log("150x10x10, 1kg =>", sort(150, 10, 10, 1));         // SPECIAL (bulky by dimension)
console.log("10x10x10, 20kg =>", sort(10, 10, 10, 20));         // SPECIAL (heavy)
console.log("150x100x100, 20kg =>", sort(150, 100, 100, 20));   // REJECTED (heavy + bulky)
