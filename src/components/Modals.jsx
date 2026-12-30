import { useState } from "react";
import { Activity, BedDouble, HeartPulse, Plus, X } from "lucide-react";
const AdmitPatientModal = ({
  isOpen,
  defaultUnit = "ICU",
  onClose,
  onAdmit
}) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("45");
  const [gender, setGender] = useState("M");
  const [unit, setUnit] = useState(defaultUnit);
  const [bed, setBed] = useState(`${defaultUnit}-07`);
  const [diagnosis, setDiagnosis] = useState("");
  const [status, setStatus] = useState("Critical");
  const [doctor, setDoctor] = useState("Dr. Smith");
  const [onVentilator, setOnVentilator] = useState(false);
  const [onInotropes, setOnInotropes] = useState(false);
  const [onCRRT, setOnCRRT] = useState(false);
  if (!isOpen) return null;
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !diagnosis.trim()) return;
    const cleanName = name.trim();
    const initial = cleanName.replace(/^(Mr\.|Mrs\.|Ms\.|Baby of|Baby)\s+/i, "").charAt(0).toUpperCase() || "P";
    onAdmit({
      uhid: `123456-${Math.floor(1e5 + Math.random() * 899999)}`,
      bed: bed.trim() || `${unit}-07`,
      name: cleanName,
      initial,
      avatarBg: "bg-teal-100",
      avatarText: "text-teal-700",
      ageDisplay: `${age} / ${gender}`,
      gender,
      unit,
      department: "Critical Care",
      diagnosis: diagnosis.trim(),
      admittedOn: "26 Dec 2026, 10:24 AM",
      attendingDoctor: doctor,
      lengthOfStay: "1 Day",
      allergies: "None Known",
      bloodGroup: "O+",
      status,
      onVentilator,
      onOxygen: true,
      onInotropes,
      onCRRT,
      vitals: { hr: status === "Critical" ? 108 : 86, sbp: 110, dbp: 70, spo2: status === "Critical" ? 93 : 97, temp: 36.9, rr: 20 },
      vitalsHistory: [
        { time: "10:00", hr: 104, sbp: 108, dbp: 68, spo2: 94, temp: 36.9, rr: 20 },
        { time: "10:24", hr: status === "Critical" ? 108 : 86, sbp: 110, dbp: 70, spo2: status === "Critical" ? 93 : 97, temp: 36.9, rr: 20 }
      ],
      investigations: [
        { id: `inv-${Date.now()}`, test: "Baseline ABG & CBC", result: "Pending", valueSummary: "Sample sent to lab", dateTime: "26 Dec, 10:24 AM" }
      ],
      medications: [
        { id: `med-${Date.now()}`, name: "Normal Saline", dosage: "500 mL", route: "IV", frequency: "STAT", status: "Active" }
      ],
      treatmentPlan: [
        { id: `tp-${Date.now()}`, label: "Continuous ICU hemodynamic monitoring", completed: true },
        { id: `tp-${Date.now() + 1}`, label: "Review baseline labs in 2 hours", completed: false }
      ],
      careTeam: [
        { id: `ct-${Date.now()}`, name: doctor, role: "Consultant \u2013 Critical Care", phone: "+91 98401 22100", ext: "Ext. 4102", avatarColor: "bg-blue-100 text-blue-700" }
      ],
      clinicalNotes: [
        { id: `cn-${Date.now()}`, dateTime: "26 Dec 2026, 10:24 AM", author: doctor, note: `Admitted to ${unit} (${bed}) with ${diagnosis.trim()}.` }
      ],
      orders: [],
      documents: [],
      ermSummary: {
        chiefComplaint: diagnosis.trim(),
        historyOfPresentIllness: `Admitted to ${unit} for intensive monitoring and management.`,
        pastMedicalHistory: "Under evaluation.",
        physicalExam: "Baseline vitals recorded upon admission."
      }
    });
    setName("");
    setDiagnosis("");
    onClose();
  };
  return <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-teal-700 text-white">
          <div className="flex items-center gap-2">
            <BedDouble className="w-5 h-5" />
            <h3 className="font-bold text-base">Admit Patient to Critical Care</h3>
          </div>
          <button type="button" onClick={onClose} className="hover:bg-white/20 p-1 rounded-lg cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Patient Full Name *</label>
              <input
    type="text"
    required
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="e.g., Mr. Ramesh Babu"
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600"
  />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Age</label>
                <input
    type="number"
    min={0}
    max={120}
    value={age}
    onChange={(e) => setAge(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600"
  />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Gender</label>
                <select
    value={gender}
    onChange={(e) => setGender(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600 bg-white"
  >
                  <option value="M">Male</option>
                  <option value="F">Female</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Care Unit</label>
              <select
    value={unit}
    onChange={(e) => {
      const u = e.target.value;
      setUnit(u);
      setBed(`${u}-07`);
    }}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600 bg-white"
  >
                <option value="ICU">ICU</option>
                <option value="HDU">HDU</option>
                <option value="CCU">CCU</option>
                <option value="NICU">NICU</option>
                <option value="PICU">PICU</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Bed Number</label>
              <input
    type="text"
    value={bed}
    onChange={(e) => setBed(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600"
  />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Condition</label>
              <select
    value={status}
    onChange={(e) => setStatus(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600 bg-white"
  >
                <option value="Critical">Critical</option>
                <option value="Stable">Stable</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Primary Diagnosis *</label>
              <input
    type="text"
    required
    value={diagnosis}
    onChange={(e) => setDiagnosis(e.target.value)}
    placeholder="e.g., Acute Pancreatitis"
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600"
  />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Attending Doctor</label>
              <select
    value={doctor}
    onChange={(e) => setDoctor(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600 bg-white"
  >
                <option value="Dr. Smith">Dr. Smith</option>
                <option value="Dr. Meenakshi R.">Dr. Meenakshi R.</option>
                <option value="Dr. Arvind N.">Dr. Arvind N.</option>
                <option value="Dr. Lakshmi S.">Dr. Lakshmi S.</option>
              </select>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70">
            <div className="text-xs font-semibold text-slate-600 mb-2">Invasive Support Requirements</div>
            <div className="flex flex-wrap gap-4 text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={onVentilator} onChange={(e) => setOnVentilator(e.target.checked)} className="rounded text-teal-600" />
                <span>Mechanical Ventilator</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={onInotropes} onChange={(e) => setOnInotropes(e.target.checked)} className="rounded text-teal-600" />
                <span>Inotropes</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={onCRRT} onChange={(e) => setOnCRRT(e.target.checked)} className="rounded text-teal-600" />
                <span>CRRT / Dialysis</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
    type="button"
    onClick={onClose}
    className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
  >
              Cancel
            </button>
            <button
    type="submit"
    className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
  >
              <Plus className="w-4 h-4" /> Confirm Admission
            </button>
          </div>
        </form>
      </div>
    </div>;
};
const NewTreatmentModal = ({
  isOpen,
  patients,
  onClose,
  onAdd
}) => {
  const [patientId, setPatientId] = useState(patients[0]?.id || "");
  const [treatment, setTreatment] = useState("");
  const [category, setCategory] = useState("Medication");
  const [department, setDepartment] = useState("Critical Care");
  const [duration, setDuration] = useState("3 Days");
  const [notes, setNotes] = useState("");
  if (!isOpen) return null;
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!treatment.trim()) return;
    onAdd({
      patientId: patientId || patients[0]?.id,
      treatment: treatment.trim(),
      category,
      department,
      duration,
      notes: notes.trim() || "Started per ICU protocol."
    });
    setTreatment("");
    setNotes("");
    onClose();
  };
  return <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-teal-700 text-white">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            <h3 className="font-bold text-base">Order New Treatment</h3>
          </div>
          <button type="button" onClick={onClose} className="hover:bg-white/20 p-1 rounded-lg cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Select Patient</label>
            <select
    value={patientId}
    onChange={(e) => setPatientId(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-teal-600"
  >
              {patients.map((p) => <option key={p.id} value={p.id}>
                  {p.bed} — {p.name}
                </option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Treatment / Protocol Name *</label>
            <input
    type="text"
    required
    value={treatment}
    onChange={(e) => setTreatment(e.target.value)}
    placeholder="e.g., IV Piperacillin-Tazobactam"
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600"
  />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
              <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-teal-600"
  >
                <option value="Medication">Medication</option>
                <option value="Procedure">Procedure</option>
                <option value="Therapy">Therapy</option>
                <option value="Monitoring">Monitoring</option>
                <option value="Rehabilitation">Rehabilitation</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Duration</label>
              <input
    type="text"
    value={duration}
    onChange={(e) => setDuration(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600"
  />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Department</label>
            <select
    value={department}
    onChange={(e) => setDepartment(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white outline-none focus:border-teal-600"
  >
              <option value="Critical Care">Critical Care</option>
              <option value="ICU">ICU</option>
              <option value="General Surgery">General Surgery</option>
              <option value="Pulmonology">Pulmonology</option>
              <option value="Rehabilitation">Rehabilitation</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Clinical Instructions</label>
            <textarea
    rows={2}
    value={notes}
    onChange={(e) => setNotes(e.target.value)}
    placeholder="Dosage, frequency, or monitoring parameters..."
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-teal-600"
  />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
    type="button"
    onClick={onClose}
    className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
  >
              Cancel
            </button>
            <button
    type="submit"
    className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold cursor-pointer"
  >
              Create Treatment
            </button>
          </div>
        </form>
      </div>
    </div>;
};
const VitalsTrendModal = ({
  patient,
  onClose,
  onOpenPatientDashboard
}) => {
  if (!patient) return null;
  const history = patient.vitalsHistory.length > 0 ? patient.vitalsHistory : [
    { time: "08:00", hr: patient.vitals.hr + 4, sbp: patient.vitals.sbp - 2, dbp: patient.vitals.dbp, spo2: patient.vitals.spo2 - 1, temp: patient.vitals.temp, rr: patient.vitals.rr },
    { time: "10:24", hr: patient.vitals.hr, sbp: patient.vitals.sbp, dbp: patient.vitals.dbp, spo2: patient.vitals.spo2, temp: patient.vitals.temp, rr: patient.vitals.rr }
  ];
  const width = 520;
  const height = 170;
  const padX = 36;
  const padY = 20;
  const buildPath = (values, min, max) => {
    return values.map((val, idx) => {
      const x = padX + idx / Math.max(1, values.length - 1) * (width - padX * 2);
      const norm = (val - min) / Math.max(1, max - min);
      const y = height - padY - norm * (height - padY * 2);
      return `${idx === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");
  };
  const hrPath = buildPath(history.map((h) => h.hr), 50, 160);
  const spo2Path = buildPath(history.map((h) => h.spo2), 80, 100);
  const sbpPath = buildPath(history.map((h) => h.sbp), 60, 160);
  return <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                Vitals Trend — {patient.name} ({patient.bed})
              </h3>
              <p className="text-xs text-slate-500">
                {patient.diagnosis} · Attending: {patient.attendingDoctor}
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {
    /* Current Snapshot */
  }
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-rose-50 rounded-xl p-3 border border-rose-100">
              <div className="text-xs font-semibold text-rose-700">Heart Rate</div>
              <div className="text-xl font-extrabold text-slate-900 mt-0.5">{patient.vitals.hr} <span className="text-xs font-medium text-slate-500">bpm</span></div>
            </div>
            <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
              <div className="text-xs font-semibold text-blue-700">Blood Pressure</div>
              <div className="text-xl font-extrabold text-slate-900 mt-0.5">{patient.vitals.sbp}/{patient.vitals.dbp} <span className="text-xs font-medium text-slate-500">mmHg</span></div>
            </div>
            <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
              <div className="text-xs font-semibold text-emerald-700">SpO₂</div>
              <div className="text-xl font-extrabold text-slate-900 mt-0.5">{patient.vitals.spo2}%</div>
            </div>
            <div className="bg-amber-50 rounded-xl p-3 border border-amber-100">
              <div className="text-xs font-semibold text-amber-700">Temp</div>
              <div className="text-xl font-extrabold text-slate-900 mt-0.5">{patient.vitals.temp}°C</div>
            </div>
          </div>

          {
    /* Trend SVG */
  }
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Continuous Waveform History</span>
              <div className="flex items-center gap-4 text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-rose-600"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> HR</span>
                <span className="flex items-center gap-1.5 text-blue-600"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> SBP</span>
                <span className="flex items-center gap-1.5 text-emerald-600"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> SpO₂</span>
              </div>
            </div>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44">
              {[0.25, 0.5, 0.75].map((r) => <line
    key={r}
    x1={padX}
    x2={width - padX}
    y1={height * r}
    y2={height * r}
    stroke="#e2e8f0"
    strokeDasharray="4 4"
  />)}
              <path d={hrPath} fill="none" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" />
              <path d={sbpPath} fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
              <path d={spo2Path} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" />
              {history.map((pt, idx) => {
    const x = padX + idx / Math.max(1, history.length - 1) * (width - padX * 2);
    return <text key={pt.time} x={x} y={height - 4} textAnchor="middle" className="fill-slate-500 text-[10px] font-medium">
                    {pt.time}
                  </text>;
  })}
            </svg>
          </div>

          <div className="flex justify-end gap-2">
            <button
    type="button"
    onClick={onClose}
    className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
  >
              Close
            </button>
            <button
    type="button"
    onClick={() => {
      onClose();
      onOpenPatientDashboard(patient.id);
    }}
    className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold cursor-pointer"
  >
              Open Full Patient Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>;
};
export {
  AdmitPatientModal,
  NewTreatmentModal,
  VitalsTrendModal
};
