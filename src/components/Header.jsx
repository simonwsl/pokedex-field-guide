
// Session 43 - Header component
// Session 44 - Tailwind styling
// Session 51 - Navigation

import { NavLink } from "react-router"; // provide active navigation state automatically

import { useTeamContext } from "../context/TeamContext.jsx";

export default function Header({ theme, toggleTheme }) {

    const { teamCount } = useTeamContext();

    const linkStyle = ({ isActive }) => `inline-block border-2 border-green-900 text-green-900 px-3 py-2 ${isActive ? "bg-amber-300 font-bold underline" : "bg-amber-100 hover:bg-amber-200"}`;

    return (
        <header className="bg-green-900 text-amber-100 p-4">

            <div className="container mx-auto space-y-4">

                <p className="text-2xl font-bold">
                    Pokedex Field Guide
                </p>

                <p className="text-sm">
                    Discover, compare and build your Pokemon team.
                </p>

                {/* Theme toggle */}
                <button type="button" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} className="border-2 border-green-900 bg-amber-300 hover:bg-amber-400 text-green-900 px-3 py-2 font-bold">
                    {theme === "dark" ? "☀ Light mode" : "☾ Dark mode"}
                </button>

                <nav aria-label="Main navigation" className="flex flex-wrap gap-2 text-green-900">

                    <NavLink to="/" end className={linkStyle}>
                        Field Guide
                    </NavLink>

                    <NavLink to="/team" className={linkStyle}>
                        Team Builder ({teamCount}/6)
                    </NavLink>

                    <NavLink to="/compare" className={linkStyle}>
                        Compare
                    </NavLink>

                    <NavLink to="/quiz" className={linkStyle}>
                        Quiz
                    </NavLink>

                </nav>

            </div>

        </header>
    )
}