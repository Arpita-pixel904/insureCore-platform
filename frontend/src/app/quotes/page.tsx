"use client";

import { useState } from "react";
import { initialQuotes } from "@/data/mockData";
import { InsuranceProduct, Quote } from "@/types/insurance";

export default function QuotesPage() {
  const [quotes, setQuotes] = useState<Quote[]>(initialQuotes);
  const [applicantName, setApplicantName] = useState("");
  const [product, setProduct] = useState<InsuranceProduct>("Health");
  const [coverageAmount, setCoverageAmount] = useState(500000);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim()) return;
    const rate = product === "Health" ? 0.018 : product === "Motor" ? 0.016 : product === "Home" ? 0.005 : 0.01;
    const newQuote: Quote = {
      id: `qt-${Date.now()}`,
      applicantName: applicantName.trim(),
      product,
      coverageAmount,
      riskScore: Math.floor(25 + Math.random() * 45),
      estimatedPremium: Math.round(coverageAmount * rate),
      status: "Quoted",
    };
    setQuotes([newQuote, ...quotes]);
    setApplicantName("");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Policy Quotes & Underwriting Estimate</h1>

      <form onSubmit={handleGenerate} className="grid gap-4 rounded-xl border bg-white p-5 shadow-sm sm:grid-cols-4">
        <input
          value={applicantName}
          onChange={(e) => setApplicantName(e.target.value)}
          placeholder="Applicant Name"
          className="rounded-md border px-3 py-2 text-sm"
          required
        />
        <select
          value={product}
          onChange={(e) => setProduct(e.target.value as InsuranceProduct)}
          className="rounded-md border px-3 py-2 text-sm"
        >
          <option value="Health">Health</option>
          <option value="Motor">Motor</option>
          <option value="Home">Home</option>
          <option value="Commercial">Commercial</option>
        </select>
        <input
          type="number"
          value={coverageAmount}
          onChange={(e) => setCoverageAmount(Number(e.target.value))}
          min={100000}
          step={50000}
          className="rounded-md border px-3 py-2 text-sm"
        />
        <button type="submit" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
          Generate Quote
        </button>
      </form>

      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-slate-600">
            <tr>
              <th className="p-3">Applicant</th>
              <th className="p-3">Product</th>
              <th className="p-3">Coverage</th>
              <th className="p-3">Risk Score</th>
              <th className="p-3">Est. Premium</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {quotes.map((q) => (
              <tr key={q.id} className="border-b last:border-none">
                <td className="p-3 font-medium">{q.applicantName}</td>
                <td className="p-3">{q.product}</td>
                <td className="p-3">₹{q.coverageAmount.toLocaleString("en-IN")}</td>
                <td className="p-3">{q.riskScore}/100</td>
                <td className="p-3">₹{q.estimatedPremium.toLocaleString("en-IN")}</td>
                <td className="p-3">{q.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}