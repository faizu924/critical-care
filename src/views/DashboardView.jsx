import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpFromLine,
  BedDouble,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Droplets,
  Heart,
  HeartPulse,
  Monitor,
  Plus,
  Stethoscope,
  Wind,
  X
} from "lucide-react";
import { UNIT_CAPACITIES } from "../data/mockData";
const UNIT_BADGE_STYLE = {
  ICU: "bg-blue-100 text-blue-700",
  HDU: "bg-teal-100 text-teal-700",
  CCU: "bg-purple-100 text-purple-700",
  NICU: "bg-amber-100 text-amber-700",
  PICU: "bg-sky-100 text-sky-700"
};
const UNIT_CARD_STYLE = {
  ICU: { bg: "bg-blue-50/90 border-blue-100 hover:border-blue-300", label: "text-blue-700" },
  HDU: { bg: "bg-emerald-50/90 border-emerald-100 hover:border-emerald-300", label: "text-emerald-700" },
  CCU: { bg: "bg-purple-50/90 border-purple-100 hover:border-purple-300", label: "text-purple-700" },
  NICU: { bg: "bg-amber-50/90 border-amber-100 hover:border-amber-300", label: "text-amber-700" },
  PICU: { bg: "bg-sky-50/90 border-sky-100 hover:border-sky-300", label: "text-sky-700" }
};
const DashboardView = ({
  patients,
  alerts,
  pendingTasks,
  admissionsToday,
  dischargesToday,
  proceduresToday,
  onSelectPatient,
  onOpenVitalsTrend,
  onOpenAdmitModal,
  onToggleTask,
  onAcknowledgeAlert
}) => {
  const [unitFilter, setUnitFilter] = useState("All");
  const [kpiFilter, setKpiFilter] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllAlertsModal, setShowAllAlertsModal] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const totalBeds = Object.values(UNIT_CAPACITIES).reduce((sum, u) => sum + u.total, 0);
  const occupiedCount = patients.length;
  const availableCount = Math.max(0, totalBeds - occupiedCount);
  const criticalCount = patients.filter((p) => p.status === "Critical").length;
  const ventilatorCount = patients.filter((p) => p.onVentilator).length;
  const invasiveCount = patients.filter((p) => p.onVentilator || p.onInotropes || p.onCRRT).length;
  const unitCounts = useMemo(() => {
    const counts = { ICU: 0, HDU: 0, CCU: 0, NICU: 0, PICU: 0 };
    patients.forEach((p) => {
      counts[p.unit] += 1;
    });
    return counts;
  }, [patients]);
  const filteredPatients = useMemo(() => {
    return patients.filter((p) => {
      if (unitFilter !== "All" && p.unit !== unitFilter) return false;
      if (kpiFilter === "critical" && p.status !== "Critical") return false;
      if (kpiFilter === "ventilator" && !p.onVentilator) return false;
      if (kpiFilter === "invasive" && !(p.onVentilator || p.onInotropes || p.onCRRT)) return false;
      return true;
    });
  }, [patients, unitFilter, kpiFilter]);
  useEffect(() => {
    setCurrentPage(1);
  }, [unitFilter, kpiFilter, patients.length]);
  const PATIENTS_PER_PAGE = 5;
  const totalPages = Math.max(1, Math.ceil(filteredPatients.length / PATIENTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPatients = useMemo(() => {
    const start = (safePage - 1) * PATIENTS_PER_PAGE;
    return filteredPatients.slice(start, start + PATIENTS_PER_PAGE);
  }, [filteredPatients, safePage]);
  const activeAlerts = alerts.filter((a) => !a.acknowledged);
  return <div className="space-y-4">
      {
    /* Header Row */
  }
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Critical Care Unit Dashboard
          </h1>
          <p className="text-sm text-slate-600 font-medium mt-0.5">
            ICU · HDU · CCU · NICU · PICU (Doctor View)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/90 shadow-xs text-sm font-semibold text-slate-700">
            <Calendar className="w-4 h-4 text-slate-500" />
            <span>26 Dec 2026, 10:24 AM</span>
          </div>

          <div className="relative">
            <select
    value={unitFilter}
    onChange={(e) => setUnitFilter(e.target.value)}
    className="appearance-none bg-white pl-3.5 pr-9 py-2 rounded-xl border border-slate-200/90 shadow-xs text-sm font-semibold text-slate-700 outline-none focus:border-teal-600 cursor-pointer"
  >
              <option value="All">All Units</option>
              <option value="ICU">ICU</option>
              <option value="HDU">HDU</option>
              <option value="CCU">CCU</option>
              <option value="NICU">NICU</option>
              <option value="PICU">PICU</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <button
    type="button"
    onClick={() => onOpenAdmitModal(unitFilter === "All" ? "ICU" : unitFilter)}
    className="flex items-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition-colors cursor-pointer"
  >
            <Plus className="w-4 h-4" />
            <span>Admit to ICU</span>
          </button>
        </div>
      </div>

      {
    /* 6 KPI Cards */
  }
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <button
    type="button"
    onClick={() => {
      setKpiFilter("none");
      setUnitFilter("All");
    }}
    className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3.5 text-left hover:shadow-md transition-all cursor-pointer"
  >
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <BedDouble className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Total Beds</div>
            <div className="text-2xl font-extrabold text-slate-900 leading-tight">{totalBeds}</div>
          </div>
        </button>

        <button
    type="button"
    onClick={() => setKpiFilter("none")}
    className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3.5 text-left hover:shadow-md transition-all cursor-pointer"
  >
          <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <BedDouble className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Occupied</div>
            <div className="text-2xl font-extrabold text-slate-900 leading-tight">{occupiedCount}</div>
          </div>
        </button>

        <button
    type="button"
    onClick={() => onOpenAdmitModal("ICU")}
    className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3.5 text-left hover:shadow-md transition-all cursor-pointer"
  >
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <BedDouble className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Available</div>
            <div className="text-2xl font-extrabold text-emerald-600 leading-tight">{availableCount}</div>
          </div>
        </button>

        <button
    type="button"
    onClick={() => setKpiFilter((prev) => prev === "critical" ? "none" : "critical")}
    className={`bg-white rounded-2xl p-4 border shadow-xs flex items-center gap-3.5 text-left hover:shadow-md transition-all cursor-pointer ${kpiFilter === "critical" ? "border-rose-400 ring-2 ring-rose-100" : "border-slate-200/80"}`}
  >
          <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Critical</div>
            <div className="text-2xl font-extrabold text-rose-600 leading-tight">{criticalCount}</div>
          </div>
        </button>

        <button
    type="button"
    onClick={() => setKpiFilter((prev) => prev === "ventilator" ? "none" : "ventilator")}
    className={`bg-white rounded-2xl p-4 border shadow-xs flex items-center gap-3.5 text-left hover:shadow-md transition-all cursor-pointer ${kpiFilter === "ventilator" ? "border-blue-400 ring-2 ring-blue-100" : "border-slate-200/80"}`}
  >
          <div className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
            <HeartPulse className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">On Ventilator</div>
            <div className="text-2xl font-extrabold text-slate-900 leading-tight">{ventilatorCount}</div>
          </div>
        </button>

        <button
    type="button"
    onClick={() => setKpiFilter((prev) => prev === "invasive" ? "none" : "invasive")}
    className={`bg-white rounded-2xl p-4 border shadow-xs flex items-center gap-3.5 text-left hover:shadow-md transition-all cursor-pointer ${kpiFilter === "invasive" ? "border-teal-400 ring-2 ring-teal-100" : "border-slate-200/80"}`}
  >
          <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Invasive Support</div>
            <div className="text-2xl font-extrabold text-slate-900 leading-tight">{invasiveCount}</div>
            <div className="text-[10px] font-medium text-slate-400 leading-tight">(Vent / Inotrope / RRT)</div>
          </div>
        </button>
      </div>

      {
    /* Main Content Grid */
  }
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {
    /* Left: Current Patients Table */
  }
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
            <div className="flex items-center gap-2.5">
              <BedDouble className="w-5 h-5 text-teal-700" />
              <h2 className="text-lg font-bold text-slate-900">
                Current Patients ({filteredPatients.length})
              </h2>
              {kpiFilter !== "none" && <button
    type="button"
    onClick={() => setKpiFilter("none")}
    className="text-xs font-semibold bg-teal-50 text-teal-700 px-2.5 py-0.5 rounded-full flex items-center gap-1 hover:bg-teal-100 cursor-pointer"
  >
                  Filter: {kpiFilter} <X className="w-3 h-3" />
                </button>}
            </div>

            {
    /* Unit Filter Pills */
  }
            <div className="flex flex-wrap items-center gap-1.5">
              <button
    type="button"
    onClick={() => setUnitFilter("All")}
    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${unitFilter === "All" ? "bg-teal-700 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
  >
                All ({patients.length})
              </button>
              {["ICU", "HDU", "CCU", "NICU", "PICU"].map((u) => <button
    key={u}
    type="button"
    onClick={() => setUnitFilter(u)}
    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${unitFilter === u ? "bg-teal-700 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
  >
                  {u} ({unitCounts[u]})
                </button>)}
            </div>
          </div>

          <div className="overflow-x-auto flex-1 min-h-[290px]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 text-xs font-bold text-slate-500">
                  <th className="py-2.5 px-2">Bed</th>
                  <th className="py-2.5 px-2">Patient Name</th>
                  <th className="py-2.5 px-2">Age / Gender</th>
                  <th className="py-2.5 px-2">Unit</th>
                  <th className="py-2.5 px-2">Diagnosis</th>
                  <th className="py-2.5 px-2">Vitals (Last 15 min)</th>
                  <th className="py-2.5 px-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {paginatedPatients.length === 0 ? <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-500">
                      No patients match the selected filter.
                    </td>
                  </tr> : paginatedPatients.map((p) => <tr
    key={p.id}
    onClick={() => onSelectPatient(p.id)}
    className="hover:bg-slate-50/90 transition-colors group cursor-pointer"
  >
                      <td className="py-2.5 px-2 font-semibold text-slate-700 whitespace-nowrap">{p.bed}</td>
                      <td className="py-2.5 px-2 whitespace-nowrap">
                        <button
    type="button"
    onClick={() => onSelectPatient(p.id)}
    className="flex items-center gap-2.5 font-bold text-slate-900 hover:text-teal-700 cursor-pointer text-left"
  >
                          <span
    className={`w-7 h-7 rounded-full ${p.avatarBg} ${p.avatarText} text-xs font-bold flex items-center justify-center shrink-0`}
  >
                            {p.initial}
                          </span>
                          <span>{p.name}</span>
                        </button>
                      </td>
                      <td className="py-3 px-2 text-slate-600 whitespace-nowrap">{p.ageDisplay}</td>
                      <td className="py-3 px-2 whitespace-nowrap">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${UNIT_BADGE_STYLE[p.unit]}`}>
                          {p.unit}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-slate-700 font-medium">{p.diagnosis}</td>
                      <td className="py-3 px-2 whitespace-nowrap">
                        <div className="flex items-center gap-3 text-xs font-semibold text-slate-700">
                          <span className="flex items-center gap-1" title="Heart Rate">
                            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/20" />
                            {p.vitals.hr}
                          </span>
                          <span className="flex items-center gap-1" title="Blood Pressure">
                            <Monitor className="w-3.5 h-3.5 text-blue-600" />
                            {p.vitals.sbp}/{p.vitals.dbp}
                          </span>
                          <span className="flex items-center gap-1" title="SpO2">
                            <Wind className="w-3.5 h-3.5 text-teal-600" />
                            {p.vitals.spo2}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-2 whitespace-nowrap text-right">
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

          {
    /* Pagination Footer */
  }
          {filteredPatients.length > 0 && <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-medium text-slate-500">
                Showing{" "}
                <span className="font-bold text-slate-800">
                  {(safePage - 1) * PATIENTS_PER_PAGE + 1}–
                  {Math.min(safePage * PATIENTS_PER_PAGE, filteredPatients.length)}
                </span>{" "}
                of <span className="font-bold text-slate-800">{filteredPatients.length}</span> patients
              </div>

              <div className="flex items-center gap-1.5">
                <button
    type="button"
    disabled={safePage === 1}
    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
    className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
    title="Previous page"
  >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => <button
    key={pageNum}
    type="button"
    onClick={() => setCurrentPage(pageNum)}
    className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors cursor-pointer ${safePage === pageNum ? "bg-teal-700 text-white shadow-xs" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
  >
                    {pageNum}
                  </button>)}

                <button
    type="button"
    disabled={safePage === totalPages}
    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
    className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
    title="Next page"
  >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>}
        </div>

        {
    /* Right Column: Critical Alerts & Unit-wise Bed Status */
  }
        <div className="lg:col-span-4 flex flex-col gap-4">
          {
    /* Critical Alerts */
  }
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Critical Alerts ({activeAlerts.length})
                </h2>
              </div>
              <button
    type="button"
    onClick={() => setShowAllAlertsModal(true)}
    className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-lg transition-colors cursor-pointer"
  >
                View All
              </button>
            </div>

            <div className="space-y-2.5">
              {activeAlerts.length === 0 ? <div className="text-sm text-emerald-700 bg-emerald-50 rounded-xl p-3 font-medium text-center">
                  All critical alerts acknowledged.
                </div> : activeAlerts.slice(0, 3).map((al) => <button
    key={al.id}
    type="button"
    onClick={() => onSelectPatient(al.patientId)}
    className={`w-full text-left p-3 rounded-xl border transition-all hover:shadow-xs cursor-pointer flex items-start justify-between gap-2 ${al.severity === "high" ? "bg-rose-50/80 border-rose-200/70" : "bg-amber-50/80 border-amber-200/70"}`}
  >
                    <div className="flex items-start gap-2.5">
                      <span
    className={`w-3 h-3 rounded-full mt-1 shrink-0 ${al.severity === "high" ? "bg-rose-600" : "bg-amber-500"}`}
  />
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          {al.bed} – {al.patientName}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">{al.message}</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-slate-500 shrink-0">{al.timeAgo}</span>
                  </button>)}
            </div>
          </div>

          {
    /* Unit-wise Bed Status */
  }
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 flex-1 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BedDouble className="w-5 h-5 text-teal-700" />
                <h2 className="text-base font-bold text-slate-900">Unit-wise Bed Status</h2>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                {occupiedCount}/{totalBeds} Beds
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {["ICU", "HDU", "CCU", "NICU", "PICU"].map((u) => {
    const isSelected = unitFilter === u;
    const total = UNIT_CAPACITIES[u].total;
    const pct = Math.min(100, Math.round(unitCounts[u] / total * 100));
    return <button
      key={u}
      type="button"
      onClick={() => setUnitFilter((prev) => prev === u ? "All" : u)}
      className={`w-full h-[112px] min-w-0 rounded-xl p-2 border-2 text-center transition-colors cursor-pointer flex flex-col items-center justify-between ${UNIT_CARD_STYLE[u].bg} ${isSelected ? "border-teal-600 shadow-xs" : "border-transparent hover:border-slate-300"}`}
    >
                    <div className={`text-xs font-bold ${UNIT_CARD_STYLE[u].label}`}>{u}</div>
                    <div className="text-lg font-extrabold text-slate-900 my-1">
                      {unitCounts[u]}
                      <span className="text-xs font-semibold text-slate-500">/{total}</span>
                    </div>
                    <div className="w-full space-y-1">
                      <div className="w-full h-1.5 rounded-full bg-white/80 overflow-hidden">
                        <div
      className="h-full rounded-full"
      style={{ width: `${pct}%`, backgroundColor: UNIT_CAPACITIES[u].color }}
    />
                      </div>
                      <div className="text-[10px] font-semibold text-slate-500 whitespace-nowrap">{pct}%</div>
                    </div>
                  </button>;
  })}
            </div>

            <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="font-semibold text-slate-600">
                <strong className="text-emerald-700">{availableCount} Open:</strong>{" "}
                {Math.max(0, UNIT_CAPACITIES.ICU.total - unitCounts.ICU)} ICU ·{" "}
                {Math.max(0, UNIT_CAPACITIES.HDU.total - unitCounts.HDU)} HDU ·{" "}
                {Math.max(0, UNIT_CAPACITIES.NICU.total - unitCounts.NICU)} NICU
              </span>
              <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 font-bold">
                2 Step-Down Ready
              </span>
            </div>
          </div>
        </div>
      </div>

      {
    /* Bottom Row: Today's Activities & Pending Tasks */
  }
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {
    /* Today's Activities */
  }
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-teal-700" />
              <h2 className="text-base font-bold text-slate-900">Today's Activities</h2>
            </div>
            {selectedActivity && <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">
                {selectedActivity}
              </span>}
          </div>

          <div className="divide-y divide-slate-100">
            {[
    { label: "Admissions", count: admissionsToday, icon: ArrowDownToLine, color: "text-teal-600", detail: "Mr. Arun Kumar, Ms. Divya Prakash, Mr. Vinoth K" },
    { label: "Discharges", count: dischargesToday, icon: ArrowUpFromLine, color: "text-blue-600", detail: "2 patients stepped down to General Ward" },
    { label: "Procedures", count: proceduresToday, icon: Stethoscope, color: "text-amber-600", detail: "Central line, Arterial line, Intubation, Bronchoscopy" },
    { label: "RRT / Code Blue", count: 0, icon: Activity, color: "text-rose-600", detail: "No emergency RRT or Code Blue events today" }
  ].map((item) => {
    const Icon = item.icon;
    return <button
      key={item.label}
      type="button"
      onClick={() => setSelectedActivity(item.detail)}
      className="w-full py-2.5 px-2 flex items-center justify-between hover:bg-slate-50 rounded-xl transition-colors cursor-pointer text-left"
    >
                  <span className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                    <Icon className={`w-4 h-4 ${item.color}`} />
                    {item.label}
                  </span>
                  <div className="flex items-center gap-8">
                    <span className="text-slate-400 font-bold">:</span>
                    <span className="text-base font-extrabold text-slate-900 w-6 text-right">{item.count}</span>
                  </div>
                </button>;
  })}
          </div>
        </div>

        {
    /* Pending Tasks */
  }
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-teal-700" />
              <h2 className="text-base font-bold text-slate-900">Pending Tasks</h2>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {pendingTasks.filter((t) => t.completed).length}/{pendingTasks.length} Done
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {pendingTasks.map((task) => <div
    key={task.id}
    className="py-2.5 px-2 flex items-center justify-between hover:bg-slate-50 rounded-xl transition-colors"
  >
                <label className="flex items-center gap-3 cursor-pointer flex-1">
                  <button
    type="button"
    onClick={() => onToggleTask(task.id)}
    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${task.completed ? "bg-teal-600 border-teal-600 text-white" : "border-blue-400 bg-white hover:bg-blue-50"}`}
  >
                    {task.completed && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <span
    className={`text-sm font-medium ${task.completed ? "line-through text-slate-400" : "text-slate-800"}`}
  >
                    {task.label}
                  </span>
                </label>
                <button
    type="button"
    onClick={() => setSelectedTask(task)}
    className="text-xs font-semibold text-teal-700 hover:underline cursor-pointer shrink-0 ml-2"
  >
                  Details
                </button>
              </div>)}
          </div>
          {selectedTask && <div className="mt-3 p-2.5 rounded-xl bg-teal-50/70 border border-teal-200/70 text-xs text-teal-900 flex items-center justify-between">
              <span>
                <strong>{selectedTask.label}:</strong> {selectedTask.details}
              </span>
              <button
    type="button"
    onClick={() => setSelectedTask(null)}
    className="text-teal-700 hover:text-teal-900 ml-2 cursor-pointer"
  >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>}
        </div>
      </div>

      {
    /* All Alerts Modal */
  }
      {showAllAlertsModal && <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                <h3 className="font-bold text-slate-900">All Critical Alerts</h3>
              </div>
              <button type="button" onClick={() => setShowAllAlertsModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3 max-h-96 overflow-y-auto">
              {alerts.map((al) => <div
    key={al.id}
    className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${al.acknowledged ? "bg-slate-50 border-slate-200 opacity-60" : al.severity === "high" ? "bg-rose-50 border-rose-200" : "bg-amber-50 border-amber-200"}`}
  >
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {al.bed} – {al.patientName}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      {al.message} · {al.timeAgo}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
    type="button"
    onClick={() => {
      setShowAllAlertsModal(false);
      onSelectPatient(al.patientId);
    }}
    className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
  >
                      Open Chart
                    </button>
                    {!al.acknowledged && <button
    type="button"
    onClick={() => onAcknowledgeAlert(al.id)}
    className="px-2.5 py-1 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 cursor-pointer"
  >
                        Ack
                      </button>}
                  </div>
                </div>)}
            </div>
          </div>
        </div>}
    </div>;
};
export {
  DashboardView
};
