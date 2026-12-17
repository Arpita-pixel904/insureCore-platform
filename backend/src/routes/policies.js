import { Router } from "express";
import { db } from "../store/memoryStore.js";
import { createPolicySchema } from "../validators/schemas.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ data: db.policies });
});

router.post("/", (req, res) => {
  const parsed = createPolicySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid policy payload", details: parsed.error.flatten() });
  }

  const prefix = parsed.data.product.slice(0, 2).toUpperCase();
  const newPolicy = {
    id: `pol-${Date.now()}`,
    policyNumber: `INC-${prefix}-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    ...parsed.data,
    status: "Pending Underwriting",
  };
  db.policies.unshift(newPolicy);
  res.status(201).json({ data: newPolicy });
});

export default router;