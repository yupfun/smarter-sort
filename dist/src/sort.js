"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sort = sort;
/**
 * Sort packages into stacks based on dimensions (cm) and mass (kg).
 *
 * Rules:
 * - Bulky if volume >= 1_000_000 cm^3 OR any dimension >= 150 cm
 * - Heavy if mass >= 20 kg
 * - REJECTED if both bulky and heavy
 * - SPECIAL if bulky XOR heavy (either one)
 * - STANDARD if neither
 */
function sort(width, height, length, mass) {
    const inputs = { width, height, length, mass };
    // Basic input validation for robustness / edge cases
    for (const [key, value] of Object.entries(inputs)) {
        if (typeof value !== "number" || !Number.isFinite(value)) {
            throw new TypeError(`${key} must be a finite number`);
        }
        if (value < 0) {
            throw new RangeError(`${key} must be >= 0`);
        }
    }
    const volume = width * height * length;
    const bulky = volume >= 1000000 ||
        width >= 150 ||
        height >= 150 ||
        length >= 150;
    const heavy = mass >= 20;
    if (bulky && heavy)
        return "REJECTED";
    if (bulky || heavy)
        return "SPECIAL";
    return "STANDARD";
}
