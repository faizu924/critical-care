import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  BedDouble,
  Building2,
  Calendar,
  Check,
  ClipboardList,
  Droplet,
  FileText,
  FlaskConical,
  FolderOpen,
  Heart,
  HeartPulse,
  Monitor,
  Phone,
  Pill,
  Plus,
  Stethoscope,
  Thermometer,
  User,
  Users,
  Wind,
  X
} from "lucide-react";
const PatientDashboardView = ({
  patient,
  allPatients,
  onSwitchPatient,
  onTogglePlanItem,
  onAddClinicalNote,
  onAddOrder,
  onOpenVitalsTrend
}) => {
  const [activeDrawer, setActiveDrawer] = useState("none");
  const [newNoteText, setNewNoteText] = useState("");
  const [newOrderName, setNewOrderName] = useState("");
  const [newOrderCategory, setNewOrderCategory] = useState("Lab");
  const [newOrderPriority, setNewOrderPriority] = useState("STAT");
  const [calledMember, setCalledMember] = useState(null);
  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    onAddClinicalNote(patient.id, newNoteText.trim());
    setNewNoteText("");
  };
  const handleSaveOrder = (e) => {
    e.preventDefault();
    if (!newOrderName.trim()) return;
    onAddOrder(patient.id, {
      orderName: newOrderName.trim(),
      category: newOrderCategory,
      priority: newOrderPriority,
      status: "Ordered"
    });
    setNewOrderName("");
  };
  const resultBadge = (result) => {
    switch (result) {
      case "Abnormal":
        return "bg-rose-100 text-rose-700";
      case "Normal":
        return "bg-emerald-100 text-emerald-700";
      case "High":
        return "bg-amber-100 text-amber-700";
      case "Completed":
        return "bg-sky-100 text-sky-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };
  return <div className="space-y-5">
      {
    /* Header + Patient Switcher */
  }
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Patient Dashboard</h1>
          <span className="text-xs font-semibold text-blue-700">
            Patients &gt; Patient Dashboard
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Switch Patient:</span>
          <select
    value={patient.id}
    onChange={(e) => onSwitchPatient(e.target.value)}
    className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 outline-none focus:border-teal-600 cursor-pointer"
  >
            {allPatients.map((p) => <option key={p.id} value={p.id}>
                {p.bed} — {p.name} ({p.status})
              </option>)}
          </select>
        </div>
      </div>

      {
    /* Patient Banner Card */
  }
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full ${patient.avatarBg} ${patient.avatarText} text-2xl font-extrabold flex items-center justify-center shrink-0`}>
              {patient.initial}
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">{patient.name}</h2>
              <div className="text-xs font-semibold text-slate-500 mt-0.5">UHID: {patient.uhid}</div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mt-1">
                <User className="w-3.5 h-3.5 text-teal-700" />
                <span>
                  {patient.ageDisplay.replace(" / M", " Years, Male").replace(" / F", " Years, Female")}
                </span>
              </div>
              <span
    className={`inline-block mt-1.5 px-3 py-0.5 rounded-full text-xs font-bold ${patient.status === "Critical" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}
  >
                {patient.unit} – {patient.status}
              </span>
            </div>
          </div>

          <div className="border-t sm:border-t-0 sm:border-l border-slate-200 pt-3 sm:pt-0 sm:pl-6 grid grid-cols-1 gap-1.5 text-xs">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 w-28">Admitted On</span>
              <span className="font-bold text-slate-800">: {patient.admittedOn}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 w-28">Attending Doctor</span>
              <span className="font-bold text-slate-800">: {patient.attendingDoctor}</span>
            </div>
            <div className="flex items-center gap-2">
              <Stethoscope className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 w-28">Diagnosis</span>
              <span className="font-bold text-slate-800">: {patient.diagnosis}</span>
            </div>
            <div className="flex items-center gap-2">
              <BedDouble className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500 w-28">Length of Stay</span>
              <span className="font-bold text-slate-800">: {patient.lengthOfStay}</span>
            </div>
          </div>
        </div>

        {
    /* 4 Quick Action Cards */
  }
        <div className="grid grid-cols-4 gap-3 shrink-0">
          <button
    type="button"
    onClick={() => setActiveDrawer("erm")}
    className="bg-blue-50 hover:bg-blue-100 border border-blue-100 rounded-2xl p-3.5 flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer min-w-[78px]"
  >
            <FileText className="w-6 h-6 text-blue-600" />
            <span className="text-xs font-bold text-slate-800">ERM</span>
          </button>
          <button
    type="button"
    onClick={() => onOpenVitalsTrend(patient)}
    className="bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 rounded-2xl p-3.5 flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer min-w-[78px]"
  >
            <Activity className="w-6 h-6 text-emerald-600" />
            <span className="text-xs font-bold text-slate-800">Vitals</span>
          </button>
          <button
    type="button"
    onClick={() => setActiveDrawer("orders")}
    className="bg-sky-50 hover:bg-sky-100 border border-sky-100 rounded-2xl p-3.5 flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer min-w-[78px]"
  >
            <ClipboardList className="w-6 h-6 text-blue-600" />
            <span className="text-xs font-bold text-slate-800">Orders</span>
          </button>
          <button
    type="button"
    onClick={() => setActiveDrawer("documents")}
    className="bg-green-50 hover:bg-green-100 border border-green-100 rounded-2xl p-3.5 flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer min-w-[78px]"
  >
            <FolderOpen className="w-6 h-6 text-emerald-700" />
            <span className="text-xs font-bold text-slate-800">Documents</span>
          </button>
        </div>
      </div>

      {
    /* 6 Info Pills */
  }
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <BedDouble className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-500">Bed No.</div>
            <div className="text-base font-extrabold text-slate-900">{patient.bed}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-500">Care Unit</div>
            <div className="text-base font-extrabold text-slate-900">{patient.unit}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <HeartPulse className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-500">Condition</div>
            <div className={`text-base font-extrabold ${patient.status === "Critical" ? "text-rose-600" : "text-emerald-600"}`}>
              {patient.status}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-500">Attending Doctor</div>
            <div className="text-sm font-extrabold text-slate-900 truncate">{patient.attendingDoctor}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-500">Allergies</div>
            <div className="text-sm font-extrabold text-slate-900 truncate">{patient.allergies}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <Droplet className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-500">Blood Group</div>
            <div className="text-base font-extrabold text-slate-900">{patient.bloodGroup}</div>
          </div>
        </div>
      </div>

      {
    /* Middle Row: Vitals Monitor + Recent Investigations + Current Medications */
  }
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {
    /* Vitals Monitor */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-teal-700" />
              <h3 className="text-base font-bold text-slate-900">Vitals Monitor (Latest)</h3>
            </div>
            <button
    type="button"
    onClick={() => onOpenVitalsTrend(patient)}
    className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-lg cursor-pointer"
  >
              View Trends
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            <div className="bg-rose-50/90 border border-rose-100 rounded-xl p-3 text-center">
              <Heart className="w-5 h-5 text-rose-500 mx-auto mb-1" />
              <div className="text-[11px] font-semibold text-slate-500">HR</div>
              <div className="text-base font-extrabold text-slate-900">
                {patient.vitals.hr} <span className="text-[11px] font-medium text-slate-500">bpm</span>
              </div>
            </div>
            <div className="bg-blue-50/90 border border-blue-100 rounded-xl p-3 text-center">
              <Monitor className="w-5 h-5 text-blue-600 mx-auto mb-1" />
              <div className="text-[11px] font-semibold text-slate-500">BP</div>
              <div className="text-base font-extrabold text-slate-900 leading-tight">
                {patient.vitals.sbp}/{patient.vitals.dbp}
              </div>
              <div className="text-[10px] text-slate-500">mmHg</div>
            </div>
            <div className="bg-emerald-50/90 border border-emerald-100 rounded-xl p-3 text-center">
              <Wind className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
              <div className="text-[11px] font-semibold text-slate-500">SpO₂</div>
              <div className="text-base font-extrabold text-slate-900">{patient.vitals.spo2}%</div>
            </div>
            <div className="bg-amber-50/90 border border-amber-100 rounded-xl p-3 text-center">
              <Thermometer className="w-5 h-5 text-amber-500 mx-auto mb-1" />
              <div className="text-[11px] font-semibold text-slate-500">Temp</div>
              <div className="text-base font-extrabold text-slate-900">{patient.vitals.temp}°C</div>
            </div>
          </div>
        </div>

        {
    /* Recent Investigations */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-teal-700" />
              <h3 className="text-base font-bold text-slate-900">Recent Investigations</h3>
            </div>
            <button
    type="button"
    onClick={() => setActiveDrawer("investigations")}
    className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 px-3 py-1 rounded-lg cursor-pointer"
  >
              View All
            </button>
          </div>

          {patient.investigations.length === 0 ? <div className="py-6 text-center text-xs text-slate-500">No recent investigations logged.</div> : <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200/80 text-slate-500 font-bold">
                  <th className="py-2">Test</th>
                  <th className="py-2">Result</th>
                  <th className="py-2 text-right">Date &amp; Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {patient.investigations.slice(0, 4).map((inv) => <tr
    key={inv.id}
    onClick={() => setActiveDrawer("investigations")}
    className="hover:bg-slate-50 cursor-pointer"
  >
                    <td className="py-2.5 font-bold text-slate-800">{inv.test}</td>
                    <td className="py-2.5">
                      <span className={`px-2 py-0.5 rounded-full font-bold ${resultBadge(inv.result)}`}>
                        {inv.result}
                      </span>
                    </td>
                    <td className="py-2.5 text-right text-slate-500 font-medium">{inv.dateTime}</td>
                  </tr>)}
              </tbody>
            </table>}
        </div>

        {
    /* Current Medications */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Pill className="w-5 h-5 text-teal-700" />
              <h3 className="text-base font-bold text-slate-900">Current Medications</h3>
            </div>
            <button
    type="button"
    onClick={() => setActiveDrawer("medications")}
    className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 px-3 py-1 rounded-lg cursor-pointer"
  >
              View All
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {patient.medications.length === 0 ? <div className="py-6 text-center text-xs text-slate-500">No active medications.</div> : patient.medications.slice(0, 4).map((med) => <div key={med.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-slate-800">
                    <Pill className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>
                      {med.name} ({med.dosage}, {med.frequency})
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 font-bold shrink-0">
                    {med.route}
                  </span>
                </div>)}
          </div>
        </div>
      </div>

      {
    /* Bottom Row: Treatment Plan + Care Team + Clinical Notes */
  }
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {
    /* Treatment Plan */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center gap-2 mb-3">
            <ClipboardList className="w-5 h-5 text-teal-700" />
            <h3 className="text-base font-bold text-slate-900">Treatment Plan</h3>
          </div>

          <div className="divide-y divide-slate-100">
            {patient.treatmentPlan.length === 0 ? <div className="py-4 text-xs text-slate-500">No active treatment plan items.</div> : patient.treatmentPlan.map((tp) => <label
    key={tp.id}
    onClick={() => onTogglePlanItem(patient.id, tp.id)}
    className="py-2.5 flex items-center gap-3 cursor-pointer hover:bg-slate-50 rounded-lg px-1"
  >
                  <span
    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${tp.completed ? "bg-emerald-600 text-white" : "border-2 border-slate-300 bg-white"}`}
  >
                    {tp.completed && <Check className="w-3 h-3" />}
                  </span>
                  <span className={`text-xs font-medium ${tp.completed ? "text-slate-800" : "text-slate-700"}`}>
                    {tp.label}
                  </span>
                </label>)}
          </div>
        </div>

        {
    /* Care Team */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-teal-700" />
              <h3 className="text-base font-bold text-slate-900">Care Team</h3>
            </div>
            {calledMember && <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">
                Paging {calledMember}...
              </span>}
          </div>

          <div className="divide-y divide-slate-100">
            {patient.careTeam.map((ct) => <div key={ct.id} className="py-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${ct.avatarColor} flex items-center justify-center font-bold text-xs shrink-0`}>
                    {ct.name.split(" ").slice(-1)[0].charAt(0)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">{ct.name}</div>
                    <div className="text-[11px] text-slate-500">{ct.role}</div>
                  </div>
                </div>
                <button
    type="button"
    onClick={() => setCalledMember(`${ct.name} (${ct.ext})`)}
    title={`Call ${ct.phone}`}
    className="w-8 h-8 rounded-full bg-slate-100 hover:bg-teal-100 text-slate-700 hover:text-teal-800 flex items-center justify-center transition-colors cursor-pointer"
  >
                  <Phone className="w-3.5 h-3.5" />
                </button>
              </div>)}
          </div>
        </div>

        {
    /* Clinical Notes (Recent) */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-teal-700" />
              <h3 className="text-base font-bold text-slate-900">Clinical Notes (Recent)</h3>
            </div>
            <button
    type="button"
    onClick={() => setActiveDrawer("notes")}
    className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 px-3 py-1 rounded-lg cursor-pointer"
  >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {patient.clinicalNotes.slice(0, 3).map((cn) => <div key={cn.id} className="flex items-start gap-2.5 text-xs">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 mt-1 shrink-0" />
                <div>
                  <div className="font-bold text-slate-800">{cn.dateTime}</div>
                  <div className="text-slate-600 mt-0.5">{cn.note}</div>
                </div>
              </div>)}
          </div>
        </div>
      </div>

      {
    /* Interactive Drawer/Modal for ERM, Orders, Documents, Investigations, Medications, Notes */
  }
      {activeDrawer !== "none" && <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-teal-700 text-white">
              <h3 className="font-bold text-base capitalize">
                {activeDrawer === "erm" ? `Electronic Medical Record \u2014 ${patient.name}` : `${activeDrawer} \u2014 ${patient.name}`}
              </h3>
              <button type="button" onClick={() => setActiveDrawer("none")} className="hover:bg-white/20 p-1 rounded-lg cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 max-h-[70vh] overflow-y-auto space-y-4 text-sm">
              {activeDrawer === "erm" && <div className="space-y-3">
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                    <div className="text-xs font-bold text-slate-500 uppercase">Chief Complaint</div>
                    <div className="text-slate-800 mt-1">{patient.ermSummary.chiefComplaint}</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                    <div className="text-xs font-bold text-slate-500 uppercase">History of Present Illness</div>
                    <div className="text-slate-800 mt-1">{patient.ermSummary.historyOfPresentIllness}</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                    <div className="text-xs font-bold text-slate-500 uppercase">Past Medical History &amp; Allergies</div>
                    <div className="text-slate-800 mt-1">{patient.ermSummary.pastMedicalHistory} (Allergies: {patient.allergies})</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                    <div className="text-xs font-bold text-slate-500 uppercase">Physical Examination</div>
                    <div className="text-slate-800 mt-1">{patient.ermSummary.physicalExam}</div>
                  </div>
                </div>}

              {activeDrawer === "orders" && <div className="space-y-4">
                  <form onSubmit={handleSaveOrder} className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2.5">
                    <div className="text-xs font-bold text-slate-700">Place New Clinical Order</div>
                    <input
    type="text"
    required
    value={newOrderName}
    onChange={(e) => setNewOrderName(e.target.value)}
    placeholder="e.g., Repeat Serum Lactate & ABG"
    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm outline-none"
  />
                    <div className="flex gap-2">
                      <select
    value={newOrderCategory}
    onChange={(e) => setNewOrderCategory(e.target.value)}
    className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold"
  >
                        <option value="Lab">Lab</option>
                        <option value="Imaging">Imaging</option>
                        <option value="Medication">Medication</option>
                        <option value="Procedure">Procedure</option>
                      </select>
                      <select
    value={newOrderPriority}
    onChange={(e) => setNewOrderPriority(e.target.value)}
    className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold"
  >
                        <option value="STAT">STAT</option>
                        <option value="Urgent">Urgent</option>
                        <option value="Routine">Routine</option>
                      </select>
                      <button
    type="submit"
    className="ml-auto px-3.5 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
  >
                        <Plus className="w-3.5 h-3.5" /> Submit Order
                      </button>
                    </div>
                  </form>

                  <div className="divide-y divide-slate-100">
                    {patient.orders.map((ord) => <div key={ord.id} className="py-2.5 flex items-center justify-between">
                        <div>
                          <div className="font-bold text-slate-900">{ord.orderName}</div>
                          <div className="text-xs text-slate-500">{ord.category} · {ord.orderedAt}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700">{ord.priority}</span>
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-700">{ord.status}</span>
                        </div>
                      </div>)}
                  </div>
                </div>}

              {activeDrawer === "documents" && <div className="divide-y divide-slate-100">
                  {patient.documents.length === 0 ? <div className="py-6 text-center text-slate-500">No documents uploaded yet.</div> : patient.documents.map((doc) => <div key={doc.id} className="py-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">{doc.title}</span>
                          <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">{doc.type}</span>
                        </div>
                        <div className="text-xs text-slate-500">{doc.date} · {doc.size}</div>
                        <div className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100">{doc.summary}</div>
                      </div>)}
                </div>}

              {activeDrawer === "investigations" && <div className="divide-y divide-slate-100">
                  {patient.investigations.map((inv) => <div key={inv.id} className="py-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{inv.test}</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${resultBadge(inv.result)}`}>{inv.result}</span>
                      </div>
                      <div className="text-xs text-slate-700 mt-1">{inv.valueSummary}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{inv.dateTime}</div>
                    </div>)}
                </div>}

              {activeDrawer === "medications" && <div className="divide-y divide-slate-100">
                  {patient.medications.map((med) => <div key={med.id} className="py-3 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-900">{med.name} — {med.dosage}</div>
                        <div className="text-xs text-slate-500">{med.frequency}</div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 text-xs font-bold">{med.route}</span>
                    </div>)}
                </div>}

              {activeDrawer === "notes" && <div className="space-y-4">
                  <form onSubmit={handleSaveNote} className="flex gap-2">
                    <input
    type="text"
    value={newNoteText}
    onChange={(e) => setNewNoteText(e.target.value)}
    placeholder="Add clinical progress note..."
    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600"
  />
                    <button type="submit" className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold cursor-pointer">
                      Add Note
                    </button>
                  </form>
                  <div className="space-y-3">
                    {patient.clinicalNotes.map((cn) => <div key={cn.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                        <div className="text-xs font-bold text-slate-800">{cn.dateTime} · {cn.author}</div>
                        <div className="text-xs text-slate-700 mt-1">{cn.note}</div>
                      </div>)}
                  </div>
                </div>}
            </div>
          </div>
        </div>}
    </div>;
};
export {
  PatientDashboardView
};
