import { createContext, useContext, useEffect, useMemo, useCallback, useState } from "react";
import { usePersistentState } from "../utils/storage";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // ---- Dark mode ----
  const [darkMode, setDarkMode] = usePersistentState("darkMode", false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);
  const toggleDarkMode = useCallback(() => setDarkMode((d) => !d), [setDarkMode]);

  // ---- Personalization ----
  const [personalization, setPersonalization] = usePersistentState("personalization", {
    branch: null,
    year: null,
  });
  const setBranchYear = useCallback(
    (branch, year) => setPersonalization({ branch, year }),
    [setPersonalization]
  );
  const resetPersonalization = useCallback(
    () => setPersonalization({ branch: null, year: null }),
    [setPersonalization]
  );

  // ---- Submission stores (frontend-only "backend") ----
  const [clubApplications, setClubApplications] = usePersistentState("clubApplications", []);
  const [eventRegistrations, setEventRegistrations] = usePersistentState("eventRegistrations", []);
  const [contactMessages, setContactMessages] = usePersistentState("contactMessages", []);

  const addClubApplication = useCallback(
    (application) => setClubApplications((list) => [...list, application]),
    [setClubApplications]
  );

  const registerForEvent = useCallback(
    (registration) => {
      let duplicate = false;
      setEventRegistrations((list) => {
        duplicate = list.some(
          (r) => r.eventId === registration.eventId && r.email.toLowerCase() === registration.email.toLowerCase()
        );
        if (duplicate) return list;
        return [...list, registration];
      });
      return !duplicate;
    },
    [setEventRegistrations]
  );

  const isRegisteredForEvent = useCallback(
    (eventId, email) =>
      eventRegistrations.some(
        (r) => r.eventId === eventId && r.email.toLowerCase() === (email || "").toLowerCase()
      ),
    [eventRegistrations]
  );

  const addContactMessage = useCallback(
    (message) => setContactMessages((list) => [...list, message]),
    [setContactMessages]
  );

  // ---- Toasts ----
  const [toasts, setToasts] = useState([]);
  const pushToast = useCallback((text, tone = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  }, []);
  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);

  const value = useMemo(
    () => ({
      darkMode,
      toggleDarkMode,
      personalization,
      setBranchYear,
      resetPersonalization,
      clubApplications,
      addClubApplication,
      eventRegistrations,
      registerForEvent,
      isRegisteredForEvent,
      contactMessages,
      addContactMessage,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      darkMode,
      toggleDarkMode,
      personalization,
      setBranchYear,
      resetPersonalization,
      clubApplications,
      addClubApplication,
      eventRegistrations,
      registerForEvent,
      isRegisteredForEvent,
      contactMessages,
      addContactMessage,
      toasts,
      pushToast,
      dismissToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
