import { Router } from "express";
import { db } from "../store/memoryStore.js";
import { createClaimSchema, updateClaimStatusSchema } from "../validators/schemas.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ data: db.claims });
});

router.post("/", (req, res) => {
  const parsed = createClaimSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid claim payload", details: parsed.error.flatten() });
  }

  const newClaim = {
    id: `clm-${Date.now()}`,
    claimNumber: `CLM-2026-${Math.floor(100 + Math.random() * 900)}`,
    ...parsed.data,
    status: "Submitted",
  };
  db.claims.unshift(newClaim);
  res.status(201).json({ data: newClaim });
});

router.patch("/:id/status", (req, res) => {
  const parsed = updateClaimStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid status", details: parsed.error.flatten() });
  }

  const claim = db.claims.find((c) => c.id === req.params.id);
  if (!claim) {
    return res.status(404).json({ error: "Claim not found" });
  }

  claim.status = parsed.data.status;
  res.json({ data: claim });
});

export default router;