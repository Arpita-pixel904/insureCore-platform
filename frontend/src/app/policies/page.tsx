import { initialPolicies } from "@/data/mockData";

export default function PoliciesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Policies</h1>
      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-slate-600">
            <tr>
              <th className="p-3">Policy #</th>
              <th className="p-3">Holder</th>
              <th className="p-3">Product</th>
              <th className="p-3">Sum Insured</th>
              <th className="p-3">Annual Premium</th>
              <th className="p-3">Term</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {initialPolicies.map((p) => (
              <tr key={p.id} className="border-b last:border-none">
                <td className="p-3 font-mono text-xs">{p.policyNumber}</td>
                <td className="p-3 font-medium">{p.holderName}</td>
                <td className="p-3">{p.product}</td>
                <td className="p-3">₹{p.sumInsured.toLocaleString("en-IN")}</td>
                <td className="p-3">₹{p.annualPremium.toLocaleString("en-IN")}</td>
                <td className="p-3 text-xs text-slate-600">
                  {p.startDate} to {p.endDate}
                </td>
                <td className="p-3">{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}