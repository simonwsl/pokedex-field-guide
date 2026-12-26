
// Session 43 - Components
// Session 44 - Tailwind CSS
// Session 51 - Shared layout and routing

import useTheme from "./hooks/useTheme.js";

import { Outlet, useLocation } from "react-router";

import { useEffect } from "react";

import Header from "./components/Header.jsx";

import Footer from "./components/Footer.jsx";

export default function App() {

  // Shared theme
  const { theme, toggleTheme } = useTheme();

  /* Accessible page titles */
  const location = useLocation();

  useEffect(() => {

    const path = location.pathname;

    let title = "Page Not Found";

    if (path === "/") {

      title = "Field Guide";

    } else if (path.startsWith("/pokemon/")) {

      title = "Pokemon Details";

    } else if (path === "/team") {

      title = "Team Builder";

    } else if (path === "/compare") {

      title = "Compare Pokemon";

    } else if (path === "/quiz") {

      title = "Pokemon Quiz";

    }

    document.title = `${title} | Pokedex Field Guide`;
  
  }, [location.pathname]);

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

      <Header theme={theme} toggleTheme={toggleTheme} />

      <main id="main-content" tabIndex={-1} className="container mx-auto p-4 flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}