import { Claim, Endorsement, Policy, Quote, Settlement } from "@/types/insurance";

export const initialPolicies: Policy[] = [
  {
    id: "pol-1",
    policyNumber: "INC-HL-2026-1001",
    holderName: "Aarav Deshmukh",
    product: "Health",
    sumInsured: 1000000,
    annualPremium: 18500,
    status: "Active",
    startDate: "2026-01-15",
    endDate: "2027-01-14",
  },
  {
    id: "pol-2",
    policyNumber: "INC-MT-2026-1042",
    holderName: "Sneha Kulkarni",
    product: "Motor",
    sumInsured: 850000,
    annualPremium: 14200,
    status: "Active",
    startDate: "2026-03-01",
    endDate: "2027-02-28",
  },
  {
    id: "pol-3",
    policyNumber: "INC-HM-2026-1109",
    holderName: "Rohan Mehta",
    product: "Home",
    sumInsured: 4500000,
    annualPremium: 21000,
    status: "Pending Underwriting",
    startDate: "2026-12-01",
    endDate: "2027-11-30",
  },
];

export const initialQuotes: Quote[] = [
  {
    id: "qt-1",
    applicantName: "Priya Joshi",
    product: "Health",
    coverageAmount: 1500000,
    riskScore: 32,
    estimatedPremium: 24500,
    status: "Quoted",
  },
  {
    id: "qt-2",
    applicantName: "Vikram Nair",
    product: "Commercial",
    coverageAmount: 10000000,
    riskScore: 61,
    estimatedPremium: 98000,
    status: "Draft",
  },
];

export const initialClaims: Claim[] = [
  {
    id: "clm-1",
    claimNumber: "CLM-2026-501",
    policyNumber: "INC-HL-2026-1001",
    claimant: "Aarav Deshmukh",
    incidentDate: "2026-11-10",
    claimAmount: 85000,
    reason: "Hospitalization & surgical recovery",
    status: "Under Review",
  },
  {
    id: "clm-2",
    claimNumber: "CLM-2026-509",
    policyNumber: "INC-MT-2026-1042",
    claimant: "Sneha Kulkarni",
    incidentDate: "2026-11-28",
    claimAmount: 42000,
    reason: "Front bumper & headlight collision damage",
    status: "Approved",
  },
];

export const initialEndorsements: Endorsement[] = [
  {
    id: "end-1",
    policyNumber: "INC-HL-2026-1001",
    changeType: "Add Dependent",
    description: "Add spouse coverage under family floater",
    premiumDelta: 6500,
    status: "Pending",
    requestedAt: "2026-12-05",
  },
  {
    id: "end-2",
    policyNumber: "INC-MT-2026-1042",
    changeType: "Address Update",
    description: "Update residential city address to Pune",
    premiumDelta: 0,
    status: "Applied",
    requestedAt: "2026-10-12",
  },
];

export const initialSettlements: Settlement[] = [
  {
    id: "set-1",
    claimNumber: "CLM-2026-509",
    beneficiary: "Sneha Kulkarni",
    approvedAmount: 42000,
    payoutMode: "NEFT",
    settlementDate: "2026-12-10",
    status: "Processed",
  },
  {
    id: "set-2",
    claimNumber: "CLM-2026-498",
    beneficiary: "Kabir Verma",
    approvedAmount: 115000,
    payoutMode: "RTGS",
    settlementDate: "2026-12-20",
    status: "Scheduled",
  },
];