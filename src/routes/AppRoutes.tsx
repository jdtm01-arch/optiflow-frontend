import { BrowserRouter, Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";

import Home from "../pages/Home";
import Automations from "../pages/Automations";
import Services from "../pages/Services";
import Cases from "../pages/Cases";
import Blog from "../pages/Blog";
import Contact from "../pages/Contact";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<PublicLayout />}>

          <Route path="/" element={<Home />} />

          <Route 
            path="/automatizaciones" 
            element={<Automations />} 
          />

          <Route 
            path="/servicios" 
            element={<Services />} 
          />

          <Route 
            path="/casos" 
            element={<Cases />} 
          />

          <Route 
            path="/blog" 
            element={<Blog />} 
          />

          <Route 
            path="/contacto" 
            element={<Contact />} 
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;