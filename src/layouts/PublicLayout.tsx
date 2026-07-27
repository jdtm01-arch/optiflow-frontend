import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="pt-13">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default PublicLayout;