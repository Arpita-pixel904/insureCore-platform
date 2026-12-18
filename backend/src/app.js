import express from "express";
import cors from "cors";
import { auditLogger, rateLimiter, securityHeaders } from "./middleware/security.js";
import authRouter from "./routes/auth.js";
import quotesRouter from "./routes/quotes.js";
import policiesRouter from "./routes/policies.js";
import endorsementsRouter from "./routes/endorsements.js";
import claimsRouter from "./routes/claims.js";
import settlementsRouter from "./routes/settlements.js";
import integrationsRouter from "./routes/integrations.js";

const app = express();

app.disable("x-powered-by");
app.use(securityHeaders);
app.use(auditLogger);
app.use(rateLimiter);
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "insurecore-backend" });
});

app.use("/api/auth", authRouter);
app.use("/api/quotes", quotesRouter);
app.use("/api/policies", policiesRouter);
app.use("/api/endorsements", endorsementsRouter);
app.use("/api/claims", claimsRouter);
app.use("/api/settlements", settlementsRouter);
app.use("/api/integrations", integrationsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

export default app;