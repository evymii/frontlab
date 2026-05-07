const ROWS = [
  { month: 'Jan 2025', visits: 1200, contacts: 8 },
  { month: 'Feb 2025', visits: 1840, contacts: 14 },
  { month: 'Mar 2025', visits: 2100, contacts: 22 },
  { month: 'Apr 2025', visits: 2950, contacts: 31 },
]

function Reports() {
  return (
    <div>
      <h2 className="font-bebas text-2xl sm:text-3xl text-dark mb-1">
        REPORTS
      </h2>
      <p className="text-sm font-inter text-dark/60 mb-6">
        Nested route — `/dashboard/reports`.
      </p>

      <table className="w-full text-left font-inter text-sm">
        <thead>
          <tr className="border-b-2 border-dark/20">
            <th className="py-2 font-bebas text-xs tracking-widest text-dark/60">
              MONTH
            </th>
            <th className="py-2 font-bebas text-xs tracking-widest text-dark/60">
              VISITS
            </th>
            <th className="py-2 font-bebas text-xs tracking-widest text-dark/60">
              CONTACTS
            </th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.month} className="border-b border-dark/10">
              <td className="py-3">{r.month}</td>
              <td className="py-3 text-blue">{r.visits.toLocaleString()}</td>
              <td className="py-3">{r.contacts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Reports
