"use client";

import { useState } from "react";
import { initialClaims } from "@/data/mockData";
import { Claim, ClaimStatus } from "@/types/insurance";

export default function ClaimsPage() {
  const [claims, setClaims] = useState<Claim[]>(initialClaims);

  const updateStatus = (id: string, status: ClaimStatus) => {
    setClaims((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Claims Review & Appeals</h1>
      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-slate-600">
            <tr>
              <th className="p-3">Claim #</th>
              <th className="p-3">Policy #</th>
              <th className="p-3">Claimant</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Reason</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {claims.map((c) => (
              <tr key={c.id} className="border-b last:border-none">
                <td className="p-3 font-mono text-xs">{c.claimNumber}</td>
                <td className="p-3 font-mono text-xs">{c.policyNumber}</td>
                <td className="p-3 font-medium">{c.claimant}</td>
                <td className="p-3">₹{c.claimAmount.toLocaleString("en-IN")}</td>
                <td className="p-3">{c.reason}</td>
                <td className="p-3">{c.status}</td>
                <td className="p-3">
                  <select
                    value={c.status}
                    onChange={(e) => updateStatus(c.id, e.target.value as ClaimStatus)}
                    className="rounded border px-2 py-1 text-xs"
                  >
                    <option value="Submitted">Submitted</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Appealed">Appealed</option>
                    <option value="Settled">Settled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}