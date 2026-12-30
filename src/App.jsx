import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { AdmitPatientModal, NewTreatmentModal, VitalsTrendModal } from "./components/Modals";
import {
  INITIAL_ALERTS,
  INITIAL_APPOINTMENTS,
  INITIAL_FOLLOW_UPS,
  INITIAL_PATIENTS,
  INITIAL_PENDING_TASKS,
  INITIAL_REPORTS,
  INITIAL_TREATMENT_SCHEDULE,
  INITIAL_TREATMENTS
} from "./data/mockData";
import { AppointmentsView } from "./views/AppointmentsView";
import { CriticalCareView } from "./views/CriticalCareView";
import { DashboardView } from "./views/DashboardView";
import { PatientDashboardView } from "./views/PatientDashboardView";
import { PatientOMRView } from "./views/PatientOMRView";
import { ReportsView } from "./views/ReportsView";
import { TreatmentView } from "./views/TreatmentView";
const VALID_TABS = [
  "dashboard",
  "appointments",
  "patients",
  "treatment",
  "critical-care",
  "reports"
];
function parseRoute(pathname) {
  const clean = pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  if (!clean) return { tab: "dashboard", omrId: null };
  if (clean.startsWith("omr/")) {
    const id = pathname.replace(/^\/+omr\//i, "").split("/")[0] || null;
    return { tab: "patients", omrId: id };
  }
  const matched = VALID_TABS.find((t) => t === clean);
  return { tab: matched || "dashboard", omrId: null };
}
function App() {
  const initialRoute = parseRoute(window.location.pathname);
  const [activeTab, setActiveTab] = useState(initialRoute.tab);
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState(INITIAL_PATIENTS[0].id);
  const [omrPatientId, setOmrPatientId] = useState(initialRoute.omrId);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [pendingTasks, setPendingTasks] = useState(INITIAL_PENDING_TASKS);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [treatments, setTreatments] = useState(INITIAL_TREATMENTS);
  const [schedule, setSchedule] = useState(INITIAL_TREATMENT_SCHEDULE);
  const [followUps] = useState(INITIAL_FOLLOW_UPS);
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [admissionsToday, setAdmissionsToday] = useState(3);
  const [dischargesToday] = useState(2);
  const [proceduresToday, setProceduresToday] = useState(4);
  const [admitModalOpen, setAdmitModalOpen] = useState(false);
  const [admitDefaultUnit, setAdmitDefaultUnit] = useState("ICU");
  const [newTreatmentOpen, setNewTreatmentOpen] = useState(false);
  const [vitalsTrendPatient, setVitalsTrendPatient] = useState(null);
  const [toast, setToast] = useState(null);
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };
  const selectedPatient = patients.find((p) => p.id === selectedPatientId) || patients[0];
  const omrPatient = omrPatientId ? patients.find((p) => p.id === omrPatientId) || null : null;
  const TAB_LABELS = {
    dashboard: "Dashboard",
    appointments: "Appointments",
    patients: "Patients",
    treatment: "Treatment",
    "critical-care": "Critical Care",
    reports: "Reports"
  };
  useEffect(() => {
    if (window.location.pathname === "/" || window.location.pathname === "") {
      window.history.replaceState(null, "", "/dashboard");
    }
    const onPopState = () => {
      const next = parseRoute(window.location.pathname);
      setActiveTab(next.tab);
      setOmrPatientId(next.omrId);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  const handleSelectPatient = (patientId) => {
    setSelectedPatientId(patientId);
    setOmrPatientId(patientId);
    window.history.pushState(null, "", `/omr/${patientId}`);
  };
  const handleSelectTab = (tab) => {
    setOmrPatientId(null);
    setActiveTab(tab);
    window.history.pushState(null, "", `/${tab}`);
  };
  const handleAddAlert = (patientId, title, detail) => {
    const pt = patients.find((p) => p.id === patientId);
    if (!pt) return;
    setAlerts((prev) => [
      {
        id: `al-${Date.now()}`,
        patientId: pt.id,
        bed: pt.bed,
        patientName: pt.name,
        message: `${title}${detail && detail !== title ? ` \u2014 ${detail}` : ""}`,
        timeAgo: "Just now",
        severity: "medium",
        acknowledged: false
      },
      ...prev
    ]);
    showToast(`Alert added for ${pt.name}`);
  };
  const handleOpenAdmitModal = (unit = "ICU") => {
    setAdmitDefaultUnit(unit);
    setAdmitModalOpen(true);
  };
  const handleAdmitPatient = (newPatientData) => {
    const newPatient = {
      ...newPatientData,
      id: `p-${Date.now()}`
    };
    setPatients((prev) => [newPatient, ...prev]);
    setAdmissionsToday((c) => c + 1);
    if (newPatient.status === "Critical") {
      setAlerts((prev) => [
        {
          id: `al-${Date.now()}`,
          patientId: newPatient.id,
          bed: newPatient.bed,
          patientName: newPatient.name,
          message: `New critical admission (${newPatient.diagnosis})`,
          timeAgo: "Just now",
          severity: "high",
          acknowledged: false
        },
        ...prev
      ]);
    }
    showToast(`Admitted ${newPatient.name} to ${newPatient.bed}`);
  };
  const handleAcknowledgeAlert = (alertId) => {
    setAlerts((prev) => prev.map((a) => a.id === alertId ? { ...a, acknowledged: true } : a));
    showToast("Alert acknowledged");
  };
  const handleDismissAlert = (alertId) => {
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
    showToast("Alert resolved & dismissed");
  };
  const handleEscalateAlert = (alertId) => {
    setAlerts((prev) => prev.map((a) => a.id === alertId ? { ...a, severity: "high" } : a));
    showToast("Alert escalated to Critical");
  };
  const handleSaveConsultation = (patientId, payload) => {
    setPatients(
      (prev) => prev.map((p) => {
        if (p.id !== patientId) return p;
        const addedMeds = payload.newMeds.filter((m) => !p.medications.some((existing) => existing.name === m.drug)).map((m, idx) => ({
          id: `med-${Date.now()}-${idx}`,
          name: m.drug,
          dosage: m.dose || "As directed",
          route: "IV",
          frequency: m.frequency || "OD",
          status: "Active"
        }));
        const addedLabs = payload.labs.map((l, idx) => ({
          id: `inv-${Date.now()}-${idx}`,
          test: l,
          result: "Pending",
          valueSummary: "Ordered during consultation",
          dateTime: "26 Dec, 10:30 AM"
        }));
        return {
          ...p,
          diagnosis: payload.assessment || p.diagnosis,
          medications: [...addedMeds, ...p.medications],
          investigations: [...addedLabs, ...p.investigations],
          clinicalNotes: [
            {
              id: `cn-${Date.now()}`,
              dateTime: "26 Dec 2026, 10:30 AM",
              author: "Dr. Smith",
              note: `${payload.assessment}${payload.advice ? ` \u2014 ${payload.advice}` : ""}`
            },
            ...p.clinicalNotes
          ]
        };
      })
    );
    showToast("Consultation saved to patient record");
  };
  const handleToggleTask = (taskId) => {
    setPendingTasks((prev) => prev.map((t) => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };
  const handleTogglePlanItem = (patientId, itemId) => {
    setPatients(
      (prev) => prev.map(
        (p) => p.id === patientId ? {
          ...p,
          treatmentPlan: p.treatmentPlan.map(
            (tp) => tp.id === itemId ? { ...tp, completed: !tp.completed } : tp
          )
        } : p
      )
    );
  };
  const handleAddClinicalNote = (patientId, note) => {
    setPatients(
      (prev) => prev.map(
        (p) => p.id === patientId ? {
          ...p,
          clinicalNotes: [
            { id: `cn-${Date.now()}`, dateTime: "26 Dec 2026, 10:25 AM", author: "Dr. Smith", note },
            ...p.clinicalNotes
          ]
        } : p
      )
    );
    showToast("Clinical note added");
  };
  const handleAddOrder = (patientId, order) => {
    setPatients(
      (prev) => prev.map(
        (p) => p.id === patientId ? {
          ...p,
          orders: [
            { ...order, id: `ord-${Date.now()}`, orderedAt: "26 Dec, 10:25 AM" },
            ...p.orders
          ]
        } : p
      )
    );
    if (order.category === "Procedure") setProceduresToday((c) => c + 1);
    showToast(`Order placed: ${order.orderName}`);
  };
  const handleUpdateAppointmentStatus = (id, status) => {
    setAppointments((prev) => prev.map((ap) => ap.id === id ? { ...ap, status } : ap));
    showToast(`Appointment updated to ${status}`);
  };
  const handleRescheduleAppointments = (ids, target) => {
    const parsedDay = Number(target.dateStr.split("-")[2]) || 29;
    setAppointments(
      (prev) => prev.map(
        (ap) => ids.includes(ap.id) ? {
          ...ap,
          doctor: target.doctor || ap.doctor,
          department: target.department || ap.department,
          date: parsedDay,
          time: target.time,
          status: "Rescheduled",
          notes: `Rescheduled to ${target.doctor} on ${target.dateStr} (${target.slotLabel})`
        } : ap
      )
    );
    showToast(`Rescheduled ${ids.length} appointment(s) to ${target.doctor} (${target.time})`);
  };
  const handleAddTreatment = (payload) => {
    const pt = patients.find((p) => p.id === payload.patientId) || patients[0];
    const newRec = {
      id: `tr-${Date.now()}`,
      patientId: pt.id,
      patientName: pt.name,
      initial: pt.initial,
      avatarBg: `${pt.avatarBg} ${pt.avatarText}`,
      treatment: payload.treatment,
      category: payload.category,
      department: payload.department,
      startDate: "26 Dec 2026",
      duration: payload.duration,
      progress: 10,
      status: "Ongoing",
      notes: payload.notes
    };
    setTreatments((prev) => [newRec, ...prev]);
    showToast(`Treatment "${payload.treatment}" ordered for ${pt.name}`);
  };
  const handleToggleScheduleItem = (id) => {
    setSchedule((prev) => prev.map((s) => s.id === id ? { ...s, completed: !s.completed } : s));
  };
  const handleUpdateTreatmentProgress = (id, progress) => {
    setTreatments(
      (prev) => prev.map(
        (t) => t.id === id ? { ...t, progress, status: progress === 100 ? "Completed" : "Ongoing" } : t
      )
    );
  };
  const handleGenerateReport = (payload) => {
    const newRep = {
      id: `rep-${Date.now()}`,
      title: `${payload.reportType} Report`,
      reportType: payload.reportType,
      department: payload.department,
      dateRange: payload.dateRange,
      generatedAt: "26 Dec 2026, 10:25 AM",
      summaryRows: [
        { label: "Active Critical Care Patients", value: String(patients.length) },
        { label: "Critical Condition", value: String(patients.filter((p) => p.status === "Critical").length) },
        { label: "On Mechanical Ventilator", value: String(patients.filter((p) => p.onVentilator).length) },
        { label: "Active Treatments", value: String(treatments.length) }
      ]
    };
    setReports((prev) => [newRep, ...prev]);
    showToast(`Generated ${newRep.title}`);
    return newRep;
  };
  return <div className="min-h-screen flex flex-col">
      <Navbar
    activeTab={activeTab}
    onSelectTab={handleSelectTab}
    alerts={alerts}
    patients={patients}
    onSelectPatient={handleSelectPatient}
    onAcknowledgeAlert={handleAcknowledgeAlert}
  />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 pt-5 pb-24">
        {omrPatient ? <PatientOMRView
    patient={omrPatient}
    alerts={alerts}
    backLabel={TAB_LABELS[activeTab]}
    onBack={() => {
      setOmrPatientId(null);
      window.history.pushState(null, "", `/${activeTab}`);
    }}
    onOpenFullICUChart={() => {
      setSelectedPatientId(omrPatient.id);
      setOmrPatientId(null);
      setActiveTab("patients");
      window.history.pushState(null, "", "/patients");
    }}
    onAddAlert={handleAddAlert}
    onAcknowledgeAlert={handleAcknowledgeAlert}
    onDismissAlert={handleDismissAlert}
    onEscalateAlert={handleEscalateAlert}
    onAddClinicalNote={handleAddClinicalNote}
    onSaveConsultation={handleSaveConsultation}
  /> : <>
            {activeTab !== "dashboard" && <div className="mb-3">
                <button
    type="button"
    onClick={() => {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        handleSelectTab("dashboard");
      }
    }}
    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-xs font-bold text-slate-700 shadow-xs cursor-pointer transition-colors"
  >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              </div>}
            {activeTab === "dashboard" && <DashboardView
    patients={patients}
    alerts={alerts}
    pendingTasks={pendingTasks}
    admissionsToday={admissionsToday}
    dischargesToday={dischargesToday}
    proceduresToday={proceduresToday}
    onSelectPatient={handleSelectPatient}
    onOpenVitalsTrend={setVitalsTrendPatient}
    onOpenAdmitModal={handleOpenAdmitModal}
    onToggleTask={handleToggleTask}
    onAcknowledgeAlert={handleAcknowledgeAlert}
  />}

        {activeTab === "appointments" && <AppointmentsView
    appointments={appointments}
    onSelectPatient={handleSelectPatient}
    onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
    onRescheduleAppointments={handleRescheduleAppointments}
  />}

        {activeTab === "patients" && <PatientDashboardView
    patient={selectedPatient}
    allPatients={patients}
    onSwitchPatient={setSelectedPatientId}
    onTogglePlanItem={handleTogglePlanItem}
    onAddClinicalNote={handleAddClinicalNote}
    onAddOrder={handleAddOrder}
    onOpenVitalsTrend={setVitalsTrendPatient}
  />}

        {activeTab === "treatment" && <TreatmentView
    treatments={treatments}
    schedule={schedule}
    followUps={followUps}
    onOpenNewTreatment={() => setNewTreatmentOpen(true)}
    onSelectPatient={handleSelectPatient}
    onToggleScheduleItem={handleToggleScheduleItem}
    onUpdateTreatmentProgress={handleUpdateTreatmentProgress}
  />}

        {activeTab === "critical-care" && <CriticalCareView
    patients={patients}
    alerts={alerts}
    admissionsToday={admissionsToday + 1}
    dischargesToday={dischargesToday}
    proceduresToday={proceduresToday - 1}
    onSelectPatient={handleSelectPatient}
    onOpenAdmitModal={handleOpenAdmitModal}
  />}

        {activeTab === "reports" && <ReportsView reports={reports} onGenerateReport={handleGenerateReport} />}
          </>}
      </main>

      {
    /* Global Modals */
  }
      <AdmitPatientModal
    isOpen={admitModalOpen}
    defaultUnit={admitDefaultUnit}
    onClose={() => setAdmitModalOpen(false)}
    onAdmit={handleAdmitPatient}
  />

      <NewTreatmentModal
    isOpen={newTreatmentOpen}
    patients={patients}
    onClose={() => setNewTreatmentOpen(false)}
    onAdd={handleAddTreatment}
  />

      <VitalsTrendModal
    patient={vitalsTrendPatient}
    onClose={() => setVitalsTrendPatient(null)}
    onOpenPatientDashboard={handleSelectPatient}
  />

      {
    /* Toast Notification */
  }
      {toast && <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-sm font-semibold animate-fade-in">
          {toast}
        </div>}
    </div>;
}
var stdin_default = App;
export {
  App,
  stdin_default as default
};
