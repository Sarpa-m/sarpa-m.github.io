import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import "./App.css";

function Portfolio() {
  return (
    <div className="portfolio">
      <a href="#main-content" className="skip-link">Pular para o conteúdo</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Contact />
      </main>
      <footer className="pf-footer">
        <div className="pf-container pf-footer__inner">
          <p>© {new Date().getFullYear()} Maurício Sarpa</p>
          <p className="pf-footer__domain">sarpa.dev</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
