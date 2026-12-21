import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyPackage,
  calculate,
  defaultInput,
  jodToUsd,
} from "../lib/calculator.ts";

describe("calculator", () => {
  it("keeps economy cheaper than professional for the same flock", () => {
    const economy = calculate(applyPackage(defaultInput({ heads: 100 }), "economy"));
    const pro = calculate(applyPackage(defaultInput({ heads: 100 }), "pro"));
    assert.ok(economy.capexJod < pro.capexJod);
    assert.equal(economy.advancedHeads, 0);
    assert.ok(pro.advancedHeads > 0);
  });

  it("does not treat potential savings as guaranteed profit", () => {
    const result = calculate(defaultInput({ annualLossJod: 0, annualFeedJod: 0, annualVetJod: 0 }));
    assert.equal(result.potentialSavingsJod, 0);
    assert.equal(result.paybackMonths, null);
  });

  it("scales identified heads with flock size", () => {
    const small = calculate(defaultInput({ heads: 10, devices: 10 }));
    const large = calculate(defaultInput({ heads: 500, devices: 500 }));
    assert.ok(large.capexJod > small.capexJod);
    assert.ok(large.costPerAnimalJod < small.costPerAnimalJod + 40);
  });

  it("converts JOD to USD with the documented peg assumption", () => {
    assert.ok(Math.abs(jodToUsd(0.709) - 1) < 0.001);
  });
});
