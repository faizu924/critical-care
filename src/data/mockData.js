const UNIT_CAPACITIES = {
  ICU: { total: 8, color: "#2563eb", ring: "#0ea5e9", bg: "bg-blue-50", text: "text-blue-700" },
  HDU: { total: 4, color: "#059669", ring: "#10b981", bg: "bg-emerald-50", text: "text-emerald-700" },
  CCU: { total: 2, color: "#7c3aed", ring: "#8b5cf6", bg: "bg-purple-50", text: "text-purple-700" },
  NICU: { total: 3, color: "#d97706", ring: "#f59e0b", bg: "bg-amber-50", text: "text-amber-700" },
  PICU: { total: 1, color: "#0284c7", ring: "#06b6d4", bg: "bg-sky-50", text: "text-sky-700" }
};
const INITIAL_PATIENTS = [
  {
    id: "p-1",
    uhid: "123456-000001",
    bed: "ICU-01",
    name: "Mr. Arun Kumar",
    initial: "A",
    avatarBg: "bg-purple-100",
    avatarText: "text-purple-700",
    ageDisplay: "58 / M",
    gender: "M",
    unit: "ICU",
    department: "Critical Care",
    diagnosis: "Sepsis with ARDS",
    admittedOn: "24 Dec 2026, 08:45 AM",
    attendingDoctor: "Dr. Smith",
    lengthOfStay: "2 Days",
    allergies: "Penicillin",
    bloodGroup: "O+",
    status: "Critical",
    onVentilator: true,
    onOxygen: true,
    onInotropes: true,
    onCRRT: false,
    vitals: { hr: 112, sbp: 98, dbp: 60, spo2: 92, temp: 36.9, rr: 22 },
    vitalsHistory: [
      { time: "04:00", hr: 118, sbp: 92, dbp: 56, spo2: 89, temp: 37.4, rr: 26 },
      { time: "06:00", hr: 115, sbp: 95, dbp: 58, spo2: 91, temp: 37.2, rr: 24 },
      { time: "08:00", hr: 110, sbp: 99, dbp: 62, spo2: 93, temp: 37, rr: 22 },
      { time: "09:30", hr: 114, sbp: 97, dbp: 60, spo2: 92, temp: 36.9, rr: 23 },
      { time: "10:24", hr: 112, sbp: 98, dbp: 60, spo2: 92, temp: 36.9, rr: 22 }
    ],
    investigations: [
      { id: "inv-1", test: "ABG", result: "Abnormal", valueSummary: "pH 7.31, PaO2 64 mmHg, Lactate 2.8", dateTime: "25 Dec, 09:15 PM" },
      { id: "inv-2", test: "CBC", result: "Normal", valueSummary: "WBC 10.4 \xD710\xB3/\xB5L, Hb 11.8 g/dL", dateTime: "25 Dec, 08:30 PM" },
      { id: "inv-3", test: "CRP", result: "High", valueSummary: "142 mg/L (Ref < 5)", dateTime: "25 Dec, 06:20 PM" },
      { id: "inv-4", test: "Chest X-Ray", result: "Completed", valueSummary: "Bilateral patchy alveolar infiltrates", dateTime: "24 Dec, 05:40 PM" }
    ],
    medications: [
      { id: "med-1", name: "Norepinephrine", dosage: "4 mcg/min", route: "IV", frequency: "Continuous Infusion", status: "Active" },
      { id: "med-2", name: "Meropenem", dosage: "1 g", route: "IV", frequency: "8 hourly", status: "Active" },
      { id: "med-3", name: "Vancomycin", dosage: "1 g", route: "IV", frequency: "12 hourly", status: "Active" },
      { id: "med-4", name: "Pantoprazole", dosage: "40 mg", route: "IV", frequency: "OD", status: "Active" }
    ],
    treatmentPlan: [
      { id: "tp-1", label: "Continue mechanical ventilation (ARDS protocol)", completed: true },
      { id: "tp-2", label: "IV antibiotics (broad spectrum)", completed: true },
      { id: "tp-3", label: "Maintain hemodynamic stability (vasopressor support)", completed: true },
      { id: "tp-4", label: "Repeat ABG and review in 6 hours", completed: false }
    ],
    careTeam: [
      { id: "ct-1", name: "Dr. Smith", role: "Consultant \u2013 Critical Care", phone: "+91 98401 22100", ext: "Ext. 4102", avatarColor: "bg-blue-100 text-blue-700" },
      { id: "ct-2", name: "Ms. Kavya", role: "ICU Nurse", phone: "+91 98401 22108", ext: "Ext. 4118", avatarColor: "bg-purple-100 text-purple-700" },
      { id: "ct-3", name: "Mr. Rajesh", role: "Respiratory Therapist", phone: "+91 98401 22115", ext: "Ext. 4125", avatarColor: "bg-teal-100 text-teal-700" }
    ],
    clinicalNotes: [
      { id: "cn-1", dateTime: "26 Dec 2026, 10:00 AM", author: "Dr. Smith", note: "Ventilator settings adjusted (PEEP 10, FiO2 60%). Oxygenation improving." },
      { id: "cn-2", dateTime: "26 Dec 2026, 08:30 AM", author: "Ms. Kavya", note: "Norepinephrine titrated to 4 mcg/min. MAP maintained > 65 mmHg." },
      { id: "cn-3", dateTime: "25 Dec 2026, 09:15 PM", author: "Dr. Smith", note: "ABG reviewed, PaO2 improved. Continue current ARDS protective plan." }
    ],
    orders: [
      { id: "ord-1", orderName: "Repeat Arterial Blood Gas (ABG)", category: "Lab", priority: "STAT", status: "Ordered", orderedAt: "26 Dec, 10:15 AM" },
      { id: "ord-2", orderName: "Portable Chest X-Ray (AP)", category: "Imaging", priority: "Urgent", status: "In Progress", orderedAt: "26 Dec, 09:30 AM" },
      { id: "ord-3", orderName: "Serum Procalcitonin", category: "Lab", priority: "Routine", status: "Completed", orderedAt: "25 Dec, 08:00 PM" }
    ],
    documents: [
      { id: "doc-1", title: "ICU Admission & Consent Form", type: "Consent Form", date: "24 Dec 2026", size: "420 KB", summary: "Signed informed consent for ICU admission, mechanical ventilation, and central venous line placement." },
      { id: "doc-2", title: "Chest Radiograph Report", type: "Imaging", date: "24 Dec 2026", size: "1.8 MB", summary: "Bilateral diffuse airspace opacities consistent with ARDS; ETT tip 3.5 cm above carina." },
      { id: "doc-3", title: "Microbiology Blood Culture (Prelim)", type: "Lab Report", date: "25 Dec 2026", size: "310 KB", summary: "Gram-negative bacilli isolated; final sensitivities pending." }
    ],
    ermSummary: {
      chiefComplaint: "Progressive dyspnea, high-grade fever, and hypotension for 48 hours.",
      historyOfPresentIllness: "58-year-old male admitted from ED with community-acquired pneumonia progressing to septic shock and moderate-to-severe ARDS.",
      pastMedicalHistory: "Type 2 Diabetes Mellitus (10 yrs), Hypertension. Known allergy to Penicillin.",
      physicalExam: "Intubated, sedated (RASS -2). Bilateral coarse crepitations. Warm extremities on Norepinephrine 4 mcg/min."
    }
  },
  {
    id: "p-2",
    uhid: "123456-000002",
    bed: "ICU-02",
    name: "Mrs. Priya Kumar",
    initial: "P",
    avatarBg: "bg-pink-100",
    avatarText: "text-pink-700",
    ageDisplay: "46 / F",
    gender: "F",
    unit: "ICU",
    department: "General Surgery",
    diagnosis: "Post-Op (Major Surgery)",
    admittedOn: "23 Dec 2026, 02:15 PM",
    attendingDoctor: "Dr. Meenakshi R.",
    lengthOfStay: "3 Days",
    allergies: "None Known",
    bloodGroup: "A+",
    status: "Stable",
    onVentilator: false,
    onOxygen: true,
    onInotropes: false,
    onCRRT: false,
    vitals: { hr: 96, sbp: 112, dbp: 70, spo2: 97, temp: 36.8, rr: 18 },
    vitalsHistory: [
      { time: "04:00", hr: 100, sbp: 108, dbp: 68, spo2: 96, temp: 37, rr: 19 },
      { time: "06:00", hr: 98, sbp: 110, dbp: 70, spo2: 97, temp: 36.9, rr: 18 },
      { time: "08:00", hr: 95, sbp: 114, dbp: 72, spo2: 97, temp: 36.8, rr: 18 },
      { time: "10:24", hr: 96, sbp: 112, dbp: 70, spo2: 97, temp: 36.8, rr: 18 }
    ],
    investigations: [
      { id: "inv-21", test: "CBC", result: "Normal", valueSummary: "Hb 10.9 g/dL, WBC 8.2 \xD710\xB3/\xB5L", dateTime: "26 Dec, 07:00 AM" },
      { id: "inv-22", test: "Renal Panel", result: "Normal", valueSummary: "Cr 0.8 mg/dL, K+ 4.1 mEq/L", dateTime: "26 Dec, 07:00 AM" }
    ],
    medications: [
      { id: "med-21", name: "Ceftriaxone", dosage: "1 g", route: "IV", frequency: "12 hourly", status: "Active" },
      { id: "med-22", name: "Paracetamol", dosage: "1 g", route: "IV", frequency: "8 hourly", status: "Active" },
      { id: "med-23", name: "Enoxaparin", dosage: "40 mg", route: "SC", frequency: "OD", status: "Active" }
    ],
    treatmentPlan: [
      { id: "tp-21", label: "Post-op pain management & early mobilization", completed: true },
      { id: "tp-22", label: "Wound dressing inspection", completed: true },
      { id: "tp-23", label: "Plan step-down to HDU if stable", completed: false }
    ],
    careTeam: [
      { id: "ct-21", name: "Dr. Meenakshi R.", role: "Consultant \u2013 Surgery", phone: "+91 98401 22120", ext: "Ext. 4140", avatarColor: "bg-pink-100 text-pink-700" },
      { id: "ct-22", name: "Ms. Anitha", role: "ICU Nurse", phone: "+91 98401 22122", ext: "Ext. 4142", avatarColor: "bg-teal-100 text-teal-700" }
    ],
    clinicalNotes: [
      { id: "cn-21", dateTime: "26 Dec 2026, 09:00 AM", author: "Dr. Meenakshi R.", note: "Abdominal drain output minimal. Bowel sounds returning. Ready for oral sips." }
    ],
    orders: [
      { id: "ord-21", orderName: "Start Clear Liquid Diet", category: "Procedure", priority: "Routine", status: "Completed", orderedAt: "26 Dec, 09:05 AM" }
    ],
    documents: [
      { id: "doc-21", title: "Operative Notes \u2013 Laparotomy", type: "Referral", date: "23 Dec 2026", size: "540 KB", summary: "Uneventful exploratory laparotomy with hemostasis achieved." }
    ],
    ermSummary: {
      chiefComplaint: "Post-operative monitoring following major abdominal surgery.",
      historyOfPresentIllness: "Admitted to ICU post-op for hemodynamic monitoring and pain control.",
      pastMedicalHistory: "Hypothyroidism on Levothyroxine 50 mcg.",
      physicalExam: "Alert, oriented, vitals stable on 2L nasal cannula. Surgical dressing clean and dry."
    }
  },
  {
    id: "p-3",
    uhid: "123456-000003",
    bed: "HDU-01",
    name: "Mr. Karthik Raj",
    initial: "K",
    avatarBg: "bg-indigo-100",
    avatarText: "text-indigo-700",
    ageDisplay: "64 / M",
    gender: "M",
    unit: "HDU",
    department: "Pulmonology",
    diagnosis: "Pneumonia",
    admittedOn: "22 Dec 2026, 11:20 AM",
    attendingDoctor: "Dr. Smith",
    lengthOfStay: "4 Days",
    allergies: "Sulfa Drugs",
    bloodGroup: "B+",
    status: "Stable",
    onVentilator: false,
    onOxygen: true,
    onInotropes: false,
    onCRRT: false,
    vitals: { hr: 88, sbp: 120, dbp: 76, spo2: 96, temp: 36.7, rr: 18 },
    vitalsHistory: [
      { time: "04:00", hr: 92, sbp: 118, dbp: 74, spo2: 94, temp: 37.1, rr: 20 },
      { time: "08:00", hr: 90, sbp: 122, dbp: 76, spo2: 95, temp: 36.8, rr: 19 },
      { time: "10:24", hr: 88, sbp: 120, dbp: 76, spo2: 96, temp: 36.7, rr: 18 }
    ],
    investigations: [
      { id: "inv-31", test: "Chest X-Ray", result: "Completed", valueSummary: "Resolving right lower zone consolidation", dateTime: "26 Dec, 08:10 AM" },
      { id: "inv-32", test: "CRP", result: "High", valueSummary: "48 mg/L (trending down from 110)", dateTime: "26 Dec, 07:30 AM" }
    ],
    medications: [
      { id: "med-31", name: "Azithromycin", dosage: "500 mg", route: "PO", frequency: "OD", status: "Active" },
      { id: "med-32", name: "Budesonide Neb", dosage: "0.5 mg", route: "INH", frequency: "12 hourly", status: "Active" }
    ],
    treatmentPlan: [
      { id: "tp-31", label: "Wean supplemental O2 to room air", completed: true },
      { id: "tp-32", label: "Chest physiotherapy twice daily", completed: false }
    ],
    careTeam: [
      { id: "ct-31", name: "Dr. Smith", role: "Consultant \u2013 Critical Care", phone: "+91 98401 22100", ext: "Ext. 4102", avatarColor: "bg-blue-100 text-blue-700" },
      { id: "ct-32", name: "Mr. Rajesh", role: "Respiratory Therapist", phone: "+91 98401 22115", ext: "Ext. 4125", avatarColor: "bg-teal-100 text-teal-700" }
    ],
    clinicalNotes: [
      { id: "cn-31", dateTime: "26 Dec 2026, 09:40 AM", author: "Dr. Smith", note: "Afebrile for 24h. Maintaining SpO2 96% on minimal O2." }
    ],
    orders: [
      { id: "ord-31", orderName: "Incentive Spirometry Q4H", category: "Procedure", priority: "Routine", status: "In Progress", orderedAt: "26 Dec, 08:00 AM" }
    ],
    documents: [
      { id: "doc-31", title: "Sputum Culture Report", type: "Lab Report", date: "24 Dec 2026", size: "240 KB", summary: "Streptococcus pneumoniae sensitive to macrolides." }
    ],
    ermSummary: {
      chiefComplaint: "Productive cough and fever for 5 days.",
      historyOfPresentIllness: "Admitted with right lower lobe community-acquired pneumonia.",
      pastMedicalHistory: "COPD (GOLD II), ex-smoker.",
      physicalExam: "Comfortable, speaking in full sentences. Occasional crackles right base."
    }
  },
  {
    id: "p-4",
    uhid: "123456-000004",
    bed: "CCU-01",
    name: "Ms. Divya Prakash",
    initial: "D",
    avatarBg: "bg-fuchsia-100",
    avatarText: "text-fuchsia-700",
    ageDisplay: "49 / F",
    gender: "F",
    unit: "CCU",
    department: "Cardiology",
    diagnosis: "Acute Coronary Syndrome",
    admittedOn: "25 Dec 2026, 10:15 PM",
    attendingDoctor: "Dr. Arvind N.",
    lengthOfStay: "1 Day",
    allergies: "Aspirin (Desensitized)",
    bloodGroup: "AB+",
    status: "Critical",
    onVentilator: false,
    onOxygen: true,
    onInotropes: true,
    onCRRT: false,
    vitals: { hr: 104, sbp: 110, dbp: 68, spo2: 95, temp: 36.6, rr: 20 },
    vitalsHistory: [
      { time: "04:00", hr: 110, sbp: 104, dbp: 64, spo2: 94, temp: 36.6, rr: 22 },
      { time: "08:00", hr: 106, sbp: 108, dbp: 66, spo2: 95, temp: 36.6, rr: 20 },
      { time: "10:24", hr: 104, sbp: 110, dbp: 68, spo2: 95, temp: 36.6, rr: 20 }
    ],
    investigations: [
      { id: "inv-41", test: "Troponin I", result: "High", valueSummary: "2.45 ng/mL (Elevated)", dateTime: "26 Dec, 06:00 AM" },
      { id: "inv-42", test: "12-Lead ECG", result: "Abnormal", valueSummary: "Anterior ST-T changes, sinus tachycardia", dateTime: "26 Dec, 09:50 AM" }
    ],
    medications: [
      { id: "med-41", name: "Heparin Infusion", dosage: "800 U/hr", route: "IV", frequency: "Continuous", status: "Active" },
      { id: "med-42", name: "Ticagrelor", dosage: "90 mg", route: "PO", frequency: "12 hourly", status: "Active" },
      { id: "med-43", name: "Atorvastatin", dosage: "80 mg", route: "PO", frequency: "HS", status: "Active" }
    ],
    treatmentPlan: [
      { id: "tp-41", label: "Continuous telemetry & serial Troponin", completed: true },
      { id: "tp-42", label: "Coronary angiogram scheduled today", completed: false }
    ],
    careTeam: [
      { id: "ct-41", name: "Dr. Arvind N.", role: "Consultant \u2013 Cardiology", phone: "+91 98401 22130", ext: "Ext. 4150", avatarColor: "bg-purple-100 text-purple-700" },
      { id: "ct-42", name: "Ms. Rekha", role: "CCU Nurse", phone: "+91 98401 22135", ext: "Ext. 4155", avatarColor: "bg-rose-100 text-rose-700" }
    ],
    clinicalNotes: [
      { id: "cn-41", dateTime: "26 Dec 2026, 10:19 AM", author: "Dr. Arvind N.", note: "HR elevated at 104 bpm. Pain-free on nitroglycerin drip. Cath lab slot confirmed." }
    ],
    orders: [
      { id: "ord-41", orderName: "2D Echocardiogram Bedside", category: "Imaging", priority: "STAT", status: "In Progress", orderedAt: "26 Dec, 10:05 AM" }
    ],
    documents: [
      { id: "doc-41", title: "Cath Lab Pre-Procedure Checklist", type: "Consent Form", date: "26 Dec 2026", size: "380 KB", summary: "NPO since 06:00 AM; groin prepped, consent signed." }
    ],
    ermSummary: {
      chiefComplaint: "Retrosternal chest pain radiating to left arm.",
      historyOfPresentIllness: "Presented with NSTEMI; initiated on dual antiplatelet and heparin.",
      pastMedicalHistory: "Hypertension, Dyslipidemia.",
      physicalExam: "Alert, mild anxiety, S1 S2 normal, no murmurs, lungs clear."
    }
  },
  {
    id: "p-5",
    uhid: "123456-010001",
    bed: "NICU-01",
    name: "Baby of Janani",
    initial: "J",
    avatarBg: "bg-sky-100",
    avatarText: "text-sky-700",
    ageDisplay: "3 Days / M",
    gender: "M",
    unit: "NICU",
    department: "Neonatology",
    diagnosis: "Prematurity (32 weeks)",
    admittedOn: "23 Dec 2026, 04:10 AM",
    attendingDoctor: "Dr. Lakshmi S.",
    lengthOfStay: "3 Days",
    allergies: "None",
    bloodGroup: "O+",
    status: "Stable",
    onVentilator: false,
    onOxygen: true,
    onInotropes: false,
    onCRRT: false,
    vitals: { hr: 148, sbp: 60, dbp: 40, spo2: 95, temp: 36.7, rr: 44 },
    vitalsHistory: [
      { time: "06:00", hr: 150, sbp: 58, dbp: 38, spo2: 94, temp: 36.7, rr: 46 },
      { time: "10:24", hr: 148, sbp: 60, dbp: 40, spo2: 95, temp: 36.7, rr: 44 }
    ],
    investigations: [
      { id: "inv-51", test: "Serum Bilirubin", result: "Normal", valueSummary: "7.2 mg/dL (within phototherapy threshold)", dateTime: "26 Dec, 08:00 AM" }
    ],
    medications: [
      { id: "med-51", name: "Caffeine Citrate", dosage: "10 mg", route: "IV", frequency: "OD", status: "Active" }
    ],
    treatmentPlan: [
      { id: "tp-51", label: "Maintain incubator thermoregulation", completed: true },
      { id: "tp-52", label: "Trophic feeds via OG tube (EBM 5 mL Q3H)", completed: true }
    ],
    careTeam: [
      { id: "ct-51", name: "Dr. Lakshmi S.", role: "Consultant \u2013 Neonatology", phone: "+91 98401 22140", ext: "Ext. 4160", avatarColor: "bg-amber-100 text-amber-700" }
    ],
    clinicalNotes: [
      { id: "cn-51", dateTime: "26 Dec 2026, 08:45 AM", author: "Dr. Lakshmi S.", note: "Tolerating trophic feeds well. On CPAP 5 cmH2O, FiO2 25%." }
    ],
    orders: [
      { id: "ord-51", orderName: "Daily Weight & Head Circumference", category: "Procedure", priority: "Routine", status: "Completed", orderedAt: "26 Dec, 07:00 AM" }
    ],
    documents: [
      { id: "doc-51", title: "Birth & APGAR Summary", type: "Referral", date: "23 Dec 2026", size: "290 KB", summary: "Born at 32+2 weeks, birth weight 1.65 kg, APGAR 7/8." }
    ],
    ermSummary: {
      chiefComplaint: "Preterm neonate admitted for respiratory support and feeding.",
      historyOfPresentIllness: "Delivered via emergency LSCS at 32 weeks gestation.",
      pastMedicalHistory: "Nil.",
      physicalExam: "Active, pink on CPAP, good tone and cry."
    }
  },
  {
    id: "p-6",
    uhid: "123456-000006",
    bed: "ICU-04",
    name: "Mr. Vinoth K",
    initial: "V",
    avatarBg: "bg-amber-100",
    avatarText: "text-amber-700",
    ageDisplay: "55 / M",
    gender: "M",
    unit: "ICU",
    department: "Critical Care",
    diagnosis: "Septic Shock & AKI",
    admittedOn: "25 Dec 2026, 06:00 PM",
    attendingDoctor: "Dr. Smith",
    lengthOfStay: "1 Day",
    allergies: "None Known",
    bloodGroup: "A-",
    status: "Critical",
    onVentilator: true,
    onOxygen: true,
    onInotropes: true,
    onCRRT: true,
    vitals: { hr: 118, sbp: 88, dbp: 58, spo2: 93, temp: 37.8, rr: 24 },
    vitalsHistory: [
      { time: "06:00", hr: 122, sbp: 84, dbp: 54, spo2: 91, temp: 38.1, rr: 26 },
      { time: "10:24", hr: 118, sbp: 88, dbp: 58, spo2: 93, temp: 37.8, rr: 24 }
    ],
    investigations: [
      { id: "inv-61", test: "Serum Creatinine", result: "High", valueSummary: "3.6 mg/dL, K+ 5.4 mEq/L", dateTime: "26 Dec, 08:30 AM" }
    ],
    medications: [
      { id: "med-61", name: "Norepinephrine", dosage: "8 mcg/min", route: "IV", frequency: "Continuous", status: "Active" },
      { id: "med-62", name: "Vasopressin", dosage: "0.03 U/min", route: "IV", frequency: "Continuous", status: "Active" }
    ],
    treatmentPlan: [
      { id: "tp-61", label: "Initiate CRRT for refractory acidosis & AKI", completed: true },
      { id: "tp-62", label: "Titrate vasopressors for MAP \u2265 65 mmHg", completed: false }
    ],
    careTeam: [
      { id: "ct-61", name: "Dr. Smith", role: "Consultant \u2013 Critical Care", phone: "+91 98401 22100", ext: "Ext. 4102", avatarColor: "bg-blue-100 text-blue-700" }
    ],
    clinicalNotes: [
      { id: "cn-61", dateTime: "26 Dec 2026, 10:16 AM", author: "Dr. Smith", note: "BP low at 88/58 mmHg. Fluid bolus 250 mL given, CRRT running smoothly." }
    ],
    orders: [
      { id: "ord-61", orderName: "CRRT Filter Check & Lactate", category: "Lab", priority: "STAT", status: "Ordered", orderedAt: "26 Dec, 10:18 AM" }
    ],
    documents: [],
    ermSummary: {
      chiefComplaint: "Hypotension and oliguria.",
      historyOfPresentIllness: "Urosepsis complicated by septic shock and acute kidney injury.",
      pastMedicalHistory: "CKD Stage 2.",
      physicalExam: "Intubated, dual vasopressors, CRRT via right femoral dialysis catheter."
    }
  },
  {
    id: "p-7",
    uhid: "123456-000007",
    bed: "PICU-01",
    name: "Baby Arjun",
    initial: "B",
    avatarBg: "bg-violet-100",
    avatarText: "text-violet-700",
    ageDisplay: "2 / M",
    gender: "M",
    unit: "PICU",
    department: "Pediatrics",
    diagnosis: "Respiratory Distress",
    admittedOn: "25 Dec 2026, 09:30 PM",
    attendingDoctor: "Dr. Lakshmi S.",
    lengthOfStay: "1 Day",
    allergies: "None Known",
    bloodGroup: "B+",
    status: "Stable",
    onVentilator: false,
    onOxygen: true,
    onInotropes: false,
    onCRRT: false,
    vitals: { hr: 132, sbp: 84, dbp: 52, spo2: 95, temp: 37.1, rr: 34 },
    vitalsHistory: [
      { time: "06:00", hr: 138, sbp: 82, dbp: 50, spo2: 93, temp: 37.4, rr: 38 },
      { time: "10:24", hr: 132, sbp: 84, dbp: 52, spo2: 95, temp: 37.1, rr: 34 }
    ],
    investigations: [
      { id: "inv-71", test: "Viral PCR Panel", result: "Abnormal", valueSummary: "RSV Positive", dateTime: "26 Dec, 07:00 AM" }
    ],
    medications: [
      { id: "med-71", name: "Salbutamol Neb", dosage: "2.5 mg", route: "INH", frequency: "4 hourly", status: "Active" }
    ],
    treatmentPlan: [
      { id: "tp-71", label: "High-flow nasal cannula (HFNC) 8 L/min", completed: true }
    ],
    careTeam: [
      { id: "ct-71", name: "Dr. Lakshmi S.", role: "Consultant \u2013 Pediatrics", phone: "+91 98401 22140", ext: "Ext. 4160", avatarColor: "bg-amber-100 text-amber-700" }
    ],
    clinicalNotes: [
      { id: "cn-71", dateTime: "26 Dec 2026, 09:30 AM", author: "Dr. Lakshmi S.", note: "Work of breathing reduced on HFNC." }
    ],
    orders: [],
    documents: [],
    ermSummary: {
      chiefComplaint: "Wheezing and tachypnea.",
      historyOfPresentIllness: "RSV bronchiolitis.",
      pastMedicalHistory: "Nil.",
      physicalExam: "Alert, mild subcostal retractions, good air entry."
    }
  },
  {
    id: "p-8",
    uhid: "123456-000005",
    bed: "ICU-03",
    name: "Mrs. Harini Ramesh",
    initial: "H",
    avatarBg: "bg-emerald-100",
    avatarText: "text-emerald-700",
    ageDisplay: "52 / F",
    gender: "F",
    unit: "ICU",
    department: "Pulmonology",
    diagnosis: "COPD Exacerbation",
    admittedOn: "24 Dec 2026, 01:00 PM",
    attendingDoctor: "Dr. Smith",
    lengthOfStay: "2 Days",
    allergies: "None",
    bloodGroup: "O-",
    status: "Stable",
    onVentilator: true,
    onOxygen: true,
    onInotropes: false,
    onCRRT: false,
    vitals: { hr: 84, sbp: 124, dbp: 78, spo2: 94, temp: 36.7, rr: 18 },
    vitalsHistory: [
      { time: "08:00", hr: 86, sbp: 126, dbp: 80, spo2: 93, temp: 36.7, rr: 19 },
      { time: "10:24", hr: 84, sbp: 124, dbp: 78, spo2: 94, temp: 36.7, rr: 18 }
    ],
    investigations: [],
    medications: [
      { id: "med-81", name: "Hydrocortisone", dosage: "100 mg", route: "IV", frequency: "8 hourly", status: "Active" }
    ],
    treatmentPlan: [
      { id: "tp-81", label: "Spontaneous breathing trial (SBT) today", completed: false }
    ],
    careTeam: [],
    clinicalNotes: [],
    orders: [],
    documents: [],
    ermSummary: {
      chiefComplaint: "Worsening breathlessness.",
      historyOfPresentIllness: "Acute hypercapnic respiratory failure.",
      pastMedicalHistory: "COPD.",
      physicalExam: "On PSV weaning mode."
    }
  },
  {
    id: "p-9",
    uhid: "123456-000301",
    bed: "ICU-05",
    name: "Mr. Charumathi John",
    initial: "C",
    avatarBg: "bg-cyan-100",
    avatarText: "text-cyan-700",
    ageDisplay: "61 / M",
    gender: "M",
    unit: "ICU",
    department: "Neurology",
    diagnosis: "Ischemic Stroke",
    admittedOn: "24 Dec 2026, 05:10 PM",
    attendingDoctor: "Dr. Smith",
    lengthOfStay: "2 Days",
    allergies: "None",
    bloodGroup: "A+",
    status: "Stable",
    onVentilator: true,
    onOxygen: true,
    onInotropes: false,
    onCRRT: false,
    vitals: { hr: 76, sbp: 138, dbp: 82, spo2: 98, temp: 36.8, rr: 16 },
    vitalsHistory: [],
    investigations: [],
    medications: [],
    treatmentPlan: [],
    careTeam: [],
    clinicalNotes: [],
    orders: [],
    documents: [],
    ermSummary: {
      chiefComplaint: "Right-sided weakness.",
      historyOfPresentIllness: "Left MCA infarct post-thrombolysis.",
      pastMedicalHistory: "Hypertension.",
      physicalExam: "GCS E4VTM6."
    }
  },
  {
    id: "p-10",
    uhid: "123456-000302",
    bed: "ICU-06",
    name: "Ms. Sowmya Kumar",
    initial: "S",
    avatarBg: "bg-teal-100",
    avatarText: "text-teal-700",
    ageDisplay: "39 / F",
    gender: "F",
    unit: "ICU",
    department: "Medical Oncology",
    diagnosis: "Febrile Neutropenia",
    admittedOn: "25 Dec 2026, 11:00 AM",
    attendingDoctor: "Dr. Meenakshi R.",
    lengthOfStay: "1 Day",
    allergies: "None",
    bloodGroup: "B+",
    status: "Stable",
    onVentilator: true,
    onOxygen: true,
    onInotropes: true,
    onCRRT: false,
    vitals: { hr: 98, sbp: 110, dbp: 68, spo2: 97, temp: 37.3, rr: 19 },
    vitalsHistory: [],
    investigations: [],
    medications: [],
    treatmentPlan: [],
    careTeam: [],
    clinicalNotes: [],
    orders: [],
    documents: [],
    ermSummary: {
      chiefComplaint: "Fever post chemotherapy.",
      historyOfPresentIllness: "Neutropenic sepsis.",
      pastMedicalHistory: "Ca Breast.",
      physicalExam: "Isolation precautions."
    }
  },
  {
    id: "p-11",
    uhid: "123456-010002",
    bed: "HDU-02",
    name: "Mr. Malathi Joseph",
    initial: "M",
    avatarBg: "bg-lime-100",
    avatarText: "text-lime-700",
    ageDisplay: "67 / F",
    gender: "F",
    unit: "HDU",
    department: "General Medicine",
    diagnosis: "DKA Recovery",
    admittedOn: "25 Dec 2026, 07:30 AM",
    attendingDoctor: "Dr. Smith",
    lengthOfStay: "1 Day",
    allergies: "None",
    bloodGroup: "O+",
    status: "Stable",
    onVentilator: false,
    onOxygen: false,
    onInotropes: false,
    onCRRT: true,
    vitals: { hr: 82, sbp: 118, dbp: 72, spo2: 98, temp: 36.6, rr: 17 },
    vitalsHistory: [],
    investigations: [],
    medications: [],
    treatmentPlan: [],
    careTeam: [],
    clinicalNotes: [],
    orders: [],
    documents: [],
    ermSummary: {
      chiefComplaint: "Hyperglycemia and vomiting.",
      historyOfPresentIllness: "Diabetic ketoacidosis, anion gap closed.",
      pastMedicalHistory: "T1DM.",
      physicalExam: "Alert, hydrated."
    }
  },
  {
    id: "p-12",
    uhid: "123456-010003",
    bed: "HDU-03",
    name: "Mr. Senthil Nathan",
    initial: "S",
    avatarBg: "bg-orange-100",
    avatarText: "text-orange-700",
    ageDisplay: "54 / M",
    gender: "M",
    unit: "HDU",
    department: "Orthopaedics",
    diagnosis: "Polytrauma Post-Op",
    admittedOn: "24 Dec 2026, 09:00 PM",
    attendingDoctor: "Dr. Meenakshi R.",
    lengthOfStay: "2 Days",
    allergies: "None",
    bloodGroup: "A+",
    status: "Stable",
    onVentilator: false,
    onOxygen: true,
    onInotropes: false,
    onCRRT: false,
    vitals: { hr: 85, sbp: 122, dbp: 76, spo2: 97, temp: 36.9, rr: 18 },
    vitalsHistory: [],
    investigations: [],
    medications: [],
    treatmentPlan: [],
    careTeam: [],
    clinicalNotes: [],
    orders: [],
    documents: [],
    ermSummary: {
      chiefComplaint: "RTA femur fracture fixation.",
      historyOfPresentIllness: "Post-ORIF monitoring.",
      pastMedicalHistory: "Nil.",
      physicalExam: "Stable."
    }
  },
  {
    id: "p-13",
    uhid: "123456-010004",
    bed: "CCU-02",
    name: "Mr. Raghavan P.",
    initial: "R",
    avatarBg: "bg-rose-100",
    avatarText: "text-rose-700",
    ageDisplay: "70 / M",
    gender: "M",
    unit: "CCU",
    department: "Cardiology",
    diagnosis: "Atrial Fibrillation",
    admittedOn: "25 Dec 2026, 03:45 PM",
    attendingDoctor: "Dr. Arvind N.",
    lengthOfStay: "1 Day",
    allergies: "None",
    bloodGroup: "B-",
    status: "Stable",
    onVentilator: false,
    onOxygen: false,
    onInotropes: true,
    onCRRT: false,
    vitals: { hr: 92, sbp: 116, dbp: 74, spo2: 96, temp: 36.7, rr: 18 },
    vitalsHistory: [],
    investigations: [],
    medications: [],
    treatmentPlan: [],
    careTeam: [],
    clinicalNotes: [],
    orders: [],
    documents: [],
    ermSummary: {
      chiefComplaint: "Palpitations.",
      historyOfPresentIllness: "AF with RVR rate controlled on Amiodarone.",
      pastMedicalHistory: "HTN.",
      physicalExam: "Rate 92 bpm."
    }
  },
  {
    id: "p-14",
    uhid: "123456-010005",
    bed: "NICU-02",
    name: "Baby of Deepa",
    initial: "D",
    avatarBg: "bg-yellow-100",
    avatarText: "text-yellow-700",
    ageDisplay: "2 Days / F",
    gender: "F",
    unit: "NICU",
    department: "Neonatology",
    diagnosis: "Neonatal Jaundice",
    admittedOn: "24 Dec 2026, 10:00 AM",
    attendingDoctor: "Dr. Lakshmi S.",
    lengthOfStay: "2 Days",
    allergies: "None",
    bloodGroup: "O+",
    status: "Stable",
    onVentilator: false,
    onOxygen: false,
    onInotropes: false,
    onCRRT: false,
    vitals: { hr: 142, sbp: 62, dbp: 42, spo2: 98, temp: 36.8, rr: 40 },
    vitalsHistory: [],
    investigations: [],
    medications: [],
    treatmentPlan: [],
    careTeam: [],
    clinicalNotes: [],
    orders: [],
    documents: [],
    ermSummary: {
      chiefComplaint: "Hyperbilirubinemia.",
      historyOfPresentIllness: "Receiving double-surface phototherapy.",
      pastMedicalHistory: "Term delivery.",
      physicalExam: "Active."
    }
  }
];
const INITIAL_ALERTS = [
  {
    id: "al-1",
    patientId: "p-1",
    bed: "ICU-01",
    patientName: "Mr. Arun Kumar",
    message: "SpO\u2082 dropped to 92%",
    timeAgo: "2 min ago",
    severity: "high",
    acknowledged: false
  },
  {
    id: "al-2",
    patientId: "p-4",
    bed: "CCU-01",
    patientName: "Ms. Divya Prakash",
    message: "HR elevated (104 bpm)",
    timeAgo: "5 min ago",
    severity: "medium",
    acknowledged: false
  },
  {
    id: "al-3",
    patientId: "p-6",
    bed: "ICU-04",
    patientName: "Mr. Vinoth K",
    message: "BP low (88/58 mmHg)",
    timeAgo: "8 min ago",
    severity: "medium",
    acknowledged: false
  }
];
const INITIAL_PENDING_TASKS = [
  { id: "pt-1", label: "Review morning ABG results (3)", count: 3, completed: false, unit: "ICU", details: "ICU-01 Mr. Arun Kumar, ICU-04 Mr. Vinoth K, ICU-03 Mrs. Harini Ramesh" },
  { id: "pt-2", label: "Reassess ventilator settings (2)", count: 2, completed: false, unit: "ICU", details: "ICU-01 PEEP titration & ICU-03 SBT readiness" },
  { id: "pt-3", label: "Plan for step-down (4)", count: 4, completed: false, unit: "HDU", details: "ICU-02 Mrs. Priya Kumar, HDU-01 Mr. Karthik Raj, HDU-02, HDU-03" },
  { id: "pt-4", label: "Pending investigations (5)", count: 5, completed: false, unit: "CCU", details: "Portable CXR, 2D Echo, Lactate, Procalcitonin, Blood Culture" }
];
const INITIAL_APPOINTMENTS = [
  { id: "ap-1", patientId: "p-1", uhid: "123456-000001", patientName: "Mr. Arun Kumar", initial: "A", avatarBg: "bg-emerald-100 text-emerald-700", time: "09:00 AM", date: 26, priority: "High", status: "Completed", type: "Consultation", patientCategory: "In Patients", unit: "ICU", department: "Medical Oncology", doctor: "Dr. Meenakshi R.", notes: "ICU morning critical care rounds completed." },
  { id: "ap-2", patientId: "p-5", uhid: "123456-010001", patientName: "Mrs. Janani Arun", initial: "J", avatarBg: "bg-emerald-100 text-emerald-700", time: "09:00 AM", date: 26, priority: "High", status: "Completed", type: "Follow-up", patientCategory: "Out Patients", unit: "NICU", department: "Medical Oncology", doctor: "Dr. Meenakshi R.", notes: "Post-NICU maternal follow-up." },
  { id: "ap-3", patientId: "p-2", uhid: "123456-000002", patientName: "Mrs. Priya Kumar", initial: "P", avatarBg: "bg-emerald-100 text-emerald-700", time: "09:15 AM", date: 26, priority: "Normal", status: "In Progress", type: "Procedure", patientCategory: "In Patients", unit: "ICU", department: "Medical Oncology", doctor: "Dr. Meenakshi R.", notes: "Post-op surgical wound & drain review." },
  { id: "ap-4", patientId: "p-3", uhid: "123456-000003", patientName: "Mr. Karthik Raj", initial: "K", avatarBg: "bg-emerald-100 text-emerald-700", time: "09:30 AM", date: 26, priority: "Normal", status: "Scheduled", type: "Consultation", patientCategory: "In Patients", unit: "HDU", department: "Medical Oncology", doctor: "Dr. Meenakshi R.", notes: "Pulmonology step-down assessment." },
  { id: "ap-5", patientId: "p-4", uhid: "123456-000004", patientName: "Ms. Divya Prakash", initial: "D", avatarBg: "bg-emerald-100 text-emerald-700", time: "09:45 AM", date: 26, priority: "High", status: "Scheduled", type: "Emergency", patientCategory: "Emergency", unit: "CCU", department: "Medical Oncology", doctor: "Dr. Meenakshi R.", notes: "Urgent cardiology & cath lab pre-op review." },
  { id: "ap-6", patientId: "p-8", uhid: "123456-000005", patientName: "Mrs. Harini Ramesh", initial: "H", avatarBg: "bg-emerald-100 text-emerald-700", time: "10:00 AM", date: 26, priority: "Normal", status: "Scheduled", type: "Consultation", patientCategory: "In Patients", unit: "ICU", department: "Medical Oncology", doctor: "Dr. Meenakshi R.", notes: "Weaning protocol evaluation." },
  { id: "ap-7", patientId: "p-9", uhid: "123456-000301", patientName: "Mr. Charumathi John", initial: "C", avatarBg: "bg-emerald-100 text-emerald-700", time: "10:00 AM", date: 26, priority: "High", status: "Scheduled", type: "Surgery", patientCategory: "Emergency", unit: "ICU", department: "Medical Oncology", doctor: "Dr. Meenakshi R.", notes: "Neurology critical care consult." },
  { id: "ap-8", patientId: "p-10", uhid: "123456-000302", patientName: "Ms. Sowmya Kumar", initial: "S", avatarBg: "bg-emerald-100 text-emerald-700", time: "10:15 AM", date: 26, priority: "Normal", status: "Rescheduled", type: "Follow-up", patientCategory: "Out Patients", unit: "ICU", department: "Medical Oncology", doctor: "Dr. Meenakshi R.", notes: "Rescheduled pending ANC count." },
  { id: "ap-9", patientId: "p-11", uhid: "123456-010002", patientName: "Mr. Malathi Joseph", initial: "M", avatarBg: "bg-emerald-100 text-emerald-700", time: "10:15 AM", date: 26, priority: "Normal", status: "Rescheduled", type: "Consultation", patientCategory: "Out Patients", unit: "HDU", department: "Medical Oncology", doctor: "Dr. Meenakshi R.", notes: "Rescheduled to afternoon slot." }
];
INITIAL_APPOINTMENTS[4].type = "Procedure";
const INITIAL_TREATMENTS = [
  { id: "tr-1", patientId: "p-1", patientName: "Mr. Arun Kumar", initial: "A", avatarBg: "bg-purple-100 text-purple-700", treatment: "IV Antibiotics", category: "Medication", department: "Critical Care", startDate: "24 Dec 2026", duration: "2 Days", progress: 75, status: "Ongoing", notes: "Meropenem 1g Q8H + Vancomycin 1g Q12H" },
  { id: "tr-2", patientId: "p-2", patientName: "Mrs. Priya Kumar", initial: "P", avatarBg: "bg-pink-100 text-pink-700", treatment: "Post-Op Care", category: "Procedure", department: "General Surgery", startDate: "23 Dec 2026", duration: "3 Days", progress: 60, status: "Ongoing", notes: "Surgical site dressing & drain monitoring" },
  { id: "tr-3", patientId: "p-3", patientName: "Mr. Karthik Raj", initial: "K", avatarBg: "bg-indigo-100 text-indigo-700", treatment: "Ventilation Support", category: "Monitoring", department: "ICU", startDate: "22 Dec 2026", duration: "5 Days", progress: 85, status: "Ongoing", notes: "Weaning to low-flow oxygen" },
  { id: "tr-4", patientId: "p-4", patientName: "Ms. Divya Prakash", initial: "D", avatarBg: "bg-fuchsia-100 text-fuchsia-700", treatment: "Physiotherapy", category: "Rehabilitation", department: "Rehabilitation", startDate: "24 Dec 2026", duration: "1 Day", progress: 40, status: "Ongoing", notes: "Bedside cardiac rehabilitation" },
  { id: "tr-5", patientId: "p-6", patientName: "Mr. Vinoth K", initial: "V", avatarBg: "bg-amber-100 text-amber-700", treatment: "CRRT Dialysis", category: "Therapy", department: "Critical Care", startDate: "25 Dec 2026", duration: "2 Days", progress: 50, status: "Due for Review", notes: "Continuous renal replacement therapy" },
  { id: "tr-6", patientId: "p-8", patientName: "Mrs. Harini Ramesh", initial: "H", avatarBg: "bg-emerald-100 text-emerald-700", treatment: "IV Steroids & Nebs", category: "Medication", department: "Pulmonology", startDate: "24 Dec 2026", duration: "2 Days", progress: 90, status: "Ongoing", notes: "Hydrocortisone tapering" }
];
const INITIAL_TREATMENT_SCHEDULE = [
  { id: "ts-1", time: "09:00 AM", treatment: "IV Antibiotics", patientName: "Mr. Arun Kumar", patientId: "p-1", completed: true },
  { id: "ts-2", time: "10:30 AM", treatment: "Wound Dressing", patientName: "Mrs. Priya Kumar", patientId: "p-2", completed: true },
  { id: "ts-3", time: "01:00 PM", treatment: "Physiotherapy", patientName: "Ms. Divya Prakash", patientId: "p-4", completed: false },
  { id: "ts-4", time: "03:30 PM", treatment: "Procedure Review", patientName: "Mr. Karthik Raj", patientId: "p-3", completed: false }
];
const INITIAL_FOLLOW_UPS = [
  { id: "fu-1", patientId: "p-3", patientName: "Mr. Karthik Raj", label: "Review on 27 Dec", date: "27 Dec 2026", doctor: "Dr. Smith", completed: false },
  { id: "fu-2", patientId: "p-8", patientName: "Mrs. Harini Ramesh", label: "Follow-up on 28 Dec", date: "28 Dec 2026", doctor: "Dr. Smith", completed: false },
  { id: "fu-3", patientId: "p-1", patientName: "Mr. Arun Kumar", label: "Treatment Review on 29 Dec", date: "29 Dec 2026", doctor: "Dr. Smith", completed: false }
];
const INITIAL_REPORTS = [
  {
    id: "rep-1",
    title: "Patient Summary Report",
    reportType: "Patient Summary",
    department: "All Departments",
    dateRange: "22 Dec 2026 \u2013 28 Dec 2026",
    generatedAt: "28 Dec 2026, 10:20 AM",
    summaryRows: [
      { label: "Total Patients", value: "248" },
      { label: "Critical Care Admissions", value: "48" },
      { label: "Discharges", value: "40" },
      { label: "Average Length of Stay", value: "3.4 Days" }
    ]
  },
  {
    id: "rep-2",
    title: "Department-wise Report",
    reportType: "Department Report",
    department: "Critical Care",
    dateRange: "22 Dec 2026 \u2013 28 Dec 2026",
    generatedAt: "27 Dec 2026, 04:15 PM",
    summaryRows: [
      { label: "General Medicine", value: "56 Patients" },
      { label: "General Surgery", value: "48 Patients" },
      { label: "Cardiology", value: "34 Patients" }
    ]
  },
  {
    id: "rep-3",
    title: "Procedure Report",
    reportType: "Procedure Report",
    department: "ICU & CCU",
    dateRange: "22 Dec 2026 \u2013 28 Dec 2026",
    generatedAt: "27 Dec 2026, 11:40 AM",
    summaryRows: [
      { label: "Total Procedures", value: "32" },
      { label: "Intubations / Ventilator", value: "12" },
      { label: "Central Lines / CRRT", value: "8" }
    ]
  },
  {
    id: "rep-4",
    title: "Investigation Report",
    reportType: "Investigation Report",
    department: "All Departments",
    dateRange: "22 Dec 2026 \u2013 28 Dec 2026",
    generatedAt: "26 Dec 2026, 05:30 PM",
    summaryRows: [
      { label: "Total Investigations", value: "186" },
      { label: "ABG Panels", value: "64" },
      { label: "Imaging (CXR / CT)", value: "42" }
    ]
  }
];
const DEPARTMENT_SUMMARY = [
  { department: "General Medicine", patients: 56, admissions: 12, discharges: 10, procedures: 6 },
  { department: "General Surgery", patients: 48, admissions: 10, discharges: 8, procedures: 7 },
  { department: "Gynaecology", patients: 42, admissions: 9, discharges: 9, procedures: 5 },
  { department: "Orthopaedics", patients: 36, admissions: 7, discharges: 6, procedures: 4 },
  { department: "Cardiology", patients: 34, admissions: 6, discharges: 5, procedures: 6 }
];
const MONTHLY_TREND = [
  { month: "Jul", admissions: 28, discharges: 20 },
  { month: "Aug", admissions: 35, discharges: 27 },
  { month: "Sep", admissions: 38, discharges: 29 },
  { month: "Oct", admissions: 44, discharges: 35 },
  { month: "Nov", admissions: 54, discharges: 41 },
  { month: "Dec", admissions: 60, discharges: 49 }
];
export {
  DEPARTMENT_SUMMARY,
  INITIAL_ALERTS,
  INITIAL_APPOINTMENTS,
  INITIAL_FOLLOW_UPS,
  INITIAL_PATIENTS,
  INITIAL_PENDING_TASKS,
  INITIAL_REPORTS,
  INITIAL_TREATMENTS,
  INITIAL_TREATMENT_SCHEDULE,
  MONTHLY_TREND,
  UNIT_CAPACITIES
};
