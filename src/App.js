import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Collections from "./Components/Collections";
import Steps from "./Components/Steps";
import Creators from "./Components/Creators";
import Community from "./Components/Community";
import Footer from "./Components/Footer";
import AdminPage from "./pages/AdminPage";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Collections />
      <Steps />
      <Creators />
      <Community />
      <Footer />
    </>
  );
}

function App() {
  useEffect(() => {
    AOS.init();
    AOS.refresh();
  });

  return (
    <Router>
      <div className="relative">
        <nav className="fixed top-4 right-4 z-50">
          <Link
            to="/admin"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-lg transition-colors duration-200"
          >
            Admin Panel
          </Link>
        </nav>
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
