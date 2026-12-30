import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardList,
  Dumbbell,
  Heart,
  Layers,
  Pill,
  Plus,
  Stethoscope,
  User,
  X
} from "lucide-react";
const CATEGORIES = [
  { name: "All Treatments", icon: Layers },
  { name: "Medication", icon: Pill },
  { name: "Procedure", icon: Stethoscope },
  { name: "Therapy", icon: Dumbbell },
  { name: "Monitoring", icon: Activity },
  { name: "Rehabilitation", icon: Heart }
];
const TreatmentView = ({
  treatments,
  schedule,
  followUps,
  onOpenNewTreatment,
  onSelectPatient,
  onToggleScheduleItem,
  onUpdateTreatmentProgress
}) => {
  const [selectedCategory, setSelectedCategory] = useState("All Treatments");
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");
  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const [showAllSchedule, setShowAllSchedule] = useState(false);
  const categoryCounts = useMemo(() => {
    const map = {
      "All Treatments": treatments.length,
      Medication: 0,
      Procedure: 0,
      Therapy: 0,
      Monitoring: 0,
      Rehabilitation: 0
    };
    treatments.forEach((t) => {
      map[t.category] = (map[t.category] || 0) + 1;
    });
    return map;
  }, [treatments]);
  const filteredTreatments = useMemo(() => {
    return treatments.filter((t) => {
      if (selectedCategory !== "All Treatments" && t.category !== selectedCategory) return false;
      if (departmentFilter !== "All Departments" && t.department !== departmentFilter) return false;
      return true;
    });
  }, [treatments, selectedCategory, departmentFilter]);
  const ongoingCount = treatments.filter((t) => t.status === "Ongoing").length;
  const completedCount = treatments.filter((t) => t.status === "Completed").length + schedule.filter((s) => s.completed).length;
  const reviewCount = treatments.filter((t) => t.status === "Due for Review").length;
  return <div className="space-y-5">
      {
    /* Header */
  }
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Treatment</h1>
          <span className="text-xs font-semibold text-blue-700">
            Treatment &gt; Treatment Management
          </span>
        </div>

        <button
    type="button"
    onClick={onOpenNewTreatment}
    className="flex items-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
  >
          <Plus className="w-4 h-4" />
          <span>New Treatment</span>
        </button>
      </div>

      {
    /* 5 KPI Cards */
  }
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <ClipboardList className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Active Treatments</div>
            <div className="text-2xl font-extrabold text-slate-900">{treatments.length + 30}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-sky-50 text-blue-700 flex items-center justify-center shrink-0">
            <BedDouble className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Under Treatment</div>
            <div className="text-2xl font-extrabold text-slate-900">{ongoingCount + 23}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Completed Today</div>
            <div className="text-2xl font-extrabold text-slate-900">{completedCount + 4}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Scheduled</div>
            <div className="text-2xl font-extrabold text-slate-900">{schedule.length + 8}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">Due for Review</div>
            <div className="text-2xl font-extrabold text-slate-900">{reviewCount + 3}</div>
          </div>
        </div>
      </div>

      {
    /* Middle Row: Treatment Categories + Ongoing Treatments Table */
  }
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {
    /* Left: Treatment Categories */
  }
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center gap-2 mb-3.5">
            <Layers className="w-5 h-5 text-teal-700" />
            <h2 className="text-base font-bold text-slate-900">Treatment Categories</h2>
          </div>

          <div className="space-y-1.5">
            {CATEGORIES.map((cat) => {
    const Icon = cat.icon;
    const isActive = selectedCategory === cat.name;
    return <button
      key={cat.name}
      type="button"
      onClick={() => setSelectedCategory(cat.name)}
      className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-sm font-semibold transition-colors cursor-pointer ${isActive ? "bg-emerald-50 text-teal-900 border border-emerald-200" : "text-slate-700 hover:bg-slate-50"}`}
    >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? "text-teal-700" : "text-slate-500"}`} />
                    {cat.name}
                  </span>
                  <span className="font-bold text-slate-800">{categoryCounts[cat.name]}</span>
                </button>;
  })}
          </div>
        </div>

        {
    /* Right: Ongoing Treatments Table */
  }
        <div className="lg:col-span-9 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <BedDouble className="w-5 h-5 text-teal-700" />
              <h2 className="text-base font-bold text-slate-900">
                Ongoing Treatments ({filteredTreatments.length})
              </h2>
            </div>

            <select
    value={departmentFilter}
    onChange={(e) => setDepartmentFilter(e.target.value)}
    className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none focus:border-teal-600 cursor-pointer"
  >
              <option value="All Departments">All Departments</option>
              <option value="Critical Care">Critical Care</option>
              <option value="General Surgery">General Surgery</option>
              <option value="ICU">ICU</option>
              <option value="Pulmonology">Pulmonology</option>
              <option value="Rehabilitation">Rehabilitation</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 text-xs font-bold text-slate-500 bg-slate-50/70">
                  <th className="py-2.5 px-2">Patient</th>
                  <th className="py-2.5 px-2">Treatment</th>
                  <th className="py-2.5 px-2">Department</th>
                  <th className="py-2.5 px-2">Start Date</th>
                  <th className="py-2.5 px-2">Duration</th>
                  <th className="py-2.5 px-2">Progress</th>
                  <th className="py-2.5 px-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredTreatments.map((tr) => <tr
    key={tr.id}
    onClick={() => setSelectedTreatment(tr)}
    className="hover:bg-slate-50 cursor-pointer transition-colors"
  >
                    <td className="py-3 px-2 font-bold text-slate-900 flex items-center gap-2.5 whitespace-nowrap">
                      <span className={`w-7 h-7 rounded-full ${tr.avatarBg} text-xs font-bold flex items-center justify-center shrink-0`}>
                        {tr.initial}
                      </span>
                      <span>{tr.patientName}</span>
                    </td>
                    <td className="py-3 px-2 font-medium text-slate-700">{tr.treatment}</td>
                    <td className="py-3 px-2 text-slate-600">{tr.department}</td>
                    <td className="py-3 px-2 text-slate-600 whitespace-nowrap">{tr.startDate}</td>
                    <td className="py-3 px-2 text-slate-600 whitespace-nowrap">{tr.duration}</td>
                    <td className="py-3 px-2 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
    className={`h-full rounded-full ${tr.progress >= 70 ? "bg-emerald-500" : "bg-blue-500"}`}
    style={{ width: `${tr.progress}%` }}
  />
                        </div>
                        <span className="text-xs font-bold text-slate-700">{tr.progress}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-right whitespace-nowrap">
                      <span
    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${tr.status === "Ongoing" ? "bg-emerald-100 text-emerald-700" : tr.status === "Completed" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"}`}
  >
                        {tr.status}
                      </span>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {
    /* Bottom 3 Cards */
  }
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {
    /* Treatment Schedule (Today) */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-700" />
              <h3 className="text-base font-bold text-slate-900">Treatment Schedule (Today)</h3>
            </div>
            <button
    type="button"
    onClick={() => setShowAllSchedule(true)}
    className="text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-lg cursor-pointer"
  >
              View All
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {schedule.map((item) => <div key={item.id} className="py-2.5 flex items-center gap-3 text-xs">
                <span className="px-2 py-0.5 rounded-md bg-slate-100 font-bold text-slate-700 w-18 text-center shrink-0">
                  {item.time}
                </span>
                <button
    type="button"
    onClick={() => onToggleScheduleItem(item.id)}
    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-colors ${item.completed ? "bg-emerald-600 text-white" : "border-2 border-slate-300 bg-white"}`}
  >
                  {item.completed && <Check className="w-3 h-3" />}
                </button>
                <button
    type="button"
    onClick={() => onSelectPatient(item.patientId)}
    className="text-left hover:underline cursor-pointer"
  >
                  <strong className="text-slate-900">{item.treatment}</strong>{" "}
                  <span className="text-slate-500">– {item.patientName}</span>
                </button>
              </div>)}
          </div>
        </div>

        {
    /* Treatment Outcomes (Last 7 Days) */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-teal-700" />
            <h3 className="text-base font-bold text-slate-900">Treatment Outcomes (Last 7 Days)</h3>
          </div>

          <div className="flex items-center justify-around gap-4">
            {
    /* Donut SVG */
  }
            <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
              <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="46" stroke="#e2e8f0" strokeWidth="14" fill="none" />
                <circle
    cx="60"
    cy="60"
    r="46"
    stroke="#10b981"
    strokeWidth="14"
    strokeDasharray={2 * Math.PI * 46}
    strokeDashoffset={2 * Math.PI * 46 * 0.22}
    fill="none"
  />
                <circle
    cx="60"
    cy="60"
    r="46"
    stroke="#3b82f6"
    strokeWidth="14"
    strokeDasharray={`${2 * Math.PI * 46 * 0.16} ${2 * Math.PI * 46}`}
    strokeDashoffset={-2 * Math.PI * 46 * 0.78}
    fill="none"
  />
              </svg>
              <div className="absolute text-center">
                <div className="text-xl font-extrabold text-slate-900">92%</div>
                <div className="text-[11px] font-semibold text-slate-500">Success Rate</div>
              </div>
            </div>

            <div className="space-y-2 text-xs flex-1">
              {[
    { label: "Completed", value: 42, color: "bg-emerald-500" },
    { label: "Improving", value: 8, color: "bg-blue-500" },
    { label: "No Change", value: 2, color: "bg-amber-400" },
    { label: "Needs Review", value: 1, color: "bg-rose-500" }
  ].map((row) => <div key={row.label} className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-semibold text-slate-700">
                    <span className={`w-2.5 h-2.5 rounded-xs ${row.color}`} />
                    {row.label}
                  </span>
                  <span className="font-bold text-slate-900">{row.value}</span>
                </div>)}
            </div>
          </div>
        </div>

        {
    /* Follow-ups & Reviews */
  }
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-teal-700" />
              <h3 className="text-base font-bold text-slate-900">Follow-ups &amp; Reviews</h3>
            </div>
            <span className="text-xs font-semibold text-slate-500">{followUps.length} Upcoming</span>
          </div>

          <div className="divide-y divide-slate-100">
            {followUps.map((fu) => <button
    key={fu.id}
    type="button"
    onClick={() => onSelectPatient(fu.patientId)}
    className="w-full py-3 flex items-center justify-between hover:bg-slate-50 rounded-xl px-1 cursor-pointer text-left text-xs"
  >
                <span className="flex items-center gap-2.5 font-bold text-slate-900">
                  <User className="w-4 h-4 text-blue-600" />
                  {fu.patientName}
                </span>
                <span className="text-slate-500 font-medium">– {fu.label}</span>
              </button>)}
          </div>
        </div>
      </div>

      {
    /* Treatment Detail / Update Modal */
  }
      {selectedTreatment && <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">{selectedTreatment.treatment}</h3>
              <button type="button" onClick={() => setSelectedTreatment(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-sm">
              <div>
                <div className="font-bold text-slate-900">{selectedTreatment.patientName}</div>
                <div className="text-xs text-slate-500">
                  {selectedTreatment.department} · Started {selectedTreatment.startDate} ({selectedTreatment.duration})
                </div>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/70 text-xs text-slate-700">
                <strong>Protocol Notes:</strong> {selectedTreatment.notes}
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
                  <span>Update Progress</span>
                  <span>{selectedTreatment.progress}%</span>
                </div>
                <input
    type="range"
    min={0}
    max={100}
    step={5}
    value={selectedTreatment.progress}
    onChange={(e) => {
      const val = Number(e.target.value);
      onUpdateTreatmentProgress(selectedTreatment.id, val);
      setSelectedTreatment({ ...selectedTreatment, progress: val });
    }}
    className="w-full accent-teal-700 cursor-pointer"
  />
              </div>

              <div className="flex justify-end gap-2">
                <button
    type="button"
    onClick={() => {
      const pid = selectedTreatment.patientId;
      setSelectedTreatment(null);
      onSelectPatient(pid);
    }}
    className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold cursor-pointer"
  >
                  Open Patient Chart
                </button>
              </div>
            </div>
          </div>
        </div>}

      {
    /* Schedule Modal */
  }
      {showAllSchedule && <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Full Treatment Schedule</h3>
              <button type="button" onClick={() => setShowAllSchedule(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 divide-y divide-slate-100">
              {schedule.map((item) => <div key={item.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-900">{item.time} — {item.treatment}</div>
                    <div className="text-slate-500">{item.patientName}</div>
                  </div>
                  <button
    type="button"
    onClick={() => onToggleScheduleItem(item.id)}
    className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${item.completed ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"}`}
  >
                    {item.completed ? "Completed" : "Mark Done"}
                  </button>
                </div>)}
            </div>
          </div>
        </div>}
    </div>;
};
export {
  TreatmentView
};
