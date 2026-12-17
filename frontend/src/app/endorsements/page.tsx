import { initialEndorsements } from "@/data/mockData";

export default function EndorsementsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Policy Endorsements</h1>
      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-slate-50 text-slate-600">
            <tr>
              <th className="p-3">Policy #</th>
              <th className="p-3">Change Type</th>
              <th className="p-3">Description</th>
              <th className="p-3">Premium Delta</th>
              <th className="p-3">Requested</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {initialEndorsements.map((e) => (
              <tr key={e.id} className="border-b last:border-none">
                <td className="p-3 font-mono text-xs">{e.policyNumber}</td>
                <td className="p-3 font-medium">{e.changeType}</td>
                <td className="p-3">{e.description}</td>
                <td className="p-3">₹{e.premiumDelta.toLocaleString("en-IN")}</td>
                <td className="p-3 text-xs">{e.requestedAt}</td>
                <td className="p-3">{e.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}