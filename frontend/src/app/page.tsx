import Link from "next/link";
import {
  initialClaims,
  initialEndorsements,
  initialPolicies,
  initialQuotes,
  initialSettlements,
} from "@/data/mockData";

export default function DashboardPage() {
  const totalSumInsured = initialPolicies.reduce((acc, p) => acc + p.sumInsured, 0);
  const totalClaimsValue = initialClaims.reduce((acc, c) => acc + c.claimAmount, 0);

  const cards = [
    { label: "Active & Pending Policies", value: initialPolicies.length, href: "/policies" },
    { label: "Open Quotes", value: initialQuotes.length, href: "/quotes" },
    { label: "Pending Endorsements", value: initialEndorsements.length, href: "/endorsements" },
    { label: "Total Claims", value: initialClaims.length, href: "/claims" },
    { label: "Settlements Tracked", value: initialSettlements.length, href: "/settlements" },
    {
      label: "Total Sum Insured",
      value: `₹${(totalSumInsured / 100000).toFixed(1)}L`,
      href: "/policies",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-xl bg-gradient-to-r from-indigo-700 to-blue-600 p-6 text-white shadow-sm">
        <h1 className="text-2xl font-bold">InsureCore Operations Portal</h1>
        <p className="mt-1 text-sm text-indigo-100">
          Manage policy quotes, underwriting, endorsements, claims review, appeals, and settlements using synthetic data.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{card.value}</p>
          </Link>
        ))}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Claims Exposure Snapshot</h2>
        <p className="mt-1 text-sm text-slate-600">
          Current active claims total <strong>₹{totalClaimsValue.toLocaleString("en-IN")}</strong> across{" "}
          {initialClaims.length} synthetic claims.
        </p>
      </section>
    </div>
  );
}