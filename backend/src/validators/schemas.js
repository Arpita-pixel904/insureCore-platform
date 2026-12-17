import { z } from "zod";

export const createQuoteSchema = z.object({
  applicantName: z.string().min(2).max(100),
  product: z.enum(["Health", "Motor", "Home", "Commercial"]),
  coverageAmount: z.number().min(100000).max(50000000),
});

export const createPolicySchema = z.object({
  holderName: z.string().min(2).max(100),
  product: z.enum(["Health", "Motor", "Home", "Commercial"]),
  sumInsured: z.number().min(100000),
  annualPremium: z.number().positive(),
  startDate: z.string().min(10),
  endDate: z.string().min(10),
});

export const createEndorsementSchema = z.object({
  policyNumber: z.string().min(4),
  changeType: z.string().min(2),
  description: z.string().min(5),
  premiumDelta: z.number().default(0),
});

export const createClaimSchema = z.object({
  policyNumber: z.string().min(4),
  claimant: z.string().min(2),
  incidentDate: z.string().min(10),
  claimAmount: z.number().positive(),
  reason: z.string().min(5),
});

export const updateClaimStatusSchema = z.object({
  status: z.enum(["Submitted", "Under Review", "Approved", "Rejected", "Appealed", "Settled"]),
});

export const createSettlementSchema = z.object({
  claimNumber: z.string().min(4),
  beneficiary: z.string().min(2),
  approvedAmount: z.number().positive(),
  payoutMode: z.enum(["NEFT", "RTGS", "IMPS"]),
  settlementDate: z.string().min(10),
});