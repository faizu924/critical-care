import { useState } from "react";
import {
  Activity,
  ArrowLeft,
  Calendar,
  Camera,
  Clock,
  FileCheck,
  FileText,
  FlaskConical,
  Heart,
  MessageSquare,
  Mic,
  Pill,
  Plus,
  Send,
  Stethoscope,
  User,
  X
} from "lucide-react";
import {
  ConsultationFormModal,
  HigherAlertsModal,
  LaboratoryModal,
  PrescriptionModal,
  RadiologyModal,
  VisitSummaryModal,
  VitalDetailsModal
} from "../components/OMRModals";
const PatientOMRView = ({
  patient,
  alerts,
  backLabel,
  onBack,
  onOpenFullICUChart,
  onAddAlert,
  onAcknowledgeAlert,
  onDismissAlert,
  onEscalateAlert,
  onAddClinicalNote,
  onSaveConsultation
}) => {
  const [messages, setMessages] = useState([
    {
      id: "m-1",
      sender: patient.careTeam[1]?.name || "Ms. Kavya (ICU Nurse)",
      text: `Vitals updated for ${patient.bed}. ${patient.clinicalNotes[0]?.note || "Patient resting comfortably."}`,
      time: "10:05 AM"
    }
  ]);
  const [msgInput, setMsgInput] = useState("");
  const [showAddAlertModal, setShowAddAlertModal] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertDetail, setAlertDetail] = useState("");
  const [activeModal, setActiveModal] = useState("none");
  const patientAlerts = alerts.filter((a) => a.patientId === patient.id);
  const tempFahrenheit = (patient.vitals.temp * 9 / 5 + 32).toFixed(1);
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    setMessages((prev) => [
      ...prev,
      { id: `m-${Date.now()}`, sender: "Dr. Smith", text: msgInput.trim(), time: "10:25 AM" }
    ]);
    setMsgInput("");
  };
  const handleCreateAlert = (e) => {
    e.preventDefault();
    if (!alertTitle.trim()) return;
    onAddAlert(patient.id, alertTitle.trim(), alertDetail.trim() || alertTitle.trim());
    setAlertTitle("");
    setAlertDetail("");
    setShowAddAlertModal(false);
  };
  const timelineSteps = [
    {
      date: patient.admittedOn.split(",")[0],
      title: "Initial Admission",
      subtitle: patient.diagnosis,
      status: "Completed",
      border: "border-teal-400",
      badge: "bg-emerald-100 text-emerald-700",
      dotBg: "bg-teal-600",
      icon: User
    },
    {
      date: "24 Dec 2026",
      title: "Follow-up",
      subtitle: "Vitals stabilized",
      status: "Completed",
      border: "border-rose-300",
      badge: "bg-rose-100 text-rose-700",
      dotBg: "bg-rose-500",
      icon: Heart
    },
    {
      date: "25 Dec 2026",
      title: "Lab Test",
      subtitle: "ABG & Blood panel",
      status: "Completed",
      border: "border-purple-300",
      badge: "bg-purple-100 text-purple-700",
      dotBg: "bg-purple-600",
      icon: FlaskConical
    },
    {
      date: "25 Dec 2026",
      title: "Report Review",
      subtitle: "Reports discussed",
      status: "Reviewed",
      border: "border-amber-300",
      badge: "bg-amber-100 text-amber-700",
      dotBg: "bg-amber-500",
      icon: FileCheck
    },
    {
      date: "26 Dec 2026",
      title: "Treatment Plan",
      subtitle: "Medication active",
      status: "Active",
      border: "border-blue-300",
      badge: "bg-blue-100 text-blue-700",
      dotBg: "bg-blue-600",
      icon: Pill
    },
    {
      date: "27 Dec 2026",
      title: "Next Review",
      subtitle: "Reassessment visit",
      status: "Upcoming",
      border: "border-emerald-300",
      badge: "bg-emerald-100 text-emerald-700",
      dotBg: "bg-emerald-600",
      icon: Camera
    }
  ];
  const radiologyDoc = patient.documents.find((d) => d.type === "Imaging") || patient.investigations.find((i) => i.test.toLowerCase().includes("x-ray"));
  const fallbackLabs = [
    {
      id: "fb-lab-1",
      test: "ABG & Lactate",
      result: patient.status === "Critical" ? "Abnormal" : "Normal",
      valueSummary: patient.status === "Critical" ? "pH 7.32, PaO2 68 mmHg, Lactate 2.6" : "pH 7.40, PaO2 92 mmHg, Lactate 1.1",
      dateTime: "26 Dec, 08:00 AM"
    },
    {
      id: "fb-lab-2",
      test: "CBC & Platelets",
      result: "Normal",
      valueSummary: "Hb 11.4 g/dL, WBC 8.9 \xD710\xB3/\xB5L, Plt 210k",
      dateTime: "26 Dec, 07:30 AM"
    },
    {
      id: "fb-lab-3",
      test: "CRP / Procalcitonin",
      result: patient.status === "Critical" ? "High" : "Normal",
      valueSummary: patient.status === "Critical" ? "CRP 94 mg/L (Elevated)" : "CRP 12 mg/L (Improving)",
      dateTime: "26 Dec, 07:00 AM"
    },
    {
      id: "fb-lab-4",
      test: "Renal & Liver Panel",
      result: "Normal",
      valueSummary: "Na+ 138, K+ 4.2, AST 28, ALT 31 U/L",
      dateTime: "26 Dec, 06:30 AM"
    }
  ];
  const displayLabs = [
    ...patient.investigations,
    ...fallbackLabs.filter((fb) => !patient.investigations.some((inv) => inv.test === fb.test))
  ].slice(0, 4);
  const fallbackMeds = [
    { id: "fb-med-1", name: "Pantoprazole", dosage: "40 mg", route: "IV", frequency: "OD", status: "Active" },
    { id: "fb-med-2", name: "Enoxaparin", dosage: "40 mg", route: "SC", frequency: "OD (DVT Prophylaxis)", status: "Active" },
    { id: "fb-med-3", name: "Paracetamol", dosage: "1 g", route: "IV", frequency: "SOS / Q8H", status: "Active" },
    { id: "fb-med-4", name: "Normal Saline (0.9%)", dosage: "80 mL/hr", route: "IV", frequency: "Maintenance", status: "Active" }
  ];
  const displayMeds = [
    ...patient.medications,
    ...fallbackMeds.filter((fb) => !patient.medications.some((m) => m.name === fb.name))
  ].slice(0, 4);
  return <div className="space-y-3.5">
      {
    /* Top Breadcrumb Bar */
  }
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
    type="button"
    onClick={onBack}
    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-xs font-bold text-slate-700 shadow-xs cursor-pointer transition-colors"
  >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        <button
    type="button"
    onClick={onOpenFullICUChart}
    className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-teal-500 text-xs font-bold text-teal-800 shadow-xs cursor-pointer transition-colors"
  >
          Open ICU Bed Monitor View
        </button>
      </div>

      {
    /* Patient Header Banner */
  }
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs px-5 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200/80 text-slate-700 text-lg font-extrabold flex items-center justify-center shrink-0">
            {patient.initial}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-extrabold text-slate-900">{patient.name}</h1>
              <span
    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${patient.status === "Critical" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}
  >
                {patient.bed} · {patient.status}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 mt-1">
              <span>{patient.ageDisplay.replace(" / M", " yrs \xB7 Male").replace(" / F", " yrs \xB7 Female")}</span>
              <span>
                MRN <strong className="text-slate-800">{patient.uhid}</strong>
              </span>
              <span>
                Blood group <strong className="text-slate-800">{patient.bloodGroup}</strong>
              </span>
              <span>
                <strong className="text-slate-800">+91 98401 22100</strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {
    /* Main 3 Parallel Rows (Equal Height & Alignment) */
  }
      <div className="space-y-3.5">
        {
    /* ROW 1: Vitals - Today | Today Consultation Form | Higher Alerts */
  }
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
          {
    /* VITALS - TODAY */
  }
          <div
    onClick={() => setActiveModal("vitals")}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && setActiveModal("vitals")}
    className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 hover:border-sky-300 hover:shadow-md shadow-xs p-4 cursor-pointer transition-all flex flex-col justify-between h-full"
  >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Vitals - Today
              </span>
              <span className="text-[10px] font-semibold text-sky-600">Compare →</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-50/90 rounded-xl p-2 border border-slate-100">
                <div className="text-[11px] text-slate-500">Blood pressure</div>
                <div className="text-base font-extrabold text-slate-900 mt-0.5">
                  {patient.vitals.sbp}/{patient.vitals.dbp} <span className="text-[10px] font-medium text-slate-400">mmHg</span>
                </div>
              </div>
              <div className="bg-slate-50/90 rounded-xl p-2 border border-slate-100">
                <div className="text-[11px] text-slate-500">Pulse</div>
                <div className="text-base font-extrabold text-slate-900 mt-0.5">
                  {patient.vitals.hr} <span className="text-xs font-semibold text-slate-500">bpm</span>
                </div>
              </div>
              <div className="bg-slate-50/90 rounded-xl p-2 border border-slate-100">
                <div className="text-[11px] text-slate-500">Weight</div>
                <div className="text-base font-extrabold text-slate-900 mt-0.5">
                  68 <span className="text-xs font-semibold text-slate-500">kg</span>
                </div>
              </div>
              <div className="bg-slate-50/90 rounded-xl p-2 border border-slate-100">
                <div className="text-[11px] text-slate-500">Temperature</div>
                <div className="text-base font-extrabold text-slate-900 mt-0.5">
                  {tempFahrenheit} <span className="text-xs font-semibold text-slate-500">°F</span>
                </div>
              </div>
              <div className="bg-slate-50/90 rounded-xl p-2 border border-slate-100">
                <div className="text-[11px] text-slate-500">BMI</div>
                <div className="text-base font-extrabold text-slate-900 mt-0.5">23.4</div>
              </div>
              <div className="bg-slate-50/90 rounded-xl p-2 border border-slate-100">
                <div className="text-[11px] text-slate-500">SpO2</div>
                <div className="text-base font-extrabold text-slate-900 mt-0.5">
                  {patient.vitals.spo2} <span className="text-xs font-semibold text-slate-500">%</span>
                </div>
              </div>
            </div>
          </div>

          {
    /* TODAY CONSULTATION FORM */
  }
          <div
    onClick={() => setActiveModal("consult")}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && setActiveModal("consult")}
    className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 hover:border-sky-300 hover:shadow-md shadow-xs p-4 cursor-pointer transition-all flex flex-col justify-between h-full"
  >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Today Consultation Form
              </span>
              <button
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      setActiveModal("consult");
    }}
    className="px-3.5 py-1 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
  >
                <Mic className="w-3.5 h-3.5" />
                <span>Today&apos;s Consultancy</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400 font-semibold">Patient</div>
                  <div className="text-xs font-bold text-slate-900 truncate">{patient.name}</div>
                  <div className="text-[10px] text-slate-400 truncate">UHID: {patient.uhid}</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400 font-semibold">Doctor</div>
                  <div className="text-xs font-bold text-slate-900 truncate">{patient.attendingDoctor}</div>
                  <div className="text-[10px] text-slate-400 truncate">{patient.department}</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400 font-semibold">Admitted</div>
                  <div className="text-xs font-bold text-slate-900 truncate">{patient.admittedOn.split(",")[1] || "10:24 AM"}</div>
                  <div className="text-[10px] text-slate-400 truncate">{patient.lengthOfStay}</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Activity className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400 font-semibold">Consultation Type</div>
                  <div className="text-xs font-bold text-slate-900 truncate">{patient.diagnosis}</div>
                  <div className="text-[10px] text-slate-400 truncate">{patient.unit} Rounds</div>
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-50/90 rounded-xl px-3 py-2 border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Chief Complaint</span>
                <span className="text-slate-700 font-medium line-clamp-1">{patient.ermSummary.chiefComplaint}</span>
              </div>
              <div className="bg-slate-50/90 rounded-xl px-3 py-2 border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Physical Exam</span>
                <span className="text-slate-700 font-medium line-clamp-1">{patient.ermSummary.physicalExam}</span>
              </div>
            </div>
          </div>

          {
    /* HIGHER ALERTS */
  }
          <div
    onClick={() => setActiveModal("alerts")}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && setActiveModal("alerts")}
    className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 hover:border-rose-300 hover:shadow-md shadow-xs p-4 cursor-pointer transition-all flex flex-col justify-between h-full"
  >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Higher Alerts
              </span>
              <button
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      setShowAddAlertModal(true);
    }}
    className="px-3 py-1 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
  >
                <Plus className="w-3 h-3" /> Add Alert
              </button>
            </div>

            <div className="space-y-2.5 flex-1 flex flex-col justify-center">
              {patientAlerts.slice(0, 2).map((al) => <div key={al.id} className="bg-amber-50/90 border border-amber-200/80 rounded-xl p-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span className="truncate">{al.message}</span>
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    Logged {al.timeAgo} · {al.bed}
                  </div>
                </div>)}
              {patientAlerts.length < 2 && <div className="bg-rose-50/70 border border-rose-200/70 rounded-xl p-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <Clock className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span>Allergy: {patient.allergies}</span>
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    {patient.status === "Critical" ? "Continuous ICU monitoring active." : "Standard ward/HDU precaution."}
                  </div>
                </div>}
            </div>
          </div>
        </div>

        {
    /* ROW 2: Laboratory | Consultation Timeline | Visit Summary */
  }
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
          {
    /* LABORATORY */
  }
          <div
    onClick={() => setActiveModal("lab")}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && setActiveModal("lab")}
    className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 hover:border-sky-300 hover:shadow-md shadow-xs p-4 cursor-pointer transition-all flex flex-col h-full"
  >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Laboratory
              </span>
              <span className="text-[10px] font-semibold text-sky-600">View Details →</span>
            </div>

            <div className="space-y-3 flex-1 flex flex-col justify-between">
              {displayLabs.map((inv) => <div key={inv.id} className="flex items-start gap-2.5">
                  <FlaskConical className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      {inv.test}{" "}
                      <span
    className={`ml-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${inv.result === "Abnormal" || inv.result === "High" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}
  >
                        {inv.result}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{inv.valueSummary}</div>
                  </div>
                </div>)}
            </div>
          </div>

          {
    /* CONSULTATION TIMELINE */
  }
          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 flex flex-col justify-between h-full">
            <div className="mb-3">
              <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Consultation Timeline
              </div>
              <div className="text-[11px] text-slate-400">Your consultation visiting history</div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {timelineSteps.map((step) => {
    const Icon = step.icon;
    return <div key={step.title} className="flex flex-col items-center">
                    <div className={`w-full rounded-xl border ${step.border} bg-white p-2 text-center shadow-2xs`}>
                      <div className="text-[10px] font-semibold text-teal-700">{step.date}</div>
                      <div className="text-[11px] font-bold text-slate-900 mt-0.5 leading-tight">{step.title}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">{step.subtitle}</div>
                      <span className={`inline-block mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold ${step.badge}`}>
                        {step.status}
                      </span>
                    </div>
                    <div className={`w-7 h-7 rounded-full ${step.dotBg} text-white flex items-center justify-center mt-2.5 shadow-xs`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                  </div>;
  })}
            </div>

            {
    /* Summary Pills Row */
  }
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-4 pt-3 border-t border-slate-100">
              <div className="bg-slate-50 rounded-xl p-2 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal-600 shrink-0" />
                <div>
                  <div className="text-xs font-extrabold text-slate-900">06</div>
                  <div className="text-[10px] text-slate-500">Total Visit</div>
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl p-2 flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-rose-500 shrink-0" />
                <div>
                  <div className="text-xs font-extrabold text-slate-900">04</div>
                  <div className="text-[10px] text-slate-500">Doctor Consult</div>
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl p-2 flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-purple-600 shrink-0" />
                <div>
                  <div className="text-xs font-extrabold text-slate-900">
                    {String(patient.investigations.length).padStart(2, "0")}
                  </div>
                  <div className="text-[10px] text-slate-500">Lab Tests</div>
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl p-2 flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                <div>
                  <div className="text-xs font-extrabold text-slate-900">01</div>
                  <div className="text-[10px] text-slate-500">Report Reviewed</div>
                </div>
              </div>
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-2 flex items-center gap-1.5 col-span-2 sm:col-span-1">
                <Heart className="w-4 h-4 text-emerald-600 shrink-0" />
                <div className="text-[9px] font-medium text-emerald-900 leading-tight">
                  Continuous critical care monitoring
                </div>
              </div>
            </div>
          </div>

          {
    /* VISIT SUMMARY */
  }
          <div
    onClick={() => setActiveModal("visit")}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && setActiveModal("visit")}
    className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 hover:border-sky-300 hover:shadow-md shadow-xs p-4 cursor-pointer transition-all flex flex-col justify-between h-full"
  >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Visit Summary
              </span>
              <span className="text-[10px] font-semibold text-sky-600">Overview →</span>
            </div>
            <div className="space-y-2.5 flex-1 flex flex-col justify-center">
              <div className="bg-slate-50/90 rounded-xl p-3 border border-slate-100 text-xs text-slate-600 leading-relaxed">
                {patient.ermSummary.historyOfPresentIllness || "No visit summary"}
              </div>
              <div className="bg-slate-50/90 rounded-xl p-3 border border-slate-100 text-xs text-slate-600 leading-relaxed">
                <strong className="text-slate-800 block mb-0.5">Latest Round Note:</strong>
                {patient.clinicalNotes[0]?.note || "Hemodynamically monitored; continue current ICU care plan."}
              </div>
            </div>
          </div>
        </div>

        {
    /* ROW 3: Prescription | Next Appointment + Messenger | Radiology */
  }
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
          {
    /* PRESCRIPTION */
  }
          <div
    onClick={() => setActiveModal("rx")}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && setActiveModal("rx")}
    className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 hover:border-sky-300 hover:shadow-md shadow-xs p-4 cursor-pointer transition-all flex flex-col h-full"
  >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Prescription
              </span>
              <span className="text-[10px] font-semibold text-sky-600">View Rx →</span>
            </div>

            <div className="space-y-2.5 flex-1 flex flex-col justify-between">
              {displayMeds.map((med) => <div key={med.id} className="flex items-start gap-2.5">
                  <Pill className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">{med.name}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {med.dosage} · {med.route} · {med.frequency}
                    </div>
                  </div>
                </div>)}
            </div>
          </div>

          {
    /* BOTTOM CENTER: Next Appointment + Messenger */
  }
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 h-full">
            {
    /* NEXT APPOINTMENT */
  }
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 flex flex-col h-full">
              <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-3">
                Next Appointment
              </div>
              <div className="bg-slate-50/90 rounded-xl p-4 flex-1 flex flex-col items-center justify-center text-center border border-slate-100">
                <div className="text-lg font-extrabold text-slate-900">Sun, 27 Dec</div>
                <div className="text-xs text-slate-500 mt-1">
                  Follow-up – 10:00 AM – {patient.bed}
                </div>
                <span className="mt-3 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                  • {patient.treatmentPlan[patient.treatmentPlan.length - 1]?.label || "Clinical Reassessment"}
                </span>
              </div>
            </div>

            {
    /* MESSENGER */
  }
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 flex flex-col h-full">
              <div className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">
                Messenger
              </div>

              <div className="flex-1 bg-slate-50/80 rounded-xl p-3 border border-slate-100 flex flex-col justify-between min-h-[150px]">
                <div className="space-y-2 max-h-28 overflow-y-auto pr-1">
                  {messages.map((m) => <div key={m.id} className="bg-white rounded-lg p-2 border border-slate-200/60 text-xs">
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span className="font-bold text-slate-700">{m.sender}</span>
                        <span>{m.time}</span>
                      </div>
                      <div className="text-slate-700 mt-0.5">{m.text}</div>
                    </div>)}
                </div>

                <form onSubmit={handleSendMessage} className="flex items-center gap-2 mt-2 bg-white rounded-xl border border-slate-200 px-2.5 py-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <input
    type="text"
    value={msgInput}
    onChange={(e) => setMsgInput(e.target.value)}
    placeholder="Message care team..."
    className="flex-1 text-xs bg-transparent outline-none text-slate-800"
  />
                  <button type="submit" className="text-teal-700 hover:text-teal-900 cursor-pointer">
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </div>
          </div>

          {
    /* RADIOLOGY */
  }
          <div
    onClick={() => setActiveModal("radiology")}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && setActiveModal("radiology")}
    className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 hover:border-sky-300 hover:shadow-md shadow-xs p-4 space-y-3 cursor-pointer transition-all flex flex-col justify-between h-full"
  >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Radiology
              </span>
              <span className="text-[10px] font-semibold text-sky-600">View Scans →</span>
            </div>

            <div className="space-y-3 my-auto">
              <div>
                <div className="text-xs font-bold text-slate-900">Impression</div>
                <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {radiologyDoc ? "summary" in radiologyDoc ? radiologyDoc.summary : radiologyDoc.valueSummary : "No acute abnormality. Continue current critical care monitoring."}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-900">Ultra sound</div>
                <div className="text-xs text-slate-600 mt-1">
                  Bedside POCUS: Bilateral B-lines, no pneumothorax
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {
    /* Add Alert Modal */
  }
      {showAddAlertModal && <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Add Clinical Alert — {patient.name}</h3>
              <button type="button" onClick={() => setShowAddAlertModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateAlert} className="p-5 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Alert Title *</label>
                <input
    type="text"
    required
    value={alertTitle}
    onChange={(e) => setAlertTitle(e.target.value)}
    placeholder="e.g., High Lactate / Low Urine Output"
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500"
  />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Details</label>
                <textarea
    rows={2}
    value={alertDetail}
    onChange={(e) => setAlertDetail(e.target.value)}
    placeholder="Additional clinical instructions..."
    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm outline-none focus:border-sky-500"
  />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddAlertModal(false)} className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold cursor-pointer">
                  Save Alert
                </button>
              </div>
            </form>
          </div>
        </div>}

      {
    /* 5 Dedicated OMR Box Modals */
  }
      <LaboratoryModal
    isOpen={activeModal === "lab"}
    patient={patient}
    onClose={() => setActiveModal("none")}
  />
      <PrescriptionModal
    isOpen={activeModal === "rx"}
    patient={patient}
    onClose={() => setActiveModal("none")}
  />
      <VisitSummaryModal
    isOpen={activeModal === "visit"}
    patient={patient}
    onClose={() => setActiveModal("none")}
  />
      <HigherAlertsModal
    isOpen={activeModal === "alerts"}
    patient={patient}
    alerts={alerts}
    onClose={() => setActiveModal("none")}
    onAddAlertClick={() => setShowAddAlertModal(true)}
    onAcknowledgeAlert={onAcknowledgeAlert}
    onDismissAlert={onDismissAlert}
    onEscalateAlert={onEscalateAlert}
  />
      <ConsultationFormModal
    isOpen={activeModal === "consult"}
    patient={patient}
    onClose={() => setActiveModal("none")}
    onSaveRecord={(payload) => onSaveConsultation(patient.id, payload)}
  />
      <RadiologyModal
    isOpen={activeModal === "radiology"}
    patient={patient}
    onClose={() => setActiveModal("none")}
  />
      <VitalDetailsModal
    isOpen={activeModal === "vitals"}
    patient={patient}
    onClose={() => setActiveModal("none")}
  />
    </div>;
};
export {
  PatientOMRView
};
