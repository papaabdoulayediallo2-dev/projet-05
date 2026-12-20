import Accueil from "./page/Accueil";
import Contact from "./page/Contact";
import Catalogue from "./page/Catalogue";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#f8fafc] text-slate-800">
        <nav className="h-[50px] bg-[#0f172a] text-white">
          <div className="mx-auto flex h-full max-w-[750px] items-center justify-between px-0">
            <Link
              to="/"
              className="text-[16px] font-bold text-[#20d690] no-underline"
            >
              MonApp
            </Link>
            <div className="flex items-center gap-5 text-[13px]">
              <Link to="/" className="text-slate-300 no-underline hover:text-white">
                Accueil
              </Link>
              <Link
                to="/catalogue"
                className="text-slate-300 no-underline hover:text-white"
              >
                Catalogue
              </Link>
              <Link
                to="/contact"
                className="text-slate-300 no-underline hover:text-white"
              >
                Contact
              </Link>
            </div>
          </div>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}