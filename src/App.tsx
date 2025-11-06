import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { ScrollButtons } from "./components/ScrollButtons";
import { Landing } from "./pages/Landing";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Skills } from "./pages/Skills";
import { Projects } from "./pages/Projects";
import { Experience } from "./pages/Experience";
import { Contact } from "./pages/Contact";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-blue-50 font-['Poppins',sans-serif]">
        <Navbar />
        <ScrollButtons />
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          {/* Catch-all route for preview page and other paths */}
          <Route path="*" element={<Landing />} />
        </Routes>
      </div>
    </Router>
  );
}