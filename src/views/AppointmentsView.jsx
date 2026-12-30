import { useMemo, useState } from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
  User,
  X
} from "lucide-react";
const CALENDAR_EVENTS = {
  2: "Consultation",
  3: "Surgery",
  5: "Follow-up",
  7: "Follow-up",
  8: "Follow-up",
  11: "Follow-up",
  12: "Follow-up",
  14: "Consultation",
  17: "Consultation",
  19: "Consultation",
  20: "Consultation",
  22: "Consultation",
  23: "Surgery",
  24: "Surgery",
  25: "Procedure",
  29: "Surgery",
  30: "Surgery"
};
const RING_CLASSES = {
  Consultation: "border-2 border-cyan-500 text-slate-800",
  Surgery: "border-2 border-rose-500 text-slate-800",
  Procedure: "border-2 border-amber-400 text-slate-800",
  "Follow-up": "border-2 border-emerald-500 text-slate-800"
};
const AppointmentsView = ({
  appointments,
  onSelectPatient,
  onUpdateAppointmentStatus,
  onRescheduleAppointments
}) => {
  const [uhidQuery, setUhidQuery] = useState("");
  const [nameQuery, setNameQuery] = useState("");
  const [unitFilter, setUnitFilter] = useState("All");
  const [doctorFilter, setDoctorFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedDate, setSelectedDate] = useState(26);
  const [activeTab, setActiveTab] = useState("All Appointments");
  const [deptFilter, setDeptFilter] = useState("Medical & Surgical Oncology");
  const [timeSlotFilter, setTimeSlotFilter] = useState("All");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [rescheduleAfterTime, setRescheduleAfterTime] = useState("00:00");
  const [fromDept, setFromDept] = useState("");
  const [fromDoctor, setFromDoctor] = useState("");
  const [fromDate, setFromDate] = useState("2026-12-28");
  const [fromSlot, setFromSlot] = useState("");
  const [toDept, setToDept] = useState("");
  const [toDoctor, setToDoctor] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedTargetSlot, setSelectedTargetSlot] = useState("10:00 AM \u2013 11:00 AM");
  const [loadedRescheduleIds, setLoadedRescheduleIds] = useState([]);
  const [selectedRescheduleIds, setSelectedRescheduleIds] = useState([]);
  const [rescheduleBanner, setRescheduleBanner] = useState(null);
  const [lastMovedIds, setLastMovedIds] = useState([]);
  const [slotFreeCounts, setSlotFreeCounts] = useState({
    "09:00 AM \u2013 10:00 AM": 4,
    "10:00 AM \u2013 11:00 AM": 2,
    "11:00 AM \u2013 12:00 PM": 4,
    "12:00 PM \u2013 01:00 PM": 4,
    "01:00 PM \u2013 02:00 PM": 4,
    "02:00 PM \u2013 03:00 PM": 4,
    "03:00 PM \u2013 04:00 PM": 4,
    "04:00 PM \u2013 05:00 PM": 4
  });
  const DEPT_DOCTORS = {
    Cardiology: ["Dr. Arvind N.", "Dr. Kumar"],
    "Medical Oncology": ["Dr. Meenakshi R."],
    "Critical Care": ["Dr. Smith", "Dr. Lakshmi S."]
  };
  const TARGET_SLOTS = [
    { label: "09:00 AM \u2013 10:00 AM", free: slotFreeCounts["09:00 AM \u2013 10:00 AM"] ?? 4 },
    { label: "10:00 AM \u2013 11:00 AM", free: slotFreeCounts["10:00 AM \u2013 11:00 AM"] ?? 2 },
    { label: "11:00 AM \u2013 12:00 PM", free: slotFreeCounts["11:00 AM \u2013 12:00 PM"] ?? 4 },
    { label: "12:00 PM \u2013 01:00 PM", free: slotFreeCounts["12:00 PM \u2013 01:00 PM"] ?? 4 },
    { label: "01:00 PM \u2013 02:00 PM", free: slotFreeCounts["01:00 PM \u2013 02:00 PM"] ?? 4 },
    { label: "02:00 PM \u2013 03:00 PM", free: slotFreeCounts["02:00 PM \u2013 03:00 PM"] ?? 4 },
    { label: "03:00 PM \u2013 04:00 PM", free: slotFreeCounts["03:00 PM \u2013 04:00 PM"] ?? 4 },
    { label: "04:00 PM \u2013 05:00 PM", free: slotFreeCounts["04:00 PM \u2013 05:00 PM"] ?? 4 }
  ];
  const loadedReschedulePatients = useMemo(
    () => appointments.filter((a) => loadedRescheduleIds.includes(a.id)),
    [appointments, loadedRescheduleIds]
  );
  const allRescheduleSelected = loadedReschedulePatients.length > 0 && selectedRescheduleIds.length === loadedReschedulePatients.length;
  const handleLoadPatients = () => {
    const matching = appointments.filter(
      (a) => fromDoctor && fromDoctor !== "All" ? a.doctor === fromDoctor : true
    );
    const list = (matching.length > 0 ? matching : appointments).slice(0, 3).map((a) => a.id);
    setLoadedRescheduleIds(list);
    setSelectedRescheduleIds([]);
    setRescheduleBanner(null);
  };
  const handleToggleRescheduleSelect = (id) => {
    setSelectedRescheduleIds(
      (prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };
  const handleExecuteReschedule = () => {
    const idsToMove = selectedRescheduleIds.length > 0 ? selectedRescheduleIds : loadedRescheduleIds.slice(0, 1);
    if (idsToMove.length === 0) return;
    const targetStartTime = selectedTargetSlot.split(" \u2013 ")[0] || "10:00 AM";
    const targetDoc = toDoctor || "Dr. Smith";
    const targetDept = toDept || "Critical Care";
    const targetDateStr = toDate || "2026-12-29";
    onRescheduleAppointments(idsToMove, {
      doctor: targetDoc,
      department: targetDept,
      dateStr: targetDateStr,
      time: targetStartTime,
      slotLabel: selectedTargetSlot
    });
    setSlotFreeCounts((prev) => ({
      ...prev,
      [selectedTargetSlot]: Math.max(0, (prev[selectedTargetSlot] ?? 4) - idsToMove.length)
    }));
    setLoadedRescheduleIds((prev) => prev.filter((id) => !idsToMove.includes(id)));
    setLastMovedIds(idsToMove);
    setRescheduleBanner(
      `Moved ${idsToMove.length} patient(s) to ${targetDoc} on ${targetDateStr} (${selectedTargetSlot}).`
    );
    setSelectedRescheduleIds([]);
  };
  const filteredAppointments = useMemo(() => {
    return appointments.filter((ap) => {
      if (uhidQuery.trim() && !ap.uhid.toLowerCase().includes(uhidQuery.toLowerCase())) return false;
      if (nameQuery.trim() && !ap.patientName.toLowerCase().includes(nameQuery.toLowerCase())) return false;
      if (unitFilter !== "All" && ap.unit !== unitFilter) return false;
      if (doctorFilter !== "All" && ap.doctor !== doctorFilter) return false;
      if (typeFilter !== "All" && ap.type !== typeFilter) return false;
      if (activeTab === "Out Patients" && ap.patientCategory !== "Out Patients") return false;
      if (activeTab === "In Patients" && ap.patientCategory !== "In Patients") return false;
      if (activeTab === "Emergency" && ap.patientCategory !== "Emergency") return false;
      if (activeTab === "Reschedule" && ap.status !== "Rescheduled") return false;
      if (timeSlotFilter === "Morning" && !ap.time.includes("09:")) return false;
      if (timeSlotFilter === "Late Morning" && !ap.time.includes("10:")) return false;
      return true;
    });
  }, [appointments, uhidQuery, nameQuery, unitFilter, doctorFilter, typeFilter, activeTab, timeSlotFilter]);
  const handleReset = () => {
    setUhidQuery("");
    setNameQuery("");
    setUnitFilter("All");
    setDoctorFilter("All");
    setTypeFilter("All");
    setActiveTab("All Appointments");
    setTimeSlotFilter("All");
    setSelectedDate(26);
  };
  const calendarDays = [
    { day: 1, inMonth: true, offset: 2 },
    ...Array.from({ length: 30 }, (_, i) => ({ day: i + 2, inMonth: true, offset: 0 })),
    { day: 1, inMonth: false, offset: 0 },
    { day: 2, inMonth: false, offset: 0 },
    { day: 3, inMonth: false, offset: 0 },
    { day: 4, inMonth: false, offset: 0 }
  ];
  const statusBadge = (status) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-100 text-emerald-700";
      case "In Progress":
        return "bg-sky-100 text-sky-700";
      case "Scheduled":
        return "bg-blue-100 text-blue-700";
      case "Rescheduled":
        return "bg-rose-100 text-rose-700";
    }
  };
  return <div className="space-y-5">
      {
    /* Header */
  }
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Critical Care – Appointments
        </h1>
        <span className="text-slate-300">|</span>
        <span className="text-xs font-semibold text-blue-700">
          Critical Care &gt; Appointments
        </span>
      </div>

      {
    /* Top Row: Search Details + Calendar */
  }
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {
    /* Search Details */
  }
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
          <div className="flex items-center gap-2 mb-4">
            <Search className="w-4 h-4 text-slate-700" />
            <h2 className="text-base font-bold text-slate-900">Search Details</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-3">
              <input
    type="text"
    value={uhidQuery}
    onChange={(e) => setUhidQuery(e.target.value)}
    placeholder="UHID (e.g., 123456-000001)"
    className="w-full px-3.5 py-2 rounded-xl bg-slate-100/80 border border-slate-200/80 text-sm outline-none focus:bg-white focus:border-teal-600"
  />
              <input
    type="text"
    value={nameQuery}
    onChange={(e) => setNameQuery(e.target.value)}
    placeholder="Patient Name"
    className="w-full px-3.5 py-2 rounded-xl bg-slate-100/80 border border-slate-200/80 text-sm outline-none focus:bg-white focus:border-teal-600"
  />
              <div className="grid grid-cols-3 gap-2">
                <select className="px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none">
                  <option>2026</option>
                </select>
                <select className="px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none">
                  <option>December</option>
                </select>
                <select
    value={selectedDate}
    onChange={(e) => setSelectedDate(Number(e.target.value))}
    className="px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none"
  >
                  <option value={26}>26</option>
                  <option value={25}>25</option>
                  <option value={27}>27</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">Unit / Department</label>
                <select
    value={unitFilter}
    onChange={(e) => setUnitFilter(e.target.value)}
    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-sm font-medium bg-white outline-none focus:border-teal-600"
  >
                  <option value="All">All Critical Care Units</option>
                  <option value="ICU">ICU</option>
                  <option value="HDU">HDU</option>
                  <option value="CCU">CCU</option>
                  <option value="NICU">NICU</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">Consultant / Doctor</label>
                <select
    value={doctorFilter}
    onChange={(e) => setDoctorFilter(e.target.value)}
    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-sm font-medium bg-white outline-none focus:border-teal-600"
  >
                  <option value="All">All Doctors</option>
                  <option value="Dr. Meenakshi R.">Dr. Meenakshi R.</option>
                  <option value="Dr. Smith">Dr. Smith</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">Appointment Type</label>
                <select
    value={typeFilter}
    onChange={(e) => setTypeFilter(e.target.value)}
    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-sm font-medium bg-white outline-none focus:border-teal-600"
  >
                  <option value="All">All Types</option>
                  <option value="Consultation">Consultation</option>
                  <option value="Surgery">Surgery</option>
                  <option value="Procedure">Procedure</option>
                  <option value="Follow-up">Follow-up</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2.5 mt-4">
            <button
    type="button"
    onClick={handleReset}
    className="px-5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-sm font-semibold transition-colors cursor-pointer"
  >
              Cancel
            </button>
            <button
    type="button"
    onClick={() => {
    }}
    className="px-5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
  >
              <Search className="w-4 h-4" /> Search Details
            </button>
          </div>
        </div>

        {
    /* Calendar Card */
  }
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex flex-col sm:flex-row gap-5 items-center">
          <div className="flex-1 w-full">
            <div className="flex items-center justify-between mb-3">
              <button type="button" className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold text-slate-900">December 2026</span>
              <button type="button" className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-slate-500 mb-1.5">
              {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i}>{d}</div>)}
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-xs">
              <div />
              <div />
              {calendarDays.map((item, idx) => {
    const isSelected = item.inMonth && item.day === selectedDate;
    const eventType = item.inMonth ? CALENDAR_EVENTS[item.day] : void 0;
    return <button
      key={idx}
      type="button"
      onClick={() => item.inMonth && setSelectedDate(item.day)}
      className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center font-semibold transition-all cursor-pointer ${!item.inMonth ? "text-slate-300" : isSelected ? "bg-teal-700 text-white shadow-sm" : eventType ? RING_CLASSES[eventType] : "text-slate-700 hover:bg-slate-100"}`}
    >
                    {item.day}
                  </button>;
  })}
            </div>
          </div>

          {
    /* Legend */
  }
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 space-y-2.5 w-full sm:w-44 shrink-0">
            {[
    { label: "Consultation", color: "bg-cyan-500" },
    { label: "Surgery", color: "bg-rose-500" },
    { label: "Procedure", color: "bg-amber-400" },
    { label: "Follow-up", color: "bg-emerald-500" }
  ].map((leg) => <div key={leg.label} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                <span className={`w-3 h-3 rounded-full ${leg.color}`} />
                <span>{leg.label}</span>
              </div>)}
          </div>
        </div>
      </div>

      {
    /* Bottom Appointments Panel */
  }
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
        {
    /* Tabs & Right Dropdowns */
  }
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
            {["All Appointments", "Out Patients", "In Patients", "Emergency", "Reschedule"].map((tab) => <button
    key={tab}
    type="button"
    onClick={() => setActiveTab(tab)}
    className={`relative pb-2 transition-colors cursor-pointer ${activeTab === tab ? "text-slate-900 border-b-2 border-teal-700" : "text-slate-500 hover:text-slate-800"}`}
  >
                {tab}
                {tab === "Emergency" && <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-500 ml-1 align-top" />}
              </button>)}
          </div>

          <div className="flex items-center gap-2.5">
            <select
    value={deptFilter}
    onChange={(e) => setDeptFilter(e.target.value)}
    className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none"
  >
              <option>Medical &amp; Surgical Oncology</option>
              <option>Critical Care</option>
              <option>Cardiology</option>
            </select>
            <select
    value={timeSlotFilter}
    onChange={(e) => setTimeSlotFilter(e.target.value)}
    className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none"
  >
              <option value="All">All Time Slots</option>
              <option value="Morning">09:00 AM – 09:45 AM</option>
              <option value="Late Morning">10:00 AM – 10:30 AM</option>
            </select>
          </div>
        </div>

        {activeTab === "Reschedule" ? <div className="space-y-4">
            {
    /* Top Reschedule Action Bar */
  }
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
    type="checkbox"
    checked={allRescheduleSelected}
    onChange={(e) => setSelectedRescheduleIds(
      e.target.checked ? loadedReschedulePatients.map((p) => p.id) : []
    )}
    className="rounded border-slate-300 accent-blue-600"
  />
                  <span>Select all for Reschedule</span>
                </label>

                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50">
                  <input
    type="time"
    value={rescheduleAfterTime}
    onChange={(e) => setRescheduleAfterTime(e.target.value)}
    className="bg-transparent text-xs font-semibold text-slate-700 outline-none"
  />
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <span className="text-slate-600">After</span>
              </div>

              <div className="flex items-center gap-2">
                <button
    type="button"
    onClick={() => {
      setSelectedRescheduleIds([]);
      setRescheduleBanner(null);
      setActiveTab("All Appointments");
    }}
    className="px-4 py-1 rounded-full bg-rose-200 hover:bg-rose-300 text-rose-900 text-xs font-bold cursor-pointer transition-colors"
  >
                  Cancel
                </button>
                <button
    type="button"
    onClick={handleExecuteReschedule}
    className="px-5 py-1 rounded-full bg-emerald-300 hover:bg-emerald-400 text-emerald-950 text-xs font-bold cursor-pointer transition-colors"
  >
                  Ok
                </button>
              </div>
            </div>

            {rescheduleBanner && <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs px-4 py-3 rounded-xl space-y-2">
                <div className="flex items-center justify-between font-bold">
                  <span>{rescheduleBanner}</span>
                  <button
    type="button"
    onClick={() => {
      setRescheduleBanner(null);
      setLastMovedIds([]);
    }}
    className="text-emerald-700 hover:text-emerald-950 cursor-pointer"
  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {lastMovedIds.length > 0 && <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
                    {appointments.filter((a) => lastMovedIds.includes(a.id)).map((ap) => <div
    key={ap.id}
    className="bg-white rounded-lg px-3 py-2 border border-emerald-200/80 flex items-center justify-between gap-2"
  >
                          <div>
                            <div className="font-bold text-slate-900">{ap.patientName}</div>
                            <div className="text-[11px] text-slate-600">
                              {ap.doctor} · {ap.date} Dec 2026 · {ap.time}
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                            {ap.status}
                          </span>
                        </div>)}
                  </div>}
              </div>}

            {
    /* Two-Column Split: From | To */
  }
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {
    /* LEFT: From */
  }
              <div className="lg:col-span-5 lg:border-r lg:border-slate-200 lg:pr-6 space-y-3.5">
                <div className="text-xs font-bold text-slate-500">From</div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
    value={fromDept}
    onChange={(e) => {
      setFromDept(e.target.value);
      setFromDoctor("");
    }}
    className={`w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none focus:border-blue-500 ${!fromDept ? "text-slate-400" : "text-slate-800"}`}
  >
                    <option value="">Department</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Medical Oncology">Medical Oncology</option>
                    <option value="Critical Care">Critical Care</option>
                  </select>
                  <select
    value={fromDoctor}
    disabled={!fromDept}
    onChange={(e) => setFromDoctor(e.target.value)}
    className={`w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none focus:border-blue-500 disabled:bg-slate-50 disabled:cursor-not-allowed ${!fromDoctor ? "text-slate-400" : "text-slate-800"}`}
  >
                    <option value="">{fromDept ? "Select doctor" : "Select department first"}</option>
                    {(DEPT_DOCTORS[fromDept] || []).map((doc) => <option key={doc} value={doc}>
                        {doc}
                      </option>)}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
    type="date"
    value={fromDate}
    onChange={(e) => setFromDate(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none focus:border-blue-500 text-slate-800"
  />
                  <select
    value={fromSlot}
    onChange={(e) => setFromSlot(e.target.value)}
    className={`w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none focus:border-blue-500 ${!fromSlot ? "text-slate-400" : "text-slate-800"}`}
  >
                    <option value="">Time</option>
                    <option value="09:00 AM – 10:00 AM">09:00 AM – 10:00 AM</option>
                    <option value="10:00 AM – 11:00 AM">10:00 AM – 11:00 AM</option>
                    <option value="11:00 AM – 12:00 PM">11:00 AM – 12:00 PM</option>
                  </select>
                </div>

                <div>
                  <button
    type="button"
    onClick={handleLoadPatients}
    className="px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold shadow-xs cursor-pointer transition-colors"
  >
                    Load Patients
                  </button>
                </div>

                {
    /* Loaded Patient Cards or Helper Text */
  }
                {loadedReschedulePatients.length === 0 ? <div className="py-10 text-center text-xs text-slate-500">
                    Select department, doctor, date and time, then load the patients.
                  </div> : <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                      {loadedReschedulePatients.map((ap) => {
    const isSelected = selectedRescheduleIds.includes(ap.id);
    return <button
      key={ap.id}
      type="button"
      onClick={() => handleToggleRescheduleSelect(ap.id)}
      className={`relative bg-white rounded-2xl border p-3 pt-4 text-center transition-all cursor-pointer flex flex-col items-center ${isSelected ? "border-blue-500 ring-2 ring-blue-100 shadow-md" : "border-slate-200/90 hover:border-slate-300 shadow-xs"}`}
    >
                            <span
      className={`absolute -top-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${ap.priority === "High" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}
    >
                              {ap.priority === "High" ? "High" : "Low"}
                            </span>
                            <div className="text-[11px] font-bold text-slate-800 mt-1">{ap.time}</div>
                            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 font-bold text-sm flex items-center justify-center my-2">
                              {ap.initial}
                            </div>
                            <div className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2rem]">
                              {ap.patientName}
                            </div>
                            <div className="text-[10px] text-slate-500 mt-0.5">{ap.uhid}</div>
                            <span className="mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                              {ap.status}
                            </span>
                          </button>;
  })}
                    </div>

                    <div className="text-xs text-slate-500 pt-1">
                      {loadedReschedulePatients.length} patients · {selectedRescheduleIds.length} selected
                    </div>
                  </>}
              </div>

              {
    /* RIGHT: To */
  }
              <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                <div className="space-y-3.5">
                  <div className="text-xs font-bold text-slate-500">To</div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
    value={toDept}
    onChange={(e) => {
      setToDept(e.target.value);
      setToDoctor("");
    }}
    className={`w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none focus:border-blue-500 ${!toDept ? "text-slate-400" : "text-slate-800"}`}
  >
                      <option value="">Department</option>
                      <option value="Cardiology">Cardiology</option>
                      <option value="Medical Oncology">Medical Oncology</option>
                      <option value="Critical Care">Critical Care</option>
                    </select>
                    <select
    value={toDoctor}
    disabled={!toDept}
    onChange={(e) => setToDoctor(e.target.value)}
    className={`w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none focus:border-blue-500 disabled:bg-slate-50 disabled:cursor-not-allowed ${!toDoctor ? "text-slate-400" : "text-slate-800"}`}
  >
                      <option value="">{toDept ? "Select doctor" : "Select department first"}</option>
                      {(DEPT_DOCTORS[toDept] || []).map((doc) => <option key={doc} value={doc}>
                          {doc}
                        </option>)}
                    </select>
                  </div>

                  <div className="sm:w-1/2 pr-1.5">
                    <input
    type="date"
    value={toDate}
    onChange={(e) => setToDate(e.target.value)}
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white outline-none focus:border-blue-500 text-slate-800"
  />
                  </div>

                  {!(toDept && toDoctor && toDate) ? <div className="text-xs text-slate-500 pt-1">
                      Select the destination department, doctor and date to see the available slots.
                    </div> : <div className="pt-1">
                      <div className="flex items-center gap-2 text-xs mb-2.5">
                        <span className="font-bold text-slate-700">Available time slots</span>
                        <span className="text-slate-400">{TARGET_SLOTS.length} available</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                        {TARGET_SLOTS.map((slot) => {
    const active = selectedTargetSlot === slot.label;
    return <button
      key={slot.label}
      type="button"
      onClick={() => setSelectedTargetSlot(slot.label)}
      className={`rounded-xl p-3 text-center border transition-all cursor-pointer ${active ? "border-slate-900 bg-white ring-1 ring-slate-900 shadow-xs" : "border-slate-200/80 bg-white hover:border-slate-300"}`}
    >
                              <div className="text-[11px] font-bold text-slate-900 leading-snug">
                                {slot.label}
                              </div>
                              <div className="text-[10px] text-slate-500 mt-1">{slot.free} free</div>
                            </button>;
  })}
                      </div>

                      {
    /* Patients currently assigned to destination doctor */
  }
                      {appointments.some((a) => a.doctor === toDoctor) && <div className="mt-4 pt-3 border-t border-slate-100">
                          <div className="text-xs font-bold text-slate-700 mb-2">
                            Assigned to {toDoctor} ({appointments.filter((a) => a.doctor === toDoctor).length})
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                            {appointments.filter((a) => a.doctor === toDoctor).map((ap) => <div
    key={ap.id}
    className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-2.5 text-left"
  >
                                  <div className="text-xs font-bold text-slate-900 truncate">{ap.patientName}</div>
                                  <div className="text-[10px] text-slate-600 mt-0.5">
                                    {ap.time} · {ap.date} Dec 2026
                                  </div>
                                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                                    {ap.status}
                                  </span>
                                </div>)}
                          </div>
                        </div>}
                    </div>}
                </div>

                <div className="flex justify-end pt-2">
                  <button
    type="button"
    onClick={handleExecuteReschedule}
    className="px-5 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-500 text-slate-900 text-xs font-bold shadow-xs cursor-pointer transition-colors"
  >
                    Move &amp; Reschedule
                  </button>
                </div>
              </div>
            </div>
          </div> : <>
            {
    /* Summary Heading */
  }
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-lg font-bold text-slate-900">All Appointments</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                {filteredAppointments.length} Patients
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
              <span className="bg-slate-100 px-2.5 py-1 rounded-lg text-slate-800 font-bold">Medical Oncology</span>
              <span>{filteredAppointments.length} Patients</span>
            </div>

            {
    /* Patient Appointment Cards Grouped by Doctor */
  }
            {filteredAppointments.length === 0 ? <div className="py-8 text-center text-sm text-slate-500">
                No appointments match the selected filters.
              </div> : Array.from(new Set(filteredAppointments.map((a) => a.doctor))).map((docName) => {
    const docAppointments = filteredAppointments.filter((a) => a.doctor === docName);
    return <div key={docName} className="space-y-3 pt-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-teal-800">
                      <User className="w-3.5 h-3.5" />
                      <span>{docName}</span>
                      <span className="text-slate-400 font-semibold">({docAppointments.length})</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-9 gap-3">
                      {docAppointments.map((ap) => <button
      key={ap.id}
      type="button"
      onClick={() => setSelectedAppointment(ap)}
      className="relative bg-white rounded-2xl border border-slate-200/90 p-3 pt-4 text-center hover:shadow-md hover:border-teal-300 transition-all cursor-pointer flex flex-col items-center"
    >
                          {ap.priority === "High" && <span className="absolute -top-2.5 px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold shadow-xs">
                              High
                            </span>}
                          <div className="text-xs font-bold text-slate-800 mt-1">{ap.time}</div>
                          <div className={`w-10 h-10 rounded-full ${ap.avatarBg} font-bold text-sm flex items-center justify-center my-2`}>
                            {ap.initial}
                          </div>
                          <div className="text-xs font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2rem]">
                            {ap.patientName}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{ap.uhid}</div>
                          <span className={`mt-2 w-full py-1 rounded-lg text-[11px] font-bold ${statusBadge(ap.status)}`}>
                            {ap.status}
                          </span>
                        </button>)}
                    </div>
                  </div>;
  })}
          </>}
      </div>

      {
    /* Appointment Detail Modal */
  }
      {selectedAppointment && <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-teal-700" />
                <h3 className="font-bold text-slate-900">Appointment Details</h3>
              </div>
              <button type="button" onClick={() => setSelectedAppointment(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-base text-slate-900">{selectedAppointment.patientName}</div>
                  <div className="text-xs text-slate-500">UHID: {selectedAppointment.uhid} · {selectedAppointment.time}</div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${statusBadge(selectedAppointment.status)}`}>
                  {selectedAppointment.status}
                </span>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/70 space-y-1 text-xs">
                <div><strong>Doctor:</strong> {selectedAppointment.doctor}</div>
                <div><strong>Unit:</strong> {selectedAppointment.unit} · <strong>Type:</strong> {selectedAppointment.type}</div>
                <div><strong>Notes:</strong> {selectedAppointment.notes}</div>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                <button
    type="button"
    onClick={() => {
      onUpdateAppointmentStatus(selectedAppointment.id, "In Progress");
      setSelectedAppointment({ ...selectedAppointment, status: "In Progress" });
    }}
    className="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold cursor-pointer"
  >
                  Start Consult
                </button>
                <button
    type="button"
    onClick={() => {
      onUpdateAppointmentStatus(selectedAppointment.id, "Completed");
      setSelectedAppointment({ ...selectedAppointment, status: "Completed" });
    }}
    className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold cursor-pointer"
  >
                  Mark Completed
                </button>
                <button
    type="button"
    onClick={() => {
      onUpdateAppointmentStatus(selectedAppointment.id, "Rescheduled");
      setSelectedAppointment({ ...selectedAppointment, status: "Rescheduled" });
    }}
    className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold cursor-pointer"
  >
                  Reschedule
                </button>
                <button
    type="button"
    onClick={() => {
      const pid = selectedAppointment.patientId;
      setSelectedAppointment(null);
      onSelectPatient(pid);
    }}
    className="ml-auto px-3.5 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold cursor-pointer"
  >
                  Open Patient Chart
                </button>
              </div>
            </div>
          </div>
        </div>}
    </div>;
};
export {
  AppointmentsView
};
