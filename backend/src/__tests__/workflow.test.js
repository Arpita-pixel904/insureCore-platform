import test from "node:test";
import assert from "node:assert/strict";
import { transitionClaim, validateTransition } from "../services/claimsWorkflow.js";

test("allows valid Submitted -> Under Review -> Approved -> Settled flow", () => {
  const claim = { id: "clm-t1", status: "Submitted", auditTrail: [] };
  transitionClaim(claim, "Under Review", "adjuster", "Docs received");
  transitionClaim(claim, "Approved", "adjuster", "Verified");
  transitionClaim(claim, "Settled", "finance", "NEFT completed");

  assert.equal(claim.status, "Settled");
  assert.equal(claim.auditTrail.length, 3);
});

test("rejects invalid Submitted -> Settled jump with 409", () => {
  const check = validateTransition("Submitted", "Settled");
  assert.equal(check.ok, false);

  const claim = { id: "clm-t2", status: "Submitted", auditTrail: [] };
  assert.throws(
    () => transitionClaim(claim, "Settled", "adjuster"),
    (err) => err.statusCode === 409
  );
});

test("supports Rejected -> Appealed -> Under Review flow", () => {
  const claim = { id: "clm-t3", status: "Rejected", auditTrail: [] };
  transitionClaim(claim, "Appealed", "customer", "Submitted additional bill");
  transitionClaim(claim, "Under Review", "senior-adjuster", "Reopened");
  assert.equal(claim.status, "Under Review");
  assert.equal(claim.auditTrail.length, 2);
});