export type InsuranceProduct = "Health" | "Motor" | "Home" | "Commercial";
export type PolicyStatus = "Active" | "Pending Underwriting" | "Expired" | "Cancelled";
export type ClaimStatus = "Submitted" | "Under Review" | "Approved" | "Rejected" | "Appealed" | "Settled";

export interface Policy {
  id: string;
  policyNumber: string;
  holderName: string;
  product: InsuranceProduct;
  sumInsured: number;
  annualPremium: number;
  status: PolicyStatus;
  startDate: string;
  endDate: string;
}

export interface Quote {
  id: string;
  applicantName: string;
  product: InsuranceProduct;
  coverageAmount: number;
  riskScore: number;
  estimatedPremium: number;
  status: "Draft" | "Quoted" | "Approved";
}

export interface Claim {
  id: string;
  claimNumber: string;
  policyNumber: string;
  claimant: string;
  incidentDate: string;
  claimAmount: number;
  reason: string;
  status: ClaimStatus;
}

export interface Endorsement {
  id: string;
  policyNumber: string;
  changeType: string;
  description: string;
  premiumDelta: number;
  status: "Pending" | "Approved" | "Applied";
  requestedAt: string;
}

export interface Settlement {
  id: string;
  claimNumber: string;
  beneficiary: string;
  approvedAmount: number;
  payoutMode: "NEFT" | "RTGS" | "IMPS";
  settlementDate: string;
  status: "Processed" | "Scheduled";
}