import { useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  BarChart3,
  BedDouble,
  Building2,
  Calendar,
  ClipboardList,
  Clock,
  Download,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  IndianRupee,
  Layers,
  Pill,
  Stethoscope,
  Users,
  X
} from "lucide-react";
import { DEPARTMENT_SUMMARY, MONTHLY_TREND } from "../data/mockData";
const REPORT_CATEGORIES = [
  { label: "Patient Reports", icon: Users, color: "text-blue-600" },
  { label: "Admission Reports", icon: BedDouble, color: "text-sky-600" },
  { label: "Clinical Reports", icon: Stethoscope, color: "text-teal-600" },
  { label: "Investigation Reports", icon: FlaskConical, color: "text-emerald-600" },
  { label: "Procedure Reports", icon: ClipboardList, color: "text-indigo-600" },
  { label: "Billing Reports", icon: IndianRupee, color: "text-teal-700" },
  { label: "Pharmacy Reports", icon: Pill, color: "text-emerald-600" },
  { label: "Department Reports", icon: BarChart3, color: "text-green-700" },
  { label: "Treatment Reports", icon: Calendar, color: "text-blue-600" },
  { label: "Custom Reports", icon: FileText, color: "text-indigo-600" }
];
const ReportsView = ({ reports, onGenerateReport }) => {
  const [reportType, setReportType] = useState("Patient Summary");
  const [department, setDepartment] = useState("All Departments");
  const [dateRange, setDateRange] = useState("22 Dec 2026 \u2013 28 Dec 2026");
  const [previewReport, setPreviewReport] = useState(null);
  const [hoveredMonth, setHoveredMonth] = useState(null);
  const handleGenerate = (e) => {
    e.preventDefault();
    const created = onGenerateReport({ reportType, department, dateRange });
    setPreviewReport(created);
  };
  const handleDownloadCSV = (rep) => {
    const csvLines = [
      ["Report Title", rep.title],
      ["Report Type", rep.reportType],
      ["Department", rep.department],
      ["Date Range", rep.dateRange],
      ["Generated At", rep.generatedAt],
      [],
      ["Metric", "Value"],
      ...rep.summaryRows.map((r) => [r.label, r.value])
    ];
    const csvContent = csvLines.map((row) => row.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${rep.title.toLowerCase().replace(/\s+/g, "-")}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };
  const svgW = 500;
  const svgH = 165;
  const padL = 36;
  const padR = 20;
  const padT = 16;
  const padB = 28;
  const getX = (idx) => padL + idx / (MONTHLY_TREND.length - 1) * (svgW - padL - padR);
  const getY = (val) => svgH - padB - val / 80 * (svgH - padT - padB);
  const admissionsPath = MONTHLY_TREND.map((m, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(m.admissions)}`).join(" ");
  const dischargesPath = MONTHLY_TREND.map((m, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(m.discharges)}`).join(" ");
  const dischargesArea = `${dischargesPath} L ${getX(MONTHLY_TREND.length - 1)} ${svgH - padB} L ${getX(0)} ${svgH - padB} Z`;
  return <div className="space-y-5">
      {
    /* Header */
  }
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Reports</h1>
          <span className="text-xs font-semibold text-blue-700">Reports &gt; Reports Dashboard</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700">
            <Calendar className="w-4 h-4 text-slate-500" />
            <select
    value={dateRange}
    onChange={(e) => setDateRange(e.target.value)}
    className="bg-transparent outline-none cursor-pointer"
  >
              <option>22 Dec 2026 – 28 Dec 2026</option>
              <option>01 Dec 2026 – 31 Dec 2026</option>
              <option>Last 6 Months (Jul – Dec 2026)</option>
            </select>
          </div>

          <button
    type="button"
    onClick={() => handleDownloadCSV(reports[0])}
    className="flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition-colors cursor-pointer"
  >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {
    /* 5 KPI Cards */
  }
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
    { label: "Total Patients", value: 248, delta: "+12%", icon: Users, bg: "bg-blue-50 text-blue-600" },
    { label: "Admissions", value: 48, delta: "+8%", icon: BedDouble, bg: "bg-sky-50 text-blue-600" },
    { label: "Discharges", value: 40, delta: "+10%", icon: ArrowUpFromLine, bg: "bg-amber-50 text-amber-600" },
    { label: "Investigations", value: 186, delta: "+14%", icon: FlaskConical, bg: "bg-emerald-50 text-emerald-600" },
    { label: "Procedures", value: 32, delta: "+6%", icon: ClipboardList, bg: "bg-purple-50 text-purple-600" }
  ].map((kpi) => {
    const Icon = kpi.icon;
    return <div key={kpi.label} className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3.5">
              <div className={`w-11 h-11 rounded-2xl ${kpi.bg} flex items-center justify-center shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500">{kpi.label}</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900">{kpi.value}</span>
                  <span className="text-xs font-bold text-emerald-600">▲ {kpi.delta}</span>
                </div>
              </div>
            </div>;
  })}
      </div>

      {
    /* Middle Row: Generate Report + Department Summary + Recent Reports */
  }
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {
    /* Generate Report */
  }
        <form onSubmit={handleGenerate} className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-3.5">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-teal-700" />
            <h2 className="text-base font-bold text-slate-900">Generate Report</h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Report Type</label>
            <select
    value={reportType}
    onChange={(e) => setReportType(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-teal-600"
  >
              <option>Patient Summary</option>
              <option>Critical Care Occupancy</option>
              <option>Department-wise Summary</option>
              <option>Procedure Report</option>
              <option>Investigation Report</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Department</label>
            <select
    value={department}
    onChange={(e) => setDepartment(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-teal-600"
  >
              <option>All Departments</option>
              <option>Critical Care (ICU/HDU)</option>
              <option>General Medicine</option>
              <option>General Surgery</option>
              <option>Cardiology</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Date Range</label>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-slate-50">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>{dateRange}</span>
            </div>
          </div>

          <button
    type="submit"
    className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
  >
            <FileText className="w-4 h-4" /> Generate Report
          </button>
        </form>

        {
    /* Department-wise Summary */
  }
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center gap-2 mb-3.5">
            <Building2 className="w-5 h-5 text-teal-700" />
            <h2 className="text-base font-bold text-slate-900">Department-wise Summary</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 text-xs font-bold text-slate-500 bg-slate-50/70">
                  <th className="py-2.5 px-2">Department</th>
                  <th className="py-2.5 px-2 text-center">Patients</th>
                  <th className="py-2.5 px-2 text-center">Admissions</th>
                  <th className="py-2.5 px-2 text-center">Discharges</th>
                  <th className="py-2.5 px-2 text-center">Procedures</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DEPARTMENT_SUMMARY.map((row) => <tr
    key={row.department}
    onClick={() => {
      setDepartment(row.department);
      const created = onGenerateReport({
        reportType: "Department-wise Summary",
        department: row.department,
        dateRange
      });
      setPreviewReport(created);
    }}
    className="hover:bg-slate-50 cursor-pointer transition-colors"
  >
                    <td className="py-3 px-2 font-bold text-slate-800">{row.department}</td>
                    <td className="py-3 px-2 text-center text-slate-700">{row.patients}</td>
                    <td className="py-3 px-2 text-center text-slate-700">{row.admissions}</td>
                    <td className="py-3 px-2 text-center text-slate-700">{row.discharges}</td>
                    <td className="py-3 px-2 text-center text-slate-700">{row.procedures}</td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>

        {
    /* Recent Reports */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-teal-700" />
              <h2 className="text-base font-bold text-slate-900">Recent Reports</h2>
            </div>
            <button
    type="button"
    onClick={() => setPreviewReport(reports[0])}
    className="text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-lg cursor-pointer"
  >
              View All
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {reports.slice(0, 4).map((rep) => <div key={rep.id} className="py-2.5 flex items-center justify-between gap-2">
                <button
    type="button"
    onClick={() => setPreviewReport(rep)}
    className="flex items-center gap-3 text-left hover:opacity-80 cursor-pointer"
  >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">{rep.title}</div>
                    <div className="text-[11px] text-slate-500">{rep.generatedAt}</div>
                  </div>
                </button>
                <button
    type="button"
    onClick={() => handleDownloadCSV(rep)}
    title="Download CSV"
    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-teal-100 text-slate-600 hover:text-teal-800 flex items-center justify-center shrink-0 cursor-pointer"
  >
                  <ArrowDownToLine className="w-4 h-4" />
                </button>
              </div>)}
          </div>
        </div>
      </div>

      {
    /* Bottom Row: Report Categories + Monthly Trend */
  }
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {
    /* Report Categories */
  }
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="w-5 h-5 text-teal-700" />
            <h2 className="text-base font-bold text-slate-900">Report Categories</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {REPORT_CATEGORIES.map((cat) => {
    const Icon = cat.icon;
    return <button
      key={cat.label}
      type="button"
      onClick={() => {
        const created = onGenerateReport({
          reportType: cat.label,
          department,
          dateRange
        });
        setPreviewReport(created);
      }}
      className="bg-slate-50/90 hover:bg-teal-50 border border-slate-200/80 hover:border-teal-300 rounded-xl p-3 flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer"
    >
                  <Icon className={`w-5 h-5 ${cat.color}`} />
                  <span className="text-xs font-bold text-slate-800 leading-tight">{cat.label}</span>
                </button>;
  })}
          </div>
        </div>

        {
    /* Monthly Trend */
  }
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-teal-700" />
              <h2 className="text-base font-bold text-slate-900">Monthly Trend (Last 6 Months)</h2>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-blue-600">
                <span className="w-2.5 h-2.5 rounded-full border-2 border-blue-600 bg-white" /> Admissions
              </span>
              <span className="flex items-center gap-1.5 text-emerald-600">
                <span className="w-2.5 h-2.5 rounded-full border-2 border-emerald-600 bg-white" /> Discharges
              </span>
            </div>
          </div>

          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-44">
            <defs>
              <linearGradient id="dischargeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {[0, 20, 40, 60, 80].map((tick) => {
    const y = getY(tick);
    return <g key={tick}>
                  <line x1={padL} x2={svgW - padR} y1={y} y2={y} stroke="#e2e8f0" strokeWidth="1" />
                  <text x={padL - 8} y={y + 3} textAnchor="end" className="fill-slate-500 text-[10px] font-medium">
                    {tick}
                  </text>
                </g>;
  })}

            <path d={dischargesArea} fill="url(#dischargeGrad)" />
            <path d={admissionsPath} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
            <path d={dischargesPath} fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />

            {MONTHLY_TREND.map((m, i) => {
    const x = getX(i);
    const isHovered = hoveredMonth === i;
    const tipX = Math.min(Math.max(x, 68), svgW - 68);
    return <g
      key={m.month}
      onMouseEnter={() => setHoveredMonth(i)}
      onMouseLeave={() => setHoveredMonth(null)}
      className="cursor-pointer"
    >
                  {
      /* Full-height invisible hover target */
    }
                  <rect
      x={x - 36}
      y={padT}
      width={72}
      height={svgH - padT - padB + 16}
      fill="transparent"
    />

                  {isHovered && <line
      x1={x}
      x2={x}
      y1={padT}
      y2={svgH - padB}
      stroke="#94a3b8"
      strokeWidth="1.5"
      strokeDasharray="3 3"
    />}

                  <circle
      cx={x}
      cy={getY(m.admissions)}
      r={isHovered ? 6 : 4}
      fill={isHovered ? "#2563eb" : "#ffffff"}
      stroke="#2563eb"
      strokeWidth="2.5"
    />
                  <circle
      cx={x}
      cy={getY(m.discharges)}
      r={isHovered ? 6 : 4}
      fill={isHovered ? "#16a34a" : "#ffffff"}
      stroke="#16a34a"
      strokeWidth="2.5"
    />
                  <text
      x={x}
      y={svgH - 8}
      textAnchor="middle"
      className={`text-[11px] font-semibold ${isHovered ? "fill-slate-900 font-bold" : "fill-slate-600"}`}
    >
                    {m.month}
                  </text>

                  {isHovered && <g>
                      <rect x={tipX - 58} y={6} width={116} height={42} rx={8} fill="#0f172a" opacity={0.95} />
                      <text x={tipX} y={20} textAnchor="middle" className="fill-slate-300 text-[9px] font-bold">
                        {m.month} 2026 (Net +{m.admissions - m.discharges})
                      </text>
                      <text x={tipX} y={35} textAnchor="middle" className="fill-white text-[10px] font-bold">
                        Adm: {m.admissions}  ·  Dis: {m.discharges}
                      </text>
                    </g>}
                </g>;
  })}
          </svg>
        </div>
      </div>

      {
    /* Report Preview Modal */
  }
      {previewReport && <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-emerald-700 text-white">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                <h3 className="font-bold text-base">{previewReport.title}</h3>
              </div>
              <button type="button" onClick={() => setPreviewReport(null)} className="hover:bg-white/20 p-1 rounded-lg cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-sm">
              <div className="text-xs text-slate-500">
                <div><strong>Department:</strong> {previewReport.department}</div>
                <div><strong>Date Range:</strong> {previewReport.dateRange}</div>
                <div><strong>Generated:</strong> {previewReport.generatedAt}</div>
              </div>

              <div className="bg-slate-50 rounded-xl border border-slate-200 divide-y divide-slate-200/70">
                {previewReport.summaryRows.map((r) => <div key={r.label} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-600">{r.label}</span>
                    <span className="font-extrabold text-slate-900">{r.value}</span>
                  </div>)}
              </div>

              <div className="flex justify-end gap-2">
                <button
    type="button"
    onClick={() => setPreviewReport(null)}
    className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
  >
                  Close
                </button>
                <button
    type="button"
    onClick={() => handleDownloadCSV(previewReport)}
    className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
  >
                  <Download className="w-3.5 h-3.5" /> Download CSV
                </button>
              </div>
            </div>
          </div>
        </div>}
    </div>;
};
export {
  ReportsView
};
