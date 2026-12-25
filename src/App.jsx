
// Session 43 - Components
// Session 44 - Tailwind CSS
// Session 51 - Shared layout and routing

import { Outlet } from "react-router";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {

  return (
    <div className="min-h-screen bg-lime-200
                    text-green-900 font-mono flex flex-col">
      
      <a href="#main-content" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main-content").focus();
      }}
        className="sr-only focus:not-sr-only focus:p-3 focus:bg-amber-300">
        Skip to content
      </a>

      <Header />

      <main id="main-content" tabIndex={-1} className="container mx-auto p-4 flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}