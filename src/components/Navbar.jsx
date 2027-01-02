import { useEffect, useState } from "react";
import {
  Activity,
  BarChart3,
  Bell,
  CalendarDays,
  ClipboardCheck,
  HeartPulse,
  LayoutDashboard,
  Menu,
  Search,
  UserCheck,
  Users,
  X
} from "lucide-react";
const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "appointments", label: "Appointments", icon: CalendarDays },
  { id: "patients", label: "Patients", icon: Users },
  { id: "treatment", label: "Treatment", icon: ClipboardCheck },
  { id: "critical-care", label: "Critical Care", icon: HeartPulse },
  { id: "reports", label: "Reports", icon: BarChart3 }
];
const Navbar = ({
  activeTab,
  onSelectTab,
  alerts,
  patients,
  onSelectPatient,
  onAcknowledgeAlert
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const unreadAlerts = alerts.filter((a) => !a.acknowledged);
  const filteredPatients = searchQuery.trim() ? patients.filter(
    (p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.bed.toLowerCase().includes(searchQuery.toLowerCase()) || p.uhid.toLowerCase().includes(searchQuery.toLowerCase()) || p.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())
  ) : patients.slice(0, 5);
  const renderNavLinks = () => NAV_ITEMS.map((item) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;
    return <button
      key={item.id}
      type="button"
      onClick={() => onSelectTab(item.id)}
      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${isActive ? "bg-teal-50 text-teal-800 border border-teal-200/80 shadow-xs" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent"}`}
    >
          <Icon className={`w-4 h-4 ${isActive ? "text-teal-600" : "text-slate-500"}`} />
          <span>{item.label}</span>
        </button>;
  });
  return <>
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 min-h-16 py-2 flex items-center justify-between gap-3 sm:gap-4">
        {
    /* Brand Logo */
  }
        <button
    type="button"
    onClick={() => onSelectTab("dashboard")}
    className="flex flex-col items-start text-left group cursor-pointer shrink-0"
  >
          <img
    src="/bloomlife-logo.png"
    alt="BloomLife Hospital"
    className="h-8 sm:h-9 w-auto object-contain group-hover:opacity-90 transition-opacity"
  />
          <span className="text-[10px] sm:text-[11px] font-bold tracking-tight text-slate-600 leading-tight mt-0.5 whitespace-nowrap">
            Critical Care Unit Dashboard
          </span>
        </button>

        {
    /* Center Navigation (shown at top when at top of page) */
  }
        {!isScrolled && <nav className="hidden lg:flex items-center gap-1.5">
            {renderNavLinks()}
          </nav>}

        {
    /* Right Actions */
  }
        <div className="flex items-center gap-2.5 relative">
          {
    /* Global Search */
  }
          <button
    type="button"
    onClick={() => {
      setSearchOpen((prev) => !prev);
      setNotifOpen(false);
      setProfileOpen(false);
    }}
    title="Global Patient & Bed Search"
    className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200/80 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
  >
            <Search className="w-4 h-4" />
          </button>

          {
    /* Notifications */
  }
          <button
    type="button"
    onClick={() => {
      setNotifOpen((prev) => !prev);
      setSearchOpen(false);
      setProfileOpen(false);
    }}
    title="Critical Care Notifications"
    className="relative w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200/80 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
  >
            <Bell className="w-4 h-4" />
            {unreadAlerts.length > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                {unreadAlerts.length}
              </span>}
          </button>

          {
    /* Doctor Avatar */
  }
          <button
    type="button"
    onClick={() => {
      setProfileOpen((prev) => !prev);
      setSearchOpen(false);
      setNotifOpen(false);
      setMobileMenuOpen(false);
    }}
    title="Dr. Smith — Consultant Critical Care"
    className="w-9 h-9 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer shadow-xs"
  >
            DS
          </button>

          {/* Mobile Hamburger Menu Button (three lines, visible only on mobile) */}
          <button
    type="button"
    onClick={() => {
      setMobileMenuOpen((prev) => !prev);
      setSearchOpen(false);
      setNotifOpen(false);
      setProfileOpen(false);
    }}
    aria-label="Toggle navigation menu"
    aria-expanded={mobileMenuOpen}
    className="md:hidden w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200/80 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
  >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {
    /* Search Popover */
  }
          {searchOpen && <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50">
              <div className="flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2 mb-2">
                <Search className="w-4 h-4 text-slate-400" />
                <input
    type="text"
    autoFocus
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    placeholder="Search patient, bed (ICU-01), UHID..."
    className="bg-transparent text-sm w-full outline-none text-slate-800 placeholder:text-slate-400"
  />
                {searchQuery && <button
    type="button"
    onClick={() => setSearchQuery("")}
    className="text-slate-400 hover:text-slate-600 cursor-pointer"
  >
                    <X className="w-3.5 h-3.5" />
                  </button>}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-2 py-1">
                {searchQuery ? "Matching Patients" : "Quick Jump to Patients"}
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
                {filteredPatients.length === 0 ? <div className="py-6 text-center text-sm text-slate-500">No matching patients found.</div> : filteredPatients.map((p) => <button
    key={p.id}
    type="button"
    onClick={() => {
      onSelectPatient(p.id);
      setSearchOpen(false);
      setSearchQuery("");
    }}
    className="w-full flex items-center justify-between px-2.5 py-2 hover:bg-slate-50 rounded-xl text-left transition-colors cursor-pointer"
  >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-7 h-7 rounded-full ${p.avatarBg} ${p.avatarText} text-xs font-bold flex items-center justify-center`}>
                          {p.initial}
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-slate-800">{p.name}</div>
                          <div className="text-xs text-slate-500">
                            {p.bed} · {p.diagnosis}
                          </div>
                        </div>
                      </div>
                      <span
    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${p.status === "Critical" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}
  >
                        {p.status}
                      </span>
                    </button>)}
              </div>
            </div>}

          {
    /* Notifications Popover */
  }
          {notifOpen && <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50">
              <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-100">
                <span className="text-sm font-bold text-slate-800">Critical Alerts ({unreadAlerts.length})</span>
                <button
    type="button"
    onClick={() => setNotifOpen(false)}
    className="text-slate-400 hover:text-slate-600 cursor-pointer"
  >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto space-y-2 mt-2">
                {alerts.map((al) => <div
    key={al.id}
    className={`p-2.5 rounded-xl border transition-colors ${al.acknowledged ? "bg-slate-50 border-slate-200/70 opacity-65" : al.severity === "high" ? "bg-rose-50 border-rose-200/70" : "bg-amber-50 border-amber-200/70"}`}
  >
                    <div className="flex items-start justify-between gap-2">
                      <button
    type="button"
    onClick={() => {
      onSelectPatient(al.patientId);
      setNotifOpen(false);
    }}
    className="text-left cursor-pointer"
  >
                        <div className="text-xs font-bold text-slate-800 hover:underline">
                          {al.bed} – {al.patientName}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">{al.message}</div>
                      </button>
                      <span className="text-[11px] text-slate-400 shrink-0">{al.timeAgo}</span>
                    </div>
                    {!al.acknowledged && <div className="mt-2 flex justify-end gap-2">
                        <button
    type="button"
    onClick={() => onAcknowledgeAlert(al.id)}
    className="text-[11px] font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
  >
                          Acknowledge
                        </button>
                      </div>}
                  </div>)}
              </div>
            </div>}

          {
    /* Profile Popover */
  }
          {profileOpen && <div className="absolute right-0 top-12 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 z-50">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center">
                  DS
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Dr. Smith</div>
                  <div className="text-xs text-slate-500">Consultant – Critical Care</div>
                </div>
              </div>
              <div className="py-2.5 space-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-emerald-600" /> Shift Status
                  </span>
                  <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">On Duty</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-blue-600" /> Assigned Patients
                  </span>
                  <span className="font-semibold text-slate-800">{patients.length} Active</span>
                </div>
              </div>
              <button
    type="button"
    onClick={() => {
      setProfileOpen(false);
      onSelectTab("dashboard");
    }}
    className="w-full mt-1 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold cursor-pointer"
  >
                View My Critical Care Rounds
              </button>
            </div>}
        </div>
      </div>

      {/* Mobile Dropdown Navigation (opened via three-line hamburger, mobile only) */}
      {mobileMenuOpen && <nav className="md:hidden border-t border-slate-100 bg-white px-4 py-2.5 space-y-1 shadow-md">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-colors ${isActive ? "bg-teal-50 text-teal-800 border border-teal-200/80" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent"}`}
            >
                  <Icon className={`w-4 h-4 ${isActive ? "text-teal-600" : "text-slate-500"}`} />
                  <span>{item.label}</span>
                </button>;
          })}
        </nav>}

      {
    /* Tablet Navigation (hidden on mobile, shown on tablet md..lg) */
  }
      <div className="hidden md:flex lg:hidden items-center gap-1 overflow-x-auto px-4 py-2 border-t border-slate-100 bg-white">
        {NAV_ITEMS.map((item) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;
    return <button
      key={item.id}
      type="button"
      onClick={() => onSelectTab(item.id)}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 cursor-pointer ${isActive ? "bg-teal-50 text-teal-800 border border-teal-200" : "text-slate-600"}`}
    >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>;
  })}
      </div>
    </header>

    {
    /* Bottom Navigation Dock (appears instantly when scrolled down) */
  }
    {isScrolled && <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 hidden lg:flex items-center gap-1.5 bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-xl rounded-2xl px-3 py-2">
        {renderNavLinks()}
      </nav>}
    </>;
};
export {
  Navbar
};
