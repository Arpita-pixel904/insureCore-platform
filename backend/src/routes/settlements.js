import { Router } from "express";
import { db } from "../store/memoryStore.js";
import { createSettlementSchema } from "../validators/schemas.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ data: db.settlements });
});

router.post("/", (req, res) => {
  const parsed = createSettlementSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid settlement payload", details: parsed.error.flatten() });
  }

  const newSettlement = {
    id: `set-${Date.now()}`,
    ...parsed.data,
    status: "Scheduled",
  };
  db.settlements.unshift(newSettlement);
  res.status(201).json({ data: newSettlement });
});

export default router;