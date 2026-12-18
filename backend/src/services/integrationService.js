const processedWebhookIds = new Set();
const notificationsLog = [];

export function recordWebhookEvent({ eventId, eventType, payload }) {
  if (!eventId) {
    const err = new Error("eventId is required for idempotent webhook processing");
    err.statusCode = 400;
    throw err;
  }

  if (processedWebhookIds.has(eventId)) {
    return { duplicate: true, eventId, eventType };
  }

  processedWebhookIds.add(eventId);
  const notification = {
    id: `ntf-${Date.now()}`,
    eventId,
    eventType,
    summary: `Processed ${eventType} for ${payload?.claimNumber || payload?.policyNumber || "record"}`,
    createdAt: new Date().toISOString(),
  };
  notificationsLog.unshift(notification);

  return { duplicate: false, notification };
}

export function getNotifications() {
  return notificationsLog;
}

export async function fetchAnalyticsSummary() {
  const baseUrl = process.env.ANALYTICS_SERVICE_URL || "http://localhost:8000";
  try {
    const res = await fetch(`${baseUrl}/api/analytics/summary`, {
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) {
      throw new Error(`Analytics service responded with ${res.status}`);
    }
    const data = await res.json();
    return { source: "fastapi-live", data };
  } catch {
    return {
      source: "fallback",
      data: {
        total_claims: 2,
        total_claim_amount: 127000,
        total_sum_insured: 1850000,
        loss_ratio_percent: 6.86,
        approved_or_settled_count: 1,
      },
    };
  }
}