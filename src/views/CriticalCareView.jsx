import { useMemo, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Baby,
  BedDouble,
  CheckCircle2,
  Droplets,
  Heart,
  HeartPulse,
  Info,
  Monitor,
  Plus,
  Settings2,
  Thermometer,
  Users,
  Wind,
  X
} from "lucide-react";
import { UNIT_CAPACITIES } from "../data/mockData";
const CriticalCareView = ({
  patients,
  alerts,
  admissionsToday,
  dischargesToday,
  proceduresToday,
  onSelectPatient,
  onOpenAdmitModal
}) => {
  const [selectedUnit, setSelectedUnit] = useState("All");
  const [supportFilter, setSupportFilter] = useState("all");
  const [showAllPatientsModal, setShowAllPatientsModal] = useState(false);
  const unitCounts = useMemo(() => {
    const counts = { ICU: 0, HDU: 0, CCU: 0, NICU: 0, PICU: 0 };
    patients.forEach((p) => {
      counts[p.unit] += 1;
    });
    return counts;
  }, [patients]);
  const filteredPatients = useMemo(() => {
    return patients.filter((p) => {
      if (selectedUnit !== "All" && p.unit !== selectedUnit) return false;
      if (supportFilter === "vent" && !p.onVentilator) return false;
      if (supportFilter === "o2" && !p.onOxygen) return false;
      if (supportFilter === "inotrope" && !p.onInotropes) return false;
      if (supportFilter === "crrt" && !p.onCRRT) return false;
      return true;
    });
  }, [patients, selectedUnit, supportFilter]);
  const avgVitals = useMemo(() => {
    const list = filteredPatients.length > 0 ? filteredPatients : patients;
    const n = Math.max(1, list.length);
    return {
      hr: Math.round(list.reduce((s, p) => s + p.vitals.hr, 0) / n),
      sbp: Math.round(list.reduce((s, p) => s + p.vitals.sbp, 0) / n),
      dbp: Math.round(list.reduce((s, p) => s + p.vitals.dbp, 0) / n),
      spo2: Math.round(list.reduce((s, p) => s + p.vitals.spo2, 0) / n),
      temp: (list.reduce((s, p) => s + p.vitals.temp, 0) / n).toFixed(1)
    };
  }, [filteredPatients, patients]);
  const ventCount = patients.filter((p) => p.onVentilator).length;
  const o2Count = patients.filter((p) => p.onOxygen).length;
  const inotropeCount = patients.filter((p) => p.onInotropes).length;
  const crrtCount = patients.filter((p) => p.onCRRT).length;
  const UNIT_META = [
    { unit: "ICU", icon: BedDouble, iconBg: "bg-blue-50 text-blue-600" },
    { unit: "HDU", icon: BedDouble, iconBg: "bg-sky-50 text-sky-600" },
    { unit: "CCU", icon: HeartPulse, iconBg: "bg-rose-50 text-rose-500" },
    { unit: "NICU", icon: Baby, iconBg: "bg-amber-50 text-amber-500" },
    { unit: "PICU", icon: Users, iconBg: "bg-purple-50 text-purple-600" }
  ];
  return <div className="space-y-5">
      {
    /* Header */
  }
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Critical Care</h1>
          <div className="text-xs font-semibold text-slate-500 mt-0.5">
            <span className="text-blue-700">Critical Care</span> &gt; ICU &amp; HDU Dashboard
          </div>
        </div>

        <button
    type="button"
    onClick={() => onOpenAdmitModal(selectedUnit === "All" ? "ICU" : selectedUnit)}
    className="flex items-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
  >
          <Plus className="w-4 h-4" />
          <span>Admit to Critical Care</span>
        </button>
      </div>

      {
    /* 5 Unit Capacity Ring Cards */
  }
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {UNIT_META.map(({ unit, icon: Icon, iconBg }) => {
    const occupied = unitCounts[unit];
    const total = UNIT_CAPACITIES[unit].total;
    const pct = Math.min(100, Math.round(occupied / total * 100));
    const isSelected = selectedUnit === unit;
    const radius = 19;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - pct / 100 * circumference;
    return <button
      key={unit}
      type="button"
      onClick={() => setSelectedUnit((prev) => prev === unit ? "All" : unit)}
      className={`bg-white rounded-2xl p-4 border shadow-xs flex items-center justify-between gap-3 text-left hover:shadow-md transition-all cursor-pointer ${isSelected ? "border-teal-500 ring-2 ring-teal-100" : "border-slate-200/80"}`}
    >
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-2xl ${iconBg} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-600">{unit}</div>
                  <div className="text-lg font-extrabold text-slate-900">
                    {occupied} <span className="text-xs font-semibold text-slate-500">/ {total}</span>
                  </div>
                </div>
              </div>

              <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
                  <circle cx="24" cy="24" r={radius} stroke="#e2e8f0" strokeWidth="4" fill="none" />
                  <circle
      cx="24"
      cy="24"
      r={radius}
      stroke="#0d9488"
      strokeWidth="4"
      strokeDasharray={circumference}
      strokeDashoffset={strokeDashoffset}
      strokeLinecap="round"
      fill="none"
    />
                </svg>
                <span className="absolute text-[11px] font-bold text-slate-800">{pct}%</span>
              </div>
            </button>;
  })}
      </div>

      {
    /* Middle Grid */
  }
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {
    /* Left: Critical Patients Table */
  }
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BedDouble className="w-5 h-5 text-teal-700" />
              <h2 className="text-base font-bold text-slate-900">
                Critical Patients ({filteredPatients.length})
              </h2>
              {(selectedUnit !== "All" || supportFilter !== "all") && <button
    type="button"
    onClick={() => {
      setSelectedUnit("All");
      setSupportFilter("all");
    }}
    className="text-xs font-semibold bg-teal-50 text-teal-700 px-2.5 py-0.5 rounded-full flex items-center gap-1 cursor-pointer"
  >
                  Clear Filter <X className="w-3 h-3" />
                </button>}
            </div>
            <button
    type="button"
    onClick={() => setShowAllPatientsModal(true)}
    className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-lg cursor-pointer"
  >
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 text-xs font-bold text-slate-500">
                  <th className="py-2.5 px-2">Patient</th>
                  <th className="py-2.5 px-2">Age / Gender</th>
                  <th className="py-2.5 px-2">Unit</th>
                  <th className="py-2.5 px-2">Diagnosis</th>
                  <th className="py-2.5 px-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredPatients.slice(0, 6).map((p) => <tr
    key={p.id}
    onClick={() => onSelectPatient(p.id)}
    className="hover:bg-slate-50 cursor-pointer transition-colors"
  >
                    <td className="py-3 px-2 font-bold text-slate-900 flex items-center gap-2.5">
                      <span className={`w-7 h-7 rounded-full ${p.avatarBg} ${p.avatarText} text-xs font-bold flex items-center justify-center shrink-0`}>
                        {p.initial}
                      </span>
                      <span>{p.name}</span>
                    </td>
                    <td className="py-3 px-2 text-slate-600">{p.ageDisplay}</td>
                    <td className="py-3 px-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700">
                        {p.unit}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-slate-700">{p.diagnosis}</td>
                    <td className="py-3 px-2 text-right">
                      <span
    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${p.status === "Critical" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}
  >
                        {p.status}
                      </span>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>

        {
    /* Right: Real-time Monitoring + Ventilator & Support */
  }
        <div className="lg:col-span-5 space-y-5">
          {
    /* Real-time Monitoring */
  }
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
            <div className="flex items-center gap-2 mb-3.5">
              <Monitor className="w-5 h-5 text-teal-700" />
              <h2 className="text-base font-bold text-slate-900">Real-time Monitoring</h2>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              <div className="bg-rose-50/90 border border-rose-100 rounded-xl p-3 text-center">
                <Heart className="w-5 h-5 text-rose-500 mx-auto mb-1" />
                <div className="text-[11px] font-semibold text-slate-500">Avg HR</div>
                <div className="text-base font-extrabold text-slate-900">
                  {avgVitals.hr} <span className="text-[11px] font-medium text-slate-500">bpm</span>
                </div>
              </div>
              <div className="bg-blue-50/90 border border-blue-100 rounded-xl p-3 text-center">
                <Activity className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                <div className="text-[11px] font-semibold text-slate-500">Avg BP</div>
                <div className="text-base font-extrabold text-slate-900 leading-tight">
                  {avgVitals.sbp}/{avgVitals.dbp}
                </div>
                <div className="text-[10px] text-slate-500">mmHg</div>
              </div>
              <div className="bg-emerald-50/90 border border-emerald-100 rounded-xl p-3 text-center">
                <Wind className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <div className="text-[11px] font-semibold text-slate-500">SpO₂</div>
                <div className="text-base font-extrabold text-slate-900">{avgVitals.spo2}%</div>
              </div>
              <div className="bg-amber-50/90 border border-amber-100 rounded-xl p-3 text-center">
                <Thermometer className="w-5 h-5 text-amber-500 mx-auto mb-1" />
                <div className="text-[11px] font-semibold text-slate-500">Temp</div>
                <div className="text-base font-extrabold text-slate-900">{avgVitals.temp}°C</div>
              </div>
            </div>
          </div>

          {
    /* Ventilator & Support */
  }
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
            <div className="flex items-center gap-2 mb-3">
              <Wind className="w-5 h-5 text-teal-700" />
              <h2 className="text-base font-bold text-slate-900">Ventilator &amp; Support</h2>
            </div>

            <div className="divide-y divide-slate-100">
              {[
    { key: "vent", label: "On Ventilator", count: ventCount, icon: Activity, color: "text-blue-600" },
    { key: "o2", label: "Oxygen Support", count: o2Count, icon: Wind, color: "text-teal-600" },
    { key: "inotrope", label: "Inotropic Support", count: inotropeCount, icon: Droplets, color: "text-indigo-600" },
    { key: "crrt", label: "Dialysis (CRRT)", count: crrtCount, icon: Settings2, color: "text-purple-600" }
  ].map((row) => {
    const Icon = row.icon;
    const active = supportFilter === row.key;
    return <button
      key={row.key}
      type="button"
      onClick={() => setSupportFilter((prev) => prev === row.key ? "all" : row.key)}
      className={`w-full py-2.5 px-2 flex items-center justify-between rounded-xl transition-colors cursor-pointer ${active ? "bg-teal-50" : "hover:bg-slate-50"}`}
    >
                    <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                      <Icon className={`w-4 h-4 ${row.color}`} />
                      {row.label}
                    </span>
                    <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                      {row.count}
                    </span>
                  </button>;
  })}
            </div>
          </div>
        </div>
      </div>

      {
    /* Bottom 3 Cards */
  }
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {
    /* Resource Utilization */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center gap-2 mb-4">
            <Settings2 className="w-5 h-5 text-teal-700" />
            <h2 className="text-base font-bold text-slate-900">Resource Utilization</h2>
          </div>

          <div className="space-y-4">
            {[
    { label: "Ventilator Usage", pct: Math.min(100, Math.round(ventCount / 8 * 100)), color: "bg-blue-600" },
    { label: "Oxygen Support", pct: Math.min(100, Math.round(o2Count / 14 * 100)), color: "bg-emerald-500" },
    { label: "Monitor Usage", pct: 85, color: "bg-cyan-500" }
  ].map((item) => <div key={item.label} className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-700 w-32 shrink-0">{item.label}</span>
                <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }} />
                </div>
                <span className="text-xs font-bold text-slate-800 w-10 text-right">{item.pct}%</span>
              </div>)}
          </div>
        </div>

        {
    /* Today's Critical Care Activity */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-teal-700" />
            <h2 className="text-base font-bold text-slate-900">Today's Critical Care Activity</h2>
          </div>

          <div className="grid grid-cols-3 divide-x divide-slate-200 text-center my-auto">
            <div className="px-2">
              <ArrowUp className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
              <div className="text-xs font-semibold text-slate-500">Admissions</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-0.5">{admissionsToday}</div>
            </div>
            <div className="px-2">
              <ArrowDown className="w-5 h-5 text-blue-600 mx-auto mb-1" />
              <div className="text-xs font-semibold text-slate-500">Discharges</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-0.5">{dischargesToday}</div>
            </div>
            <div className="px-2">
              <Settings2 className="w-5 h-5 text-purple-600 mx-auto mb-1" />
              <div className="text-xs font-semibold text-slate-500">Procedures</div>
              <div className="text-2xl font-extrabold text-slate-900 mt-0.5">{proceduresToday}</div>
            </div>
          </div>
        </div>

        {
    /* Alerts & Notifications */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-teal-700" />
              <h2 className="text-base font-bold text-slate-900">Alerts &amp; Notifications</h2>
            </div>
            <button
    type="button"
    onClick={() => setShowAllPatientsModal(true)}
    className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 px-3 py-1 rounded-lg cursor-pointer"
  >
              View All
            </button>
          </div>

          <div className="space-y-2.5">
            {alerts.slice(0, 3).map((al, idx) => <button
    key={al.id}
    type="button"
    onClick={() => onSelectPatient(al.patientId)}
    className="w-full flex items-center justify-between gap-2 text-left py-1.5 hover:bg-slate-50 rounded-lg px-1 cursor-pointer"
  >
                <div className="flex items-center gap-2.5">
                  {idx === 0 ? <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" /> : idx === 1 ? <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> : <Info className="w-4 h-4 text-blue-500 shrink-0" />}
                  <span className="text-xs font-medium text-slate-700">
                    {al.message} – <strong className="text-slate-900">{al.patientName}</strong>
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0">{al.timeAgo}</span>
              </button>)}
          </div>
        </div>
      </div>

      {
    /* All Patients Modal */
  }
      {showAllPatientsModal && <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">All Critical Care Patients ({patients.length})</h3>
              <button type="button" onClick={() => setShowAllPatientsModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 max-h-[65vh] overflow-y-auto divide-y divide-slate-100">
              {patients.map((p) => <button
    key={p.id}
    type="button"
    onClick={() => {
      setShowAllPatientsModal(false);
      onSelectPatient(p.id);
    }}
    className="w-full py-3 px-2 flex items-center justify-between hover:bg-slate-50 rounded-xl cursor-pointer text-left"
  >
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full ${p.avatarBg} ${p.avatarText} text-xs font-bold flex items-center justify-center`}>
                      {p.initial}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{p.name} ({p.bed})</div>
                      <div className="text-xs text-slate-500">{p.diagnosis} · {p.ageDisplay}</div>
                    </div>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${p.status === "Critical" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>
                    {p.status}
                  </span>
                </button>)}
            </div>
          </div>
        </div>}
    </div>;
};
export {
  CriticalCareView
};
