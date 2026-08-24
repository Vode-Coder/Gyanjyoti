import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import Toaster from "../components/Toaster";
import SearchOverlay from "../components/SearchOverlay";
import PersonalizationPanel from "../components/PersonalizationPanel";
import { RequireAuth } from "../components/RequireAuth";

import Home from "./Home";
import About from "./About";
import Departments from "./Departments";
import DepartmentDetails from "./DepartmentDetails";
import Clubs from "./Clubs";
import ClubDetails from "./ClubDetails";
import Sports from "./Sports";
import Events from "./Events";
import EventDetails from "./EventDetails";
import Library from "./Library";
import Seminars from "./Seminars";
import LectureRooms from "./LectureRooms";
import Laboratories from "./Laboratories";
import Achievements from "./Achievements";
import Notices from "./Notices";
import Placements from "./Placements";
import Faculty from "./Faculty";
import StudentShowcase from "./StudentShowcase";
import Alumni from "./Alumni";
import CampusMapPage from "./CampusMapPage";
import Gallery from "./Gallery";
import StudentLife from "./StudentLife";
import SearchResults from "./SearchResults";
import Contact from "./Contact";
import Login from "./Login";
import Register from "./Register";
import AdminDashboard from "./admin/AdminDashboard";
import NotFound from "./NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [personalizeOpen, setPersonalizeOpen] = useState(false);

  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-paper dark:bg-navy-950">
      <ScrollToTop />
      <Navbar onOpenSearch={() => setSearchOpen(true)} onOpenPersonalize={() => setPersonalizeOpen(true)} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/departments/:id" element={<DepartmentDetails />} />
          <Route path="/clubs" element={<Clubs />} />
          <Route path="/clubs/:id" element={<ClubDetails />} />
          <Route path="/sports" element={<Sports />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/library" element={<Library />} />
          <Route path="/seminars" element={<Seminars />} />
          <Route path="/rooms" element={<LectureRooms />} />
          <Route path="/laboratories" element={<Laboratories />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/placements" element={<Placements />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/students" element={<StudentShowcase />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/campus-map" element={<CampusMapPage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/student-life" element={<StudentLife />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/admin"
            element={
              <RequireAuth allowedRoles={["ADMIN", "CLUB_COORDINATOR"]}>
                <AdminDashboard />
              </RequireAuth>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
      <Toaster />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <PersonalizationPanel open={personalizeOpen} onClose={() => setPersonalizeOpen(false)} />
    </div>
  );
}
