import { initialSettlements } from "@/data/mockData";

export default function SettlementsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settlements</h1>
      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-slate-600">
            <tr>
              <th className="p-3">Claim #</th>
              <th className="p-3">Beneficiary</th>
              <th className="p-3">Approved Amount</th>
              <th className="p-3">Mode</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {initialSettlements.map((s) => (
              <tr key={s.id} className="border-b last:border-none">
                <td className="p-3 font-mono text-xs">{s.claimNumber}</td>
                <td className="p-3 font-medium">{s.beneficiary}</td>
                <td className="p-3">₹{s.approvedAmount.toLocaleString("en-IN")}</td>
                <td className="p-3">{s.payoutMode}</td>
                <td className="p-3 text-xs">{s.settlementDate}</td>
                <td className="p-3">{s.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}