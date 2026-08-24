import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  Search,
  Moon,
  Sun,
  Menu,
  X,
  GraduationCap,
  ChevronDown,
  Radar,
  User,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";

const MEGA = {
  Academics: [
    { label: "Departments", to: "/departments" },
    { label: "Faculty Directory", to: "/faculty" },
    { label: "Laboratories", to: "/laboratories" },
    { label: "Lecture Rooms", to: "/rooms" },
  ],
  "Campus Life": [
    { label: "Clubs & Societies", to: "/clubs" },
    { label: "Sports", to: "/sports" },
    { label: "Gallery & Student Life", to: "/student-life" },
    { label: "Campus Map", to: "/campus-map" },
  ],
  Explore: [
    { label: "Events", to: "/events" },
    { label: "Library", to: "/library" },
    { label: "Seminars & Workshops", to: "/seminars" },
    { label: "Achievements", to: "/achievements" },
    { label: "Notices", to: "/notices" },
  ],
  Beyond: [
    { label: "Placements & Careers", to: "/placements" },
    { label: "Student Showcase", to: "/students" },
    { label: "Alumni", to: "/alumni" },
    { label: "About", to: "/about" },
  ],
};

const linkBase = "text-sm font-medium transition-colors";

export default function Navbar({ onOpenSearch, onOpenPersonalize }) {
  const { darkMode, toggleDarkMode, personalization } = useApp();
  const { user, logout, isCoordinator } = useAuth();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    await logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled
          ? "bg-paper/90 dark:bg-navy-950/90 backdrop-blur-md border-b border-ink/10 dark:border-white/10"
          : "bg-paper/60 dark:bg-navy-950/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink dark:bg-white text-paper dark:text-navy-950">
            <Radar size={18} strokeWidth={2.25} />
          </span>
          <span className="font-display font-semibold text-lg leading-none text-ink dark:text-white">
            Kestrel<span className="text-kestrel-500">.</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} px-3 py-2 rounded-lg ${isActive ? "text-kestrel-600 dark:text-kestrel-400" : "text-ink-soft dark:text-white/60 hover:text-ink dark:hover:text-white"}`
            }
          >
            Home
          </NavLink>
          {Object.entries(MEGA).map(([label, items]) => (
            <div key={label} className="relative group">
              <button
                className={`${linkBase} px-3 py-2 rounded-lg flex items-center gap-1 text-ink-soft dark:text-white/60 group-hover:text-ink dark:group-hover:text-white`}
              >
                {label}
                <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-0 top-full pt-2 w-56 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-150">
                <div className="rounded-xl border border-ink/10 dark:border-white/10 bg-paper dark:bg-navy-800 shadow-xl p-1.5">
                  {items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `block px-3 py-2 rounded-lg text-sm ${isActive ? "bg-kestrel-500/10 text-kestrel-600 dark:text-kestrel-400" : "text-ink-soft dark:text-white/70 hover:bg-ink/5 dark:hover:bg-white/5"}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `${linkBase} px-3 py-2 rounded-lg ${isActive ? "text-kestrel-600 dark:text-kestrel-400" : "text-ink-soft dark:text-white/60 hover:text-ink dark:hover:text-white"}`
            }
          >
            Contact
          </NavLink>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={onOpenSearch}
            aria-label="Open global search"
            className="flex items-center gap-2 rounded-full border border-ink/15 dark:border-white/15 px-3 py-2 text-ink-soft dark:text-white/50 hover:border-kestrel-400 hover:text-ink dark:hover:text-white transition-colors"
          >
            <Search size={16} />
            <span className="hidden md:inline text-xs">Search</span>
          </button>
          <button
            onClick={onOpenPersonalize}
            aria-label="Personalize your experience"
            className={`hidden sm:flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-colors ${
              personalization.branch
                ? "bg-amber-500 text-navy-950"
                : "border border-ink/15 dark:border-white/15 text-ink-soft dark:text-white/50 hover:border-amber-400"
            }`}
          >
            <GraduationCap size={15} />
            {personalization.branch ? personalization.branch.toUpperCase() : "For you"}
          </button>

          {/* User Profile / Auth Button */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 transition text-xs font-semibold"
              >
                <img
                  src={user.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"}
                  alt={user.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span className="hidden sm:inline max-w-[100px] truncate">{user.name}</span>
                <ChevronDown size={14} />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-ink/10 dark:border-white/10 bg-paper dark:bg-navy-800 shadow-xl p-1.5 z-50">
                  <div className="px-3 py-2 border-b border-ink/10 dark:border-white/10 mb-1">
                    <p className="font-semibold text-xs text-ink dark:text-white truncate">{user.name}</p>
                    <p className="text-[10px] text-amber-500 font-bold uppercase">{user.role}</p>
                  </div>
                  {isCoordinator && (
                    <Link
                      to="/admin"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-amber-500 hover:bg-amber-500/10"
                    >
                      <ShieldCheck size={14} />
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition text-left"
                  >
                    <LogOut size={14} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition shadow-sm"
            >
              <User size={14} />
              Sign In
            </Link>
          )}

          <button
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 dark:border-white/15 text-ink-soft dark:text-white/60 hover:text-ink dark:hover:text-white transition-colors"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 dark:border-white/15 text-ink"
          >
            <Menu size={18} className="dark:text-white" />
          </button>
        </div>
      </div>

      {mobileOpen &&
        createPortal(
          <div className="fixed inset-0 z-[100] lg:hidden">
            <div
              className="fixed inset-0 bg-navy-950/60 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <div className="fixed right-0 top-0 bottom-0 h-full w-[85%] max-w-sm bg-paper dark:bg-navy-900 shadow-2xl overflow-y-auto z-10 flex flex-col">
              <div className="flex items-center justify-between px-5 h-16 shrink-0 border-b border-ink/10 dark:border-white/10">
                <span className="font-display font-semibold text-ink dark:text-white">Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1 rounded-lg text-ink dark:text-white hover:bg-ink/5 dark:hover:bg-white/5 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-4 flex-1 overflow-y-auto">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenPersonalize();
                  }}
                  className="w-full mb-4 flex items-center gap-2 justify-center rounded-xl bg-amber-500 text-navy-950 font-semibold py-2.5 text-sm hover:bg-amber-400 transition-colors"
                >
                  <GraduationCap size={16} />
                  {personalization.branch ? "Update personalization" : "Personalize for me"}
                </button>
                <NavLink
                  to="/"
                  end
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-lg font-medium transition-colors ${
                      isActive
                        ? "bg-kestrel-500/10 text-kestrel-600 dark:text-kestrel-400"
                        : "text-ink dark:text-white hover:bg-ink/5 dark:hover:bg-white/5"
                    }`
                  }
                >
                  Home
                </NavLink>
                {Object.entries(MEGA).map(([label, items]) => (
                  <div key={label} className="mb-2">
                    <p className="px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-widest text-ink-soft dark:text-white/40">
                      {label}
                    </p>
                    {items.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `block px-3 py-2.5 rounded-lg transition-colors ${
                            isActive
                              ? "bg-kestrel-500/10 text-kestrel-600 dark:text-kestrel-400 font-medium"
                              : "text-ink-soft dark:text-white/70 hover:bg-ink/5 dark:hover:bg-white/5 hover:text-ink dark:hover:text-white"
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                ))}
                <NavLink
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-lg font-medium mt-2 border-t border-ink/10 dark:border-white/10 pt-4 transition-colors ${
                      isActive
                        ? "bg-kestrel-500/10 text-kestrel-600 dark:text-kestrel-400"
                        : "text-ink dark:text-white hover:bg-ink/5 dark:hover:bg-white/5"
                    }`
                  }
                >
                  Contact
                </NavLink>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
