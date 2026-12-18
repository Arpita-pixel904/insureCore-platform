export const ALLOWED_TRANSITIONS = {
  Submitted: ["Under Review", "Rejected"],
  "Under Review": ["Approved", "Rejected"],
  Rejected: ["Appealed"],
  Appealed: ["Under Review", "Approved", "Rejected"],
  Approved: ["Settled"],
  Settled: [],
};

export function validateTransition(currentStatus, nextStatus) {
  const allowed = ALLOWED_TRANSITIONS[currentStatus] || [];
  if (!allowed.includes(nextStatus)) {
    return {
      ok: false,
      message: `Invalid transition from '${currentStatus}' to '${nextStatus}'. Allowed: ${allowed.length ? allowed.join(", ") : "none"}`,
    };
  }
  return { ok: true };
}

export function transitionClaim(claim, nextStatus, actor = "system", note = "") {
  const check = validateTransition(claim.status, nextStatus);
  if (!check.ok) {
    const err = new Error(check.message);
    err.statusCode = 409;
    throw err;
  }

  const previousStatus = claim.status;
  claim.status = nextStatus;

  if (!Array.isArray(claim.auditTrail)) {
    claim.auditTrail = [];
  }

  claim.auditTrail.push({
    from: previousStatus,
    to: nextStatus,
    actor,
    note,
    timestamp: new Date().toISOString(),
  });

  return claim;
}