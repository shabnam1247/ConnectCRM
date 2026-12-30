
function Reports() {
  const reports = [
    { title: "Customer Report", description: "View customer details and records." },
    { title: "Sales Report", description: "Track sales performance and revenue." },
    { title: "Lead Report", description: "Analyze lead conversion and status." },
    { title: "Employee Report", description: "Review employee information." },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Reports & Analytics
        </h1>
        <p className="mt-2 text-slate-500">
          Monitor your CRM performance and business activities.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {reports.map((report, index) => (
          <div
            key={index}
            className="rounded-xl bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-800">
              {report.title}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {report.description}
            </p>
            <button
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
              onClick={() => alert("Report generation will be added soon.")}
            >
              View Report
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reports;
