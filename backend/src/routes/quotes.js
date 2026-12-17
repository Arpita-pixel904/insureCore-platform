import { Router } from "express";
import { db } from "../store/memoryStore.js";
import { createQuoteSchema } from "../validators/schemas.js";
import { evaluateQuote } from "../services/underwritingService.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ data: db.quotes });
});

router.post("/", (req, res) => {
  const parsed = createQuoteSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid quote payload", details: parsed.error.flatten() });
  }

  const { riskScore, estimatedPremium } = evaluateQuote(parsed.data);
  const newQuote = {
    id: `qt-${Date.now()}`,
    ...parsed.data,
    riskScore,
    estimatedPremium,
    status: "Quoted",
  };
  db.quotes.unshift(newQuote);
  res.status(201).json({ data: newQuote });
});

export default router;