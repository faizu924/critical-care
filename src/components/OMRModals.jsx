import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardList,
  FileText,
  FlaskConical,
  FlipHorizontal,
  HeartPulse,
  Pill,
  Plus,
  Printer,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Search,
  ShieldAlert,
  Stethoscope,
  Trash2,
  User,
  X,
  ZoomIn,
  ZoomOut
} from "lucide-react";
const LaboratoryModal = ({ isOpen, patient, onClose }) => {
  const [period, setPeriod] = useState("Present");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [compareMode, setCompareMode] = useState(false);
  const parameters = useMemo(() => {
    const isPrev = period === "Previous";
    const base = [
      {
        name: "hs-CRP",
        value: isPrev ? "168.0" : patient.status === "Critical" ? "142.0" : "24.6",
        unit: "mg/L",
        ref: "Ref: < 5.0",
        status: "High",
        abnormal: true
      },
      {
        name: "Hemoglobin (Hb)",
        value: isPrev ? "10.1" : "10.4",
        unit: "g/dL",
        ref: "Ref: 12.0 - 15.5",
        status: "High",
        abnormal: true
      },
      {
        name: "PaO\u2082 (ABG)",
        value: isPrev ? "58" : patient.status === "Critical" ? "64" : "92",
        unit: "mmHg",
        ref: "Ref: 80 - 100",
        status: patient.status === "Critical" ? "High" : "Normal",
        abnormal: patient.status === "Critical"
      },
      {
        name: "ALP (Alkaline Phos.)",
        value: isPrev ? "98" : "94",
        unit: "U/L",
        ref: "Ref: 44 - 147",
        status: "Normal",
        abnormal: false
      },
      {
        name: "GGT",
        value: isPrev ? "46" : "42",
        unit: "U/L",
        ref: "Ref: 9 - 48",
        status: "Normal",
        abnormal: false
      },
      {
        name: "Serum Lactate",
        value: isPrev ? "3.4" : patient.status === "Critical" ? "2.8" : "1.2",
        unit: "mmol/L",
        ref: "Ref: 0.5 - 2.0",
        status: patient.status === "Critical" ? "High" : "Normal",
        abnormal: patient.status === "Critical"
      },
      {
        name: "WBC Count",
        value: isPrev ? "11.4" : "7.1",
        unit: "10^3/\xB5L",
        ref: "Ref: 4.5 - 11.0",
        status: "Normal",
        abnormal: false
      },
      {
        name: "Platelet Count",
        value: isPrev ? "198" : "215",
        unit: "10^3/\xB5L",
        ref: "Ref: 150 - 400",
        status: "Normal",
        abnormal: false
      },
      {
        name: "INR",
        value: isPrev ? "1.12" : "1.08",
        unit: "ratio",
        ref: "Ref: 0.8 - 1.2",
        status: "Normal",
        abnormal: false
      }
    ];
    return base;
  }, [period, patient.status]);
  const filtered = parameters.filter((p) => {
    if (search.trim() && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter === "Abnormal" && !p.abnormal) return false;
    if (statusFilter === "Normal" && p.abnormal) return false;
    return true;
  });
  if (!isOpen) return null;
  const abnormalCount = parameters.filter((p) => p.abnormal).length;
  const normalCount = parameters.length - abnormalCount;
  return <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        {
    /* Top Bar */
  }
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
            <h2 className="text-base font-bold text-slate-900">Laboratory Test</h2>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-teal-600 text-white text-xs font-bold flex items-center justify-center">
              {patient.initial}
            </span>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {
    /* Patient & Report Header Card */
  }
          <div className="bg-slate-50/90 border border-slate-200/80 rounded-2xl p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">{patient.name}</div>
                  <div className="text-slate-500">UHID: {patient.uhid} | {patient.ageDisplay}</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                  <FlaskConical className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">ABG, CRP &amp; Complete Blood Count</div>
                  <div className="text-slate-500">Blood (EDTA / Heparin)</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-slate-400">Report Date</div>
                  <div className="font-bold text-slate-900">26 Dec 2026, 08:50 AM</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <div className="inline-flex rounded-full bg-white border border-slate-200 p-0.5">
                <button
    type="button"
    onClick={() => setPeriod("Previous")}
    className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${period === "Previous" ? "bg-sky-500 text-white" : "text-slate-600"}`}
  >
                  Previous
                </button>
                <button
    type="button"
    onClick={() => setPeriod("Present")}
    className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${period === "Present" ? "bg-sky-500 text-white" : "text-slate-600"}`}
  >
                  Present
                </button>
              </div>
              <button
    type="button"
    onClick={() => setCompareMode((c) => !c)}
    className={`px-3 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 cursor-pointer ${compareMode ? "bg-teal-50 border-teal-400 text-teal-800" : "bg-white border-slate-200 text-slate-700"}`}
  >
                <Activity className="w-3.5 h-3.5" /> Compare
              </button>
            </div>
          </div>

          {
    /* Filter Bar */
  }
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <FlaskConical className="w-4 h-4 text-sky-600" />
              <span>Test Parameters</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1.5 rounded-xl bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> {period} Report
              </span>
              <div className="flex items-center gap-1.5 bg-slate-100 rounded-xl px-3 py-1.5">
                <Search className="w-3.5 h-3.5 text-slate-400" />
                <input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search parameters..."
    className="bg-transparent text-xs outline-none w-36"
  />
              </div>
              {["All", "Abnormal", "Normal"].map((tab) => {
    const count = tab === "All" ? parameters.length : tab === "Abnormal" ? abnormalCount : normalCount;
    return <button
      key={tab}
      type="button"
      onClick={() => setStatusFilter(tab)}
      className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${statusFilter === tab ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
    >
                    {tab} ({count})
                  </button>;
  })}
            </div>
          </div>

          {
    /* Parameter Cards Grid */
  }
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {filtered.map((param) => <div
    key={param.name}
    className={`rounded-2xl p-3.5 border ${param.abnormal ? "bg-rose-50/70 border-rose-200" : "bg-white border-slate-200/80"}`}
  >
                <div className="flex items-start justify-between gap-1">
                  <span className="text-xs font-bold text-slate-800 leading-tight">{param.name}</span>
                  <span
    className={`text-[10px] font-bold shrink-0 ${param.abnormal ? "text-rose-600" : "text-emerald-600"}`}
  >
                    {param.abnormal ? "\u24D8 High" : "\u2713 Normal"}
                  </span>
                </div>
                <div className={`text-xl font-extrabold mt-2 ${param.abnormal ? "text-rose-600" : "text-slate-900"}`}>
                  {param.value}
                </div>
                <div className="text-[11px] font-medium text-slate-500">{param.unit}</div>
                <div className="text-[10px] text-slate-400 mt-1">{param.ref}</div>
                {compareMode && <div className="mt-1.5 pt-1 border-t border-slate-200/60 text-[10px] font-semibold text-teal-700">
                    Prev: {period === "Present" ? "Higher" : "Improved"}
                  </div>}
              </div>)}
          </div>
        </div>

        {
    /* Footer */
  }
        <div className="px-6 py-3.5 border-t border-slate-100 flex items-center justify-between bg-slate-50/60">
          <span className="text-xs text-slate-500">Laboratory test parameters</span>
          <button
    type="button"
    onClick={onClose}
    className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold cursor-pointer"
  >
            Done
          </button>
        </div>
      </div>
    </div>;
};
const PrescriptionModal = ({ isOpen, patient, onClose }) => {
  const [period, setPeriod] = useState("Present");
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
        {
    /* Header */
  }
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center">
              <Pill className="w-4 h-4" />
            </div>
            <div>
              <div className="text-base font-bold text-slate-900">BloomLife Hospital</div>
              <div className="text-xs font-semibold text-sky-600">Prescription</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-full bg-slate-100 p-0.5">
              <button
    type="button"
    onClick={() => setPeriod("Previous")}
    className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${period === "Previous" ? "bg-sky-500 text-white" : "text-slate-600"}`}
  >
                Previous
              </button>
              <button
    type="button"
    onClick={() => setPeriod("Present")}
    className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${period === "Present" ? "bg-sky-500 text-white" : "text-slate-600"}`}
  >
                Present
              </button>
            </div>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {
    /* Meta Info */
  }
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <div className="text-slate-400">Patient</div>
              <div className="font-bold text-slate-900">{patient.name}</div>
              <div className="text-[11px] text-slate-500">UHID: {patient.uhid}</div>
            </div>
            <div>
              <div className="text-slate-400">Prescription Date</div>
              <div className="font-bold text-slate-900">26.12.2026</div>
            </div>
            <div>
              <div className="text-slate-400">Prescribed By</div>
              <div className="font-bold text-slate-900">{patient.attendingDoctor}</div>
            </div>
            <div>
              <div className="text-slate-400">Prescription ID</div>
              <div className="font-bold text-slate-900">RX-0520</div>
            </div>
          </div>

          {
    /* Medications Table */
  }
          <div className="overflow-x-auto border border-slate-200/80 rounded-2xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-sky-500 text-white font-bold">
                  <th className="py-2.5 px-3">S.No</th>
                  <th className="py-2.5 px-3">Medicine / Supplement</th>
                  <th className="py-2.5 px-3">Dosage</th>
                  <th className="py-2.5 px-3">Frequency</th>
                  <th className="py-2.5 px-3">Duration</th>
                  <th className="py-2.5 px-3">Instructions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patient.medications.map((med, i) => <tr key={med.id} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-semibold text-slate-500">{i + 1}</td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900">{med.name}</div>
                      <div className="text-[11px] text-slate-400">Critical care protocol ({patient.diagnosis})</div>
                    </td>
                    <td className="py-3 px-3 font-semibold text-slate-700">{med.dosage}</td>
                    <td className="py-3 px-3 font-semibold text-slate-700">{med.frequency}</td>
                    <td className="py-3 px-3 text-slate-600">{period === "Present" ? "Active" : "7 Days"}</td>
                    <td className="py-3 px-3 text-slate-600">Administer via {med.route}</td>
                  </tr>)}
              </tbody>
            </table>
          </div>

          {
    /* Advice / Notes */
  }
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 flex flex-col sm:flex-row gap-4 text-xs">
            <div className="font-bold text-slate-800 shrink-0 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-sky-600" /> Advice / Notes
            </div>
            <ul className="space-y-1 text-slate-600 list-disc list-inside">
              <li>Follow the dosage, infusion rate, and timing written above.</li>
              <li>Monitor vitals and renal/hepatic parameters continuously.</li>
              <li>Allergies noted: {patient.allergies}.</li>
            </ul>
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-slate-100 flex justify-end gap-2.5 bg-slate-50/60">
          <button
    type="button"
    onClick={onClose}
    className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 cursor-pointer"
  >
            Close
          </button>
          <button
    type="button"
    onClick={() => window.print()}
    className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
  >
            <Printer className="w-3.5 h-3.5" /> Print Prescription
          </button>
        </div>
      </div>
    </div>;
};
const VisitSummaryModal = ({ isOpen, patient, onClose }) => {
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Visit Summary</h2>
              <p className="text-xs text-slate-500">Patient consultation overview</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {
    /* Meta */
  }
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <div className="text-slate-400">Visit Date</div>
              <div className="font-bold text-slate-900">{patient.admittedOn.split(",")[0]}</div>
            </div>
            <div>
              <div className="text-slate-400">Visit Type</div>
              <div className="font-bold text-slate-900">{patient.unit} Critical Care</div>
            </div>
            <div>
              <div className="text-slate-400">Attending Doctor</div>
              <div className="font-bold text-slate-900">{patient.attendingDoctor}</div>
            </div>
            <div>
              <div className="text-slate-400">Department</div>
              <div className="font-bold text-slate-900">{patient.department}</div>
            </div>
          </div>

          {
    /* Notes Timeline */
  }
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 space-y-3">
            <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-sky-600" /> Visit Summary
            </div>
            <div className="divide-y divide-slate-200/70">
              {patient.clinicalNotes.length === 0 ? <div className="py-3 text-xs text-slate-500">{patient.ermSummary.historyOfPresentIllness}</div> : patient.clinicalNotes.map((cn) => <div key={cn.id} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                    <div className="flex items-start gap-2.5">
                      <Stethoscope className="w-4 h-4 text-sky-600 mt-0.5 shrink-0" />
                      <div>
                        <div className="font-bold text-slate-900">{cn.author}</div>
                        <div className="text-slate-600 mt-0.5">{cn.note}</div>
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-400 shrink-0">{cn.dateTime}</span>
                  </div>)}
            </div>
          </div>

          {
    /* Clinical Context */
  }
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/70 text-xs space-y-1.5">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <HeartPulse className="w-4 h-4 text-sky-600" /> Clinical Context
            </div>
            <div className="text-slate-600 leading-relaxed">
              <strong>Primary Diagnosis:</strong> {patient.diagnosis} · <strong>Vitals:</strong> BP {patient.vitals.sbp}/{patient.vitals.dbp} mmHg, HR {patient.vitals.hr} bpm, SpO₂ {patient.vitals.spo2}%.{" "}
              {patient.ermSummary.physicalExam}
            </div>
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-slate-100 flex justify-end gap-2.5 bg-slate-50/60">
          <button
    type="button"
    onClick={() => window.print()}
    className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer"
  >
            <Printer className="w-3.5 h-3.5" /> Print Summary
          </button>
          <button
    type="button"
    onClick={onClose}
    className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold cursor-pointer"
  >
            Close
          </button>
        </div>
      </div>
    </div>;
};
const HigherAlertsModal = ({
  isOpen,
  patient,
  alerts,
  onClose,
  onAddAlertClick,
  onAcknowledgeAlert,
  onDismissAlert,
  onEscalateAlert
}) => {
  const [filter, setFilter] = useState("All");
  if (!isOpen) return null;
  const patientAlerts = alerts.filter((a) => a.patientId === patient.id);
  const filtered = patientAlerts.filter((a) => {
    if (filter === "Critical") return a.severity === "high";
    if (filter === "Warning") return a.severity === "medium";
    if (filter === "Info") return a.severity === "info";
    return true;
  });
  const criticalCount = patientAlerts.filter((a) => a.severity === "high").length;
  const warningCount = patientAlerts.filter((a) => a.severity === "medium").length;
  const infoCount = patientAlerts.filter((a) => a.severity === "info").length;
  const ackCount = patientAlerts.filter((a) => a.acknowledged).length;
  return <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Higher Alerts</h2>
              <p className="text-xs text-slate-500">Red-flag warnings, precautions &amp; active clinical escalations</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
    type="button"
    onClick={onAddAlertClick}
    className="px-3.5 py-1.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
  >
              <Plus className="w-3.5 h-3.5" /> Add Alert
            </button>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {
    /* Meta */
  }
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pb-3 border-b border-slate-100">
            <div>
              <div className="text-slate-400">Patient</div>
              <div className="font-bold text-slate-900">{patient.name}</div>
            </div>
            <div>
              <div className="text-slate-400">Primary Diagnosis</div>
              <div className="font-bold text-slate-900 truncate">{patient.diagnosis}</div>
            </div>
            <div>
              <div className="text-slate-400">Critical Flags</div>
              <div className="font-bold text-rose-600">{criticalCount} Critical</div>
            </div>
            <div>
              <div className="text-slate-400">Reviewed</div>
              <div className="font-bold text-emerald-700">{ackCount} / {patientAlerts.length} Acknowledged</div>
            </div>
          </div>

          {
    /* Filter Pills */
  }
          <div className="flex flex-wrap gap-2">
            {["All", "Critical", "Warning", "Info"].map((tab) => {
    const count = tab === "All" ? patientAlerts.length : tab === "Critical" ? criticalCount : tab === "Warning" ? warningCount : infoCount;
    return <button
      key={tab}
      type="button"
      onClick={() => setFilter(tab)}
      className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${filter === tab ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-600"}`}
    >
                  {tab} ({count})
                </button>;
  })}
          </div>

          {
    /* Alerts List */
  }
          <div className="space-y-3">
            {filtered.length === 0 ? <div className="py-8 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl">
                No alerts in this category. Click <strong>+ Add Alert</strong> to log a new clinical escalation.
              </div> : filtered.map((al) => <div
    key={al.id}
    className={`rounded-2xl p-4 border ${al.severity === "high" ? "bg-rose-50/70 border-rose-200" : al.severity === "medium" ? "bg-amber-50/70 border-amber-200" : "bg-emerald-50/70 border-emerald-200"} ${al.acknowledged ? "opacity-65" : ""}`}
  >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle
    className={`w-4 h-4 mt-0.5 shrink-0 ${al.severity === "high" ? "text-rose-600" : "text-amber-600"}`}
  />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">{al.message}</span>
                          <span
    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${al.severity === "high" ? "bg-rose-600 text-white" : al.severity === "medium" ? "bg-amber-500 text-white" : "bg-teal-600 text-white"}`}
  >
                            {al.severity === "high" ? "CRITICAL RED FLAG" : al.severity === "medium" ? "WARNING MONITOR" : "CLINICAL PRECAUTION"}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {al.bed} · Logged {al.timeAgo}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-end gap-2 mt-3">
                    {!al.acknowledged && <button
    type="button"
    onClick={() => onAcknowledgeAlert(al.id)}
    className="px-3 py-1 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
  >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Acknowledge
                      </button>}
                    {al.severity !== "high" && <button
    type="button"
    onClick={() => onEscalateAlert(al.id)}
    className="px-3 py-1 rounded-xl bg-white border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-50 cursor-pointer"
  >
                        Escalate to Critical
                      </button>}
                    <button
    type="button"
    onClick={() => onDismissAlert(al.id)}
    className="px-3 py-1 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 flex items-center gap-1 cursor-pointer"
  >
                      <Trash2 className="w-3.5 h-3.5" /> Resolve &amp; Dismiss
                    </button>
                  </div>
                </div>)}
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-slate-100 flex justify-end gap-2.5 bg-slate-50/60">
          <button
    type="button"
    onClick={() => window.print()}
    className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer"
  >
            <Printer className="w-3.5 h-3.5" /> Print Alerts
          </button>
          <button
    type="button"
    onClick={onClose}
    className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold cursor-pointer"
  >
            Close
          </button>
        </div>
      </div>
    </div>;
};
const ConsultationFormModal = ({
  isOpen,
  patient,
  onClose,
  onSaveRecord
}) => {
  const [bp, setBp] = useState(`${patient.vitals.sbp}/${patient.vitals.dbp}`);
  const [weight, setWeight] = useState("68.0");
  const [hr, setHr] = useState(String(patient.vitals.hr));
  const [spo2, setSpo2] = useState(String(patient.vitals.spo2));
  const [assessment, setAssessment] = useState(patient.diagnosis);
  const [advice, setAdvice] = useState("");
  const [nextVisit, setNextVisit] = useState("27 Dec 2026 \xB7 Follow-up");
  const [medRows, setMedRows] = useState(
    patient.medications.slice(0, 2).map((m) => ({
      drug: m.name,
      dose: m.dosage,
      frequency: m.frequency,
      duration: "Continue"
    }))
  );
  const [selectedLabs, setSelectedLabs] = useState(["ABG Panel"]);
  const [selectedRad, setSelectedRad] = useState(["Portable Chest X-Ray"]);
  const [selectedProtocols, setSelectedProtocols] = useState(["ARDS / Sepsis Bundle"]);
  if (!isOpen) return null;
  const toggleItem = (list, setList, item) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveRecord({
      assessment: assessment.trim() || patient.diagnosis,
      advice: advice.trim(),
      newMeds: medRows.filter((m) => m.drug.trim()),
      labs: selectedLabs,
      radiology: selectedRad
    });
    onClose();
  };
  return <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
      <form
    onSubmit={handleSubmit}
    className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden flex flex-col max-h-[92vh]"
  >
        {
    /* Header */
  }
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900">Today&apos;s consultation form</h2>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-500">
              26 Dec 2026 · {patient.bed} · {patient.lengthOfStay}
            </span>
            <button type="button" onClick={onClose} className="text-slate-500 hover:text-slate-800 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {
    /* Body */
  }
        <div className="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          {
    /* Left Form Fields */
  }
          <div className="lg:col-span-8 space-y-5">
            <div>
              <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">
                Vitals Recorded Today
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <input
    value={bp}
    onChange={(e) => setBp(e.target.value)}
    className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-medium outline-none focus:border-teal-600"
    title="BP"
  />
                <input
    value={weight}
    onChange={(e) => setWeight(e.target.value)}
    className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-medium outline-none focus:border-teal-600"
    title="Weight"
  />
                <input
    value={hr}
    onChange={(e) => setHr(e.target.value)}
    className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-medium outline-none focus:border-teal-600"
    title="Pulse"
  />
                <input
    value={spo2}
    onChange={(e) => setSpo2(e.target.value)}
    className="px-3 py-2 rounded-xl border border-slate-200 text-sm font-medium outline-none focus:border-teal-600"
    title="SpO2"
  />
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">
                Assessment / Diagnosis
              </div>
              <textarea
    rows={2}
    value={assessment}
    onChange={(e) => setAssessment(e.target.value)}
    placeholder="Clinical assessment & ICU progress..."
    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600"
  />
            </div>

            <div>
              <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">
                Medications Prescribed Today
              </div>
              <div className="grid grid-cols-12 gap-2 text-[10px] font-bold text-slate-400 uppercase mb-1 px-1">
                <div className="col-span-4">Drug</div>
                <div className="col-span-3">Dose</div>
                <div className="col-span-3">Frequency</div>
                <div className="col-span-2">Duration</div>
              </div>
              <div className="space-y-2">
                {medRows.map((row, idx) => <div key={idx} className="grid grid-cols-12 gap-2">
                    <input
    value={row.drug}
    onChange={(e) => {
      const copy = [...medRows];
      copy[idx].drug = e.target.value;
      setMedRows(copy);
    }}
    placeholder="Drug name"
    className="col-span-4 px-3 py-1.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-teal-600"
  />
                    <input
    value={row.dose}
    onChange={(e) => {
      const copy = [...medRows];
      copy[idx].dose = e.target.value;
      setMedRows(copy);
    }}
    placeholder="Dose"
    className="col-span-3 px-3 py-1.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-teal-600"
  />
                    <input
    value={row.frequency}
    onChange={(e) => {
      const copy = [...medRows];
      copy[idx].frequency = e.target.value;
      setMedRows(copy);
    }}
    placeholder="Freq"
    className="col-span-3 px-3 py-1.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-teal-600"
  />
                    <input
    value={row.duration}
    onChange={(e) => {
      const copy = [...medRows];
      copy[idx].duration = e.target.value;
      setMedRows(copy);
    }}
    placeholder="Duration"
    className="col-span-2 px-3 py-1.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-teal-600"
  />
                  </div>)}
              </div>
              <button
    type="button"
    onClick={() => setMedRows((prev) => [...prev, { drug: "", dose: "", frequency: "OD", duration: "5 Days" }])}
    className="mt-2.5 px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold cursor-pointer"
  >
                + Add medication
              </button>
            </div>

            <div>
              <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">
                Advice / Notes
              </div>
              <textarea
    rows={2}
    value={advice}
    onChange={(e) => setAdvice(e.target.value)}
    placeholder="Ventilator weaning targets, warning signs, fluid balance..."
    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600"
  />
            </div>

            <div>
              <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">
                Next Visit / Review
              </div>
              <input
    value={nextVisit}
    onChange={(e) => setNextVisit(e.target.value)}
    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600"
  />
            </div>
          </div>

          {
    /* Right Orders Sidebar */
  }
          <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
            <div className="bg-emerald-50/50 border border-slate-200/80 rounded-2xl p-4 space-y-4 text-xs">
              <div>
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">Laboratory</div>
                <div className="space-y-2">
                  {["ABG Panel", "CBC & CRP", "Serum Lactate"].map((item) => <label key={item} className="flex items-center gap-2.5 cursor-pointer font-medium text-slate-700">
                      <input
    type="checkbox"
    checked={selectedLabs.includes(item)}
    onChange={() => toggleItem(selectedLabs, setSelectedLabs, item)}
    className="rounded accent-teal-700"
  />
                      <span>{item}</span>
                    </label>)}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/70">
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">Radiology</div>
                <div className="space-y-2">
                  {["Portable Chest X-Ray", "Bedside Ultrasound", "CT Chest / Brain"].map((item) => <label key={item} className="flex items-center gap-2.5 cursor-pointer font-medium text-slate-700">
                      <input
    type="checkbox"
    checked={selectedRad.includes(item)}
    onChange={() => toggleItem(selectedRad, setSelectedRad, item)}
    className="rounded accent-teal-700"
  />
                      <span>{item}</span>
                    </label>)}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/70">
                <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">ICU Protocols</div>
                <div className="space-y-2">
                  {["ARDS / Sepsis Bundle", "DVT Prophylaxis", "Stress Ulcer Prophylaxis"].map((item) => <label key={item} className="flex items-center gap-2.5 cursor-pointer font-medium text-slate-700">
                      <input
    type="checkbox"
    checked={selectedProtocols.includes(item)}
    onChange={() => toggleItem(selectedProtocols, setSelectedProtocols, item)}
    className="rounded accent-teal-700"
  />
                      <span>{item}</span>
                    </label>)}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
    type="submit"
    className="flex-1 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold cursor-pointer"
  >
                Save to record
              </button>
              <button
    type="button"
    onClick={() => window.print()}
    className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer"
  >
                Print Rx
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>;
};
const SAMPLE_SCANS = [
  {
    id: "scan-cxr",
    modality: "X-Ray",
    label: "Chest X-Ray (AP)",
    title: "Portable Chest X-Ray (AP View)",
    date: "25 Dec 2026, 05:40 PM",
    radiologist: "Dr. Anand V. (Radiology)",
    status: "Finalized",
    impression: "Bilateral patchy alveolar infiltrates; ETT tip 3.5 cm above carina; no pneumothorax."
  },
  {
    id: "scan-usg",
    modality: "Ultrasound",
    label: "Lung POCUS",
    title: "Bedside Lung & IVC Ultrasound (POCUS)",
    date: "26 Dec 2026, 09:10 AM",
    radiologist: "Dr. Smith (Critical Care)",
    status: "Completed",
    impression: "Diffuse bilateral B-lines in anterior/lateral zones; normal pleural sliding bilaterally; IVC collapsibility < 20%."
  },
  {
    id: "scan-ct",
    modality: "CT / Echo",
    label: "Brain CT (Axial)",
    title: "NCCT Brain (Axial Slice)",
    date: "25 Dec 2026, 02:20 PM",
    radiologist: "Dr. Anand V. (Radiology)",
    status: "Finalized",
    impression: "No acute intracranial hemorrhage or mass effect. Ventricles and sulci preserved."
  },
  {
    id: "scan-echo",
    modality: "CT / Echo",
    label: "2D Echo (PLAX)",
    title: "Bedside 2D Echocardiography",
    date: "25 Dec 2026, 11:15 AM",
    radiologist: "Dr. Arvind N. (Cardiology)",
    status: "Finalized",
    impression: "Preserved biventricular systolic function (LVEF 58%), no vegetations or pericardial effusion."
  }
];
const ScanSVG = ({ scanId, isBack }) => {
  if (scanId === "scan-cxr") {
    return <svg viewBox="0 0 260 220" className="w-full h-full">
        <rect width="260" height="220" fill="#090d16" />
        {
      /* Spine & Trachea */
    }
        <rect x="124" y="18" width="12" height="184" rx="4" fill="#334155" opacity="0.6" />
        <rect x="127" y="18" width="6" height="80" rx="2" fill="#94a3b8" opacity="0.45" />
        {
      /* Lungs */
    }
        <path d="M120 42 C82 44, 52 80, 50 148 C50 172, 72 182, 116 178 Z" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
        <path d="M140 42 C178 44, 208 80, 210 148 C210 172, 188 182, 144 178 Z" fill="#1e293b" stroke="#64748b" strokeWidth="1.5" />
        {
      /* Ribs */
    }
        {[58, 78, 98, 118, 138, 158].map((y) => <g key={y} stroke="#94a3b8" strokeWidth="2.2" opacity="0.32" fill="none">
            <path d={`M122 ${y} Q75 ${y - 6} 52 ${y + 14}`} />
            <path d={`M138 ${y} Q185 ${y - 6} 208 ${y + 14}`} />
          </g>)}
        {
      /* Heart silhouette */
    }
        <path d="M116 96 C100 112, 96 150, 122 162 C142 166, 154 148, 146 112 Z" fill="#475569" opacity="0.7" />
        {
      /* Patchy infiltrates */
    }
        <circle cx="82" cy="134" r="14" fill="#cbd5e1" opacity="0.22" />
        <circle cx="176" cy="128" r="12" fill="#cbd5e1" opacity="0.2" />
        <text x="14" y="22" className="fill-sky-400 text-[10px] font-mono">
          {isBack ? "PA VIEW (BACK)" : "AP VIEW (FRONT)"}
        </text>
        <text x="218" y="22" className="fill-emerald-400 text-[10px] font-mono">
          {isBack ? "L   R" : "R   L"}
        </text>
      </svg>;
  }
  if (scanId === "scan-ct") {
    return <svg viewBox="0 0 260 220" className="w-full h-full">
        <rect width="260" height="220" fill="#090d16" />
        <ellipse cx="130" cy="110" rx="74" ry="88" fill="#1e293b" stroke="#e2e8f0" strokeWidth="5" />
        <ellipse cx="130" cy="110" rx="64" ry="78" fill="#334155" opacity="0.75" />
        <line x1="130" y1="32" x2="130" y2="188" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 3" />
        {
      /* Ventricles */
    }
        <path d="M126 88 C114 82, 112 104, 124 114 Z" fill="#0f172a" />
        <path d="M134 88 C146 82, 148 104, 136 114 Z" fill="#0f172a" />
        <text x="14" y="22" className="fill-sky-400 text-[10px] font-mono">
          CT AXIAL {isBack ? "(INVERTED)" : "(STANDARD)"}
        </text>
      </svg>;
  }
  if (scanId === "scan-usg") {
    return <svg viewBox="0 0 260 220" className="w-full h-full">
        <rect width="260" height="220" fill="#090d16" />
        <path d="M130 24 L42 192 Q130 212 218 192 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
        {
      /* Pleural line */
    }
        <path d="M88 94 Q130 100 172 94" stroke="#f8fafc" strokeWidth="3" fill="none" />
        {
      /* B-lines */
    }
        <line x1="112" y1="96" x2="96" y2="196" stroke="#cbd5e1" strokeWidth="2.5" opacity="0.55" />
        <line x1="146" y1="96" x2="162" y2="196" stroke="#cbd5e1" strokeWidth="2.5" opacity="0.55" />
        <text x="14" y="22" className="fill-sky-400 text-[10px] font-mono">
          POCUS LUNG {isBack ? "(POSTERIOR)" : "(ANTERIOR)"}
        </text>
      </svg>;
  }
  return <svg viewBox="0 0 260 220" className="w-full h-full">
      <rect width="260" height="220" fill="#090d16" />
      <path d="M130 26 L44 190 Q130 210 216 190 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
      <ellipse cx="122" cy="120" rx="34" ry="22" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
      <ellipse cx="154" cy="144" rx="20" ry="16" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="14" y="22" className="fill-sky-400 text-[10px] font-mono">
        2D ECHO {isBack ? "(MIRROR)" : "(PLAX)"}
      </text>
    </svg>;
};
const RadiologyModal = ({ isOpen, patient, onClose }) => {
  const [selectedModality, setSelectedModality] = useState("All");
  const [activeScanId, setActiveScanId] = useState(SAMPLE_SCANS[0].id);
  const [rotation, setRotation] = useState(0);
  const [isBack, setIsBack] = useState(false);
  const [zoom, setZoom] = useState(1);
  if (!isOpen) return null;
  const activeScan = SAMPLE_SCANS.find((s) => s.id === activeScanId) || SAMPLE_SCANS[0];
  const filtered = SAMPLE_SCANS.filter((s) => selectedModality === "All" || s.modality === selectedModality);
  const handleReset = () => {
    setRotation(0);
    setIsBack(false);
    setZoom(1);
    setActiveScanId(SAMPLE_SCANS[0].id);
  };
  return <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden flex flex-col max-h-[92vh]">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Radiology &amp; Imaging</h2>
              <p className="text-xs text-slate-500">
                {patient.name} · {patient.bed} · UHID: {patient.uhid}
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-5">
          {
    /* Left: Interactive 360° Scan Viewer */
  }
          <div className="lg:col-span-6 flex flex-col gap-3">
            <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 relative h-64 flex items-center justify-center">
              <div
    className="w-full h-full transition-transform duration-300 ease-out flex items-center justify-center"
    style={{
      transform: `scale(${zoom}) rotate(${rotation}deg) scaleX(${isBack ? -1 : 1})`
    }}
  >
                <ScanSVG scanId={activeScan.id} isBack={isBack} />
              </div>

              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-slate-300 bg-slate-900/75 px-2.5 py-1 rounded-lg">
                <span>{activeScan.label}</span>
                <span>
                  {rotation}° · {isBack ? "Back" : "Front"} · {Math.round(zoom * 100)}%
                </span>
              </div>
            </div>

            {
    /* Rotation / Front-Back / Zoom / Reset Controls */
  }
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <button
    type="button"
    onClick={() => setRotation((r) => (r - 45 + 360) % 360)}
    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
    title="Rotate Left 45°"
  >
                    <RotateCcw className="w-3.5 h-3.5" /> -45°
                  </button>
                  <button
    type="button"
    onClick={() => setRotation((r) => (r + 45) % 360)}
    className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
    title="Rotate Right 45°"
  >
                    <RotateCw className="w-3.5 h-3.5" /> +45°
                  </button>
                  <button
    type="button"
    onClick={() => setIsBack((b) => !b)}
    className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer ${isBack ? "bg-sky-500 border-sky-500 text-white" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-100"}`}
  >
                    <FlipHorizontal className="w-3.5 h-3.5" /> {isBack ? "Back" : "Front"}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
    type="button"
    onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
    className="w-7 h-7 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
    title="Zoom Out"
  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button
    type="button"
    onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.15).toFixed(2))))}
    className="w-7 h-7 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer"
    title="Zoom In"
  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
    type="button"
    onClick={handleReset}
    className="px-2.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
    title="Reset to default scan & orientation"
  >
                    <RefreshCw className="w-3 h-3" /> Reset
                  </button>
                </div>
              </div>

              {
    /* 360° Slider */
  }
              <div className="flex items-center gap-2.5 text-[11px] font-semibold text-slate-600">
                <span>360° Angle:</span>
                <input
    type="range"
    min={0}
    max={360}
    step={5}
    value={rotation}
    onChange={(e) => setRotation(Number(e.target.value))}
    className="flex-1 accent-sky-500 cursor-pointer"
  />
                <span className="w-9 text-right font-bold text-slate-800">{rotation}°</span>
              </div>
            </div>

            {
    /* 4 Sample Scan Selector Thumbnails */
  }
            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Sample Report Scans (4)
              </div>
              <div className="grid grid-cols-4 gap-2">
                {SAMPLE_SCANS.map((sample) => <button
    key={sample.id}
    type="button"
    onClick={() => setActiveScanId(sample.id)}
    className={`rounded-xl p-1.5 border text-left transition-all cursor-pointer ${activeScanId === sample.id ? "border-sky-500 ring-2 ring-sky-100 bg-sky-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}
  >
                    <div className="h-12 rounded-lg overflow-hidden mb-1">
                      <ScanSVG scanId={sample.id} isBack={false} />
                    </div>
                    <div className="text-[10px] font-bold text-slate-800 truncate text-center">{sample.label}</div>
                  </button>)}
              </div>
            </div>
          </div>

          {
    /* Right: Radiology Reports List */
  }
          <div className="lg:col-span-6 space-y-3">
            <div className="flex flex-wrap gap-2">
              {["All", "X-Ray", "Ultrasound", "CT / Echo"].map((mod) => <button
    key={mod}
    type="button"
    onClick={() => setSelectedModality(mod)}
    className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${selectedModality === mod ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
  >
                  {mod}
                </button>)}
            </div>

            <div className="space-y-2.5 max-h-[370px] overflow-y-auto pr-1">
              {filtered.map((study) => <button
    key={study.id}
    type="button"
    onClick={() => setActiveScanId(study.id)}
    className={`w-full text-left border rounded-2xl p-3.5 space-y-1.5 transition-all cursor-pointer ${activeScanId === study.id ? "bg-sky-50/70 border-sky-400" : "bg-slate-50/90 border-slate-200/80 hover:bg-slate-100/70"}`}
  >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-slate-900">{study.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {study.date} · {study.radiologist}
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                      {study.status}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-slate-200/60 text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">Impression:</strong> {study.impression}
                  </div>
                </button>)}
            </div>
          </div>
        </div>

        <div className="px-6 py-3.5 border-t border-slate-100 flex justify-end gap-2.5 bg-slate-50/60">
          <button
    type="button"
    onClick={() => window.print()}
    className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer"
  >
            <Printer className="w-3.5 h-3.5" /> Print Report
          </button>
          <button
    type="button"
    onClick={onClose}
    className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold cursor-pointer"
  >
            Close
          </button>
        </div>
      </div>
    </div>;
};
const VitalDetailsModal = ({ isOpen, patient, onClose }) => {
  const [mode, setMode] = useState("Present");
  if (!isOpen) return null;
  const history = patient.vitalsHistory.length > 0 ? patient.vitalsHistory : [
    {
      time: "06:00",
      hr: patient.vitals.hr + 6,
      sbp: patient.vitals.sbp - 4,
      dbp: patient.vitals.dbp - 2,
      spo2: Math.max(85, patient.vitals.spo2 - 2),
      temp: Number((patient.vitals.temp + 0.3).toFixed(1)),
      rr: patient.vitals.rr + 2
    },
    {
      time: "10:24",
      hr: patient.vitals.hr,
      sbp: patient.vitals.sbp,
      dbp: patient.vitals.dbp,
      spo2: patient.vitals.spo2,
      temp: patient.vitals.temp,
      rr: patient.vitals.rr
    }
  ];
  const prevPt = history[0];
  const currPt = {
    sbp: patient.vitals.sbp,
    dbp: patient.vitals.dbp,
    hr: patient.vitals.hr,
    temp: patient.vitals.temp,
    spo2: patient.vitals.spo2
  };
  const getStatusStyle = (status) => {
    if (status === "Critical") return "bg-rose-50/80 border-rose-200 text-rose-700";
    if (status === "Elevated") return "bg-amber-50/80 border-amber-200 text-amber-700";
    return "bg-emerald-50/70 border-emerald-200 text-emerald-700";
  };
  const getBadgeStyle = (status) => {
    if (status === "Critical") return "bg-rose-100 text-rose-700";
    if (status === "Elevated") return "bg-amber-100 text-amber-700";
    return "bg-emerald-100 text-emerald-700";
  };
  const vitalCards = [
    {
      label: "Blood Pressure",
      presentVal: `${currPt.sbp}/${currPt.dbp}`,
      prevVal: `${prevPt.sbp}/${prevPt.dbp}`,
      unit: "mmHg",
      ref: "Normal: 90/60 \u2013 120/80",
      delta: `${currPt.sbp - prevPt.sbp >= 0 ? "+" : ""}${currPt.sbp - prevPt.sbp} mmHg SBP`,
      presentStatus: currPt.sbp < 95 || currPt.sbp > 140 ? "Critical" : currPt.sbp > 125 ? "Elevated" : "Normal",
      prevStatus: prevPt.sbp < 95 || prevPt.sbp > 140 ? "Critical" : "Elevated"
    },
    {
      label: "Heart Rate",
      presentVal: `${currPt.hr}`,
      prevVal: `${prevPt.hr}`,
      unit: "bpm",
      ref: "Normal: 60 \u2013 100 bpm",
      delta: `${currPt.hr - prevPt.hr >= 0 ? "+" : ""}${currPt.hr - prevPt.hr} bpm`,
      presentStatus: currPt.hr > 110 || currPt.hr < 50 ? "Critical" : currPt.hr > 100 ? "Elevated" : "Normal",
      prevStatus: prevPt.hr > 110 ? "Critical" : prevPt.hr > 100 ? "Elevated" : "Normal"
    },
    {
      label: "Body Temperature",
      presentVal: `${(currPt.temp * 9 / 5 + 32).toFixed(1)}`,
      prevVal: `${(prevPt.temp * 9 / 5 + 32).toFixed(1)}`,
      unit: `\xB0F (${currPt.temp}\xB0C)`,
      ref: "Normal: 97.0 \u2013 99.0 \xB0F",
      delta: `${currPt.temp - prevPt.temp >= 0 ? "+" : ""}${(currPt.temp - prevPt.temp).toFixed(1)} \xB0C`,
      presentStatus: currPt.temp >= 38 ? "Critical" : currPt.temp >= 37.3 ? "Elevated" : "Normal",
      prevStatus: prevPt.temp >= 38 ? "Critical" : prevPt.temp >= 37.3 ? "Elevated" : "Normal"
    },
    {
      label: "Oxygen Saturation (SpO\u2082)",
      presentVal: `${currPt.spo2}%`,
      prevVal: `${prevPt.spo2}%`,
      unit: "Room Air / O\u2082",
      ref: "Target: \u2265 95%",
      delta: `${currPt.spo2 - prevPt.spo2 >= 0 ? "+" : ""}${currPt.spo2 - prevPt.spo2}%`,
      presentStatus: currPt.spo2 < 93 ? "Critical" : currPt.spo2 < 95 ? "Elevated" : "Normal",
      prevStatus: prevPt.spo2 < 93 ? "Critical" : prevPt.spo2 < 95 ? "Elevated" : "Normal"
    },
    {
      label: "BMI",
      presentVal: "23.4",
      prevVal: "23.5",
      unit: "kg/m\xB2",
      ref: "Normal: 18.5 \u2013 24.9",
      delta: "-0.1 kg/m\xB2",
      presentStatus: "Normal",
      prevStatus: "Normal"
    }
  ];
  const svgW = 560;
  const svgH = 160;
  const padX = 38;
  const padY = 20;
  const buildLine = (vals, min, max) => vals.map((v, i) => {
    const x = padX + i / Math.max(1, vals.length - 1) * (svgW - padX * 2);
    const y = svgH - padY - (v - min) / Math.max(1, max - min) * (svgH - padY * 2);
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  return <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        {
    /* Header */
  }
        <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Vital Details — {patient.name}</h2>
              <p className="text-xs text-slate-500">
                {patient.bed} · UHID: {patient.uhid} · {patient.diagnosis}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-full bg-slate-100 p-0.5">
              {["Previous", "Present", "Compare"].map((tab) => <button
    key={tab}
    type="button"
    onClick={() => setMode(tab)}
    className={`px-3.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${mode === tab ? "bg-sky-500 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"}`}
  >
                  {tab}
                </button>)}
            </div>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {
    /* Body */
  }
        <div className="p-6 overflow-y-auto space-y-5">
          {mode !== "Compare" ? <>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  Showing <strong>{mode}</strong> vital readings (
                  {mode === "Previous" ? `Earlier round \xB7 ${prevPt.time}` : "Latest \xB7 26 Dec 2026, 10:24 AM"})
                </span>
                <div className="flex items-center gap-3 font-semibold">
                  <span className="flex items-center gap-1 text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" /> Normal
                  </span>
                  <span className="flex items-center gap-1 text-amber-700">
                    <span className="w-2 h-2 rounded-full bg-amber-500" /> Elevated
                  </span>
                  <span className="flex items-center gap-1 text-rose-700">
                    <span className="w-2 h-2 rounded-full bg-rose-500" /> Critical
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {vitalCards.map((v) => {
    const status = mode === "Previous" ? v.prevStatus : v.presentStatus;
    const val = mode === "Previous" ? v.prevVal : v.presentVal;
    return <div key={v.label} className={`rounded-2xl p-4 border ${getStatusStyle(status)}`}>
                      <div className="flex items-start justify-between gap-1">
                        <span className="text-xs font-bold text-slate-800">{v.label}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getBadgeStyle(status)}`}>
                          {status}
                        </span>
                      </div>
                      <div className="text-2xl font-extrabold text-slate-900 mt-3">{val}</div>
                      <div className="text-[11px] font-medium text-slate-600">{v.unit}</div>
                      <div className="text-[10px] text-slate-500 mt-2 pt-2 border-t border-slate-200/60">{v.ref}</div>
                    </div>;
  })}
              </div>
            </> : <>
              {
    /* Side-by-side comparison cards */
  }
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {vitalCards.map((v) => <div key={v.label} className={`rounded-2xl p-3.5 border ${getStatusStyle(v.presentStatus)}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-900">{v.label}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getBadgeStyle(v.presentStatus)}`}>
                        {v.presentStatus}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs bg-white/80 rounded-xl p-2 border border-slate-200/60">
                      <div>
                        <div className="text-[10px] text-slate-400">Previous</div>
                        <div className="font-bold text-slate-700">{v.prevVal}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-400">Present</div>
                        <div className="font-extrabold text-slate-900">{v.presentVal}</div>
                      </div>
                    </div>
                    <div className="mt-2 text-[11px] font-bold text-teal-800">Change: {v.delta}</div>
                  </div>)}
              </div>

              {
    /* Trend Graph */
  }
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                    Multi-Visit Vital Trend Graph
                  </span>
                  <div className="flex items-center gap-4 text-xs font-semibold">
                    <span className="flex items-center gap-1.5 text-rose-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Heart Rate
                    </span>
                    <span className="flex items-center gap-1.5 text-blue-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Systolic BP
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> SpO₂
                    </span>
                  </div>
                </div>

                <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-44">
                  {[0.25, 0.5, 0.75].map((r) => <line
    key={r}
    x1={padX}
    x2={svgW - padX}
    y1={svgH * r}
    y2={svgH * r}
    stroke="#e2e8f0"
    strokeDasharray="4 4"
  />)}
                  <path d={buildLine(history.map((h) => h.hr), 50, 160)} fill="none" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" />
                  <path d={buildLine(history.map((h) => h.sbp), 60, 160)} fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
                  <path d={buildLine(history.map((h) => h.spo2), 80, 100)} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
                  {history.map((pt, idx) => {
    const x = padX + idx / Math.max(1, history.length - 1) * (svgW - padX * 2);
    return <text key={pt.time} x={x} y={svgH - 4} textAnchor="middle" className="fill-slate-500 text-[10px] font-medium">
                        {pt.time}
                      </text>;
  })}
                </svg>
              </div>
            </>}
        </div>

        {
    /* Footer */
  }
        <div className="px-6 py-3.5 border-t border-slate-100 flex justify-end gap-2.5 bg-slate-50/60">
          <button
    type="button"
    onClick={() => window.print()}
    className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer"
  >
            <Printer className="w-3.5 h-3.5" /> Print Vitals
          </button>
          <button
    type="button"
    onClick={onClose}
    className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold cursor-pointer"
  >
            Close
          </button>
        </div>
      </div>
    </div>;
};
export {
  ConsultationFormModal,
  HigherAlertsModal,
  LaboratoryModal,
  PrescriptionModal,
  RadiologyModal,
  VisitSummaryModal,
  VitalDetailsModal
};
