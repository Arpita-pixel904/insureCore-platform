import { Router } from "express";
import {
  fetchAnalyticsSummary,
  getNotifications,
  recordWebhookEvent,
} from "../services/integrationService.js";

const router = Router();

router.post("/webhooks/payment", (req, res) => {
  try {
    const result = recordWebhookEvent({
      eventId: req.body.eventId,
      eventType: req.body.eventType || "settlement.completed",
      payload: req.body.payload || {},
    });

    if (result.duplicate) {
      return res.status(200).json({
        status: "ignored_duplicate",
        eventId: result.eventId,
      });
    }

    res.status(201).json({
      status: "processed",
      data: result.notification,
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ error: err.message });
  }
});

router.get("/notifications", (req, res) => {
  res.json({ data: getNotifications() });
});

router.get("/analytics/summary", async (req, res) => {
  const summary = await fetchAnalyticsSummary();
  res.json(summary);
});

export default router;