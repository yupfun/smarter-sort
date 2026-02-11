"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sort_1 = require("../src/sort");
function assertEqual(actual, expected, message) {
    if (actual !== expected) {
        throw new Error(`${message}\nExpected: ${expected}\nActual:   ${actual}`);
    }
}
function assertThrows(fn, message) {
    let threw = false;
    try {
        fn();
    }
    catch {
        threw = true;
    }
    if (!threw) {
        throw new Error(message);
    }
}
// ---- Core behavior tests ----
// STANDARD: neither bulky nor heavy
assertEqual((0, sort_1.sort)(10, 10, 10, 1), "STANDARD", "Small + light should be STANDARD");
// Bulky by volume (exact threshold)
assertEqual((0, sort_1.sort)(100, 100, 100, 1), "SPECIAL", "Volume 1,000,000 should be bulky => SPECIAL");
// Bulky by dimension (exact threshold)
assertEqual((0, sort_1.sort)(150, 10, 10, 1), "SPECIAL", "One dimension 150 should be bulky => SPECIAL");
// Heavy (exact threshold)
assertEqual((0, sort_1.sort)(10, 10, 10, 20), "SPECIAL", "Mass 20 should be heavy => SPECIAL");
// Both heavy + bulky => REJECTED
assertEqual((0, sort_1.sort)(150, 100, 100, 20), "REJECTED", "Bulky + heavy should be REJECTED");
// Close-but-not cases
assertEqual((0, sort_1.sort)(149.999, 10, 10, 19.999), "STANDARD", "Values below thresholds should remain STANDARD");
// ---- Input validation tests ----
assertThrows(() => (0, sort_1.sort)(-1, 10, 10, 1), "Negative width should throw");
assertThrows(() => (0, sort_1.sort)(10, -1, 10, 1), "Negative height should throw");
assertThrows(() => (0, sort_1.sort)(10, 10, -1, 1), "Negative length should throw");
assertThrows(() => (0, sort_1.sort)(10, 10, 10, -1), "Negative mass should throw");
assertThrows(() => (0, sort_1.sort)(Number.NaN, 10, 10, 1), "NaN input should throw");
assertThrows(() => (0, sort_1.sort)(Number.POSITIVE_INFINITY, 10, 10, 1), "Infinity input should throw");
// Type-level checks are enforced by TypeScript at compile time,
// but at runtime you can still pass non-numbers via `as unknown as number`.
assertThrows(() => (0, sort_1.sort)("10", 10, 10, 1), "Non-number at runtime should throw");
console.log("All tests passed ✅");
