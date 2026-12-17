import { Router } from "express";
import { db } from "../store/memoryStore.js";
import { createEndorsementSchema } from "../validators/schemas.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({ data: db.endorsements });
});

router.post("/", (req, res) => {
  const parsed = createEndorsementSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid endorsement payload", details: parsed.error.flatten() });
  }

  const newEndorsement = {
    id: `end-${Date.now()}`,
    ...parsed.data,
    status: "Pending",
    requestedAt: new Date().toISOString().slice(0, 10),
  };
  db.endorsements.unshift(newEndorsement);
  res.status(201).json({ data: newEndorsement });
});

export default router;