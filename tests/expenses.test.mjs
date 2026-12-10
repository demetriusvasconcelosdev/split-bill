import test from "node:test";
import assert from "node:assert/strict";
import { totalPaid } from "../src/domain/expenses.ts";
test("expenses rules", () =>
  assert.equal(totalPaid([{ cents: 24 }, { cents: 72 }]), 96));
