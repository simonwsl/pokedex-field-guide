
// Session 51 - React Router

import { createHashRouter } from "react-router";

import App from "./App.jsx";
import FieldGuide from "./pages/FieldGuide.jsx";
import PokemonPage from "./pages/PokemonPage.jsx";
import TeamPage from "./pages/TeamPage.jsx";
import ComparePage from "./pages/ComparePage.jsx";
import QuizPage from "./pages/QuizPage.jsx";
import NotFound from "./pages/NotFound.jsx";

const router = createHashRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <FieldGuide />
            },
            {
                path: "pokemon/:id",
                element: <PokemonPage />
            },
            {
                path: "team",
                element: <TeamPage />
            },
            {
                path: "compare",
                element: <ComparePage />
            },
            {
                path: "quiz",
                element: <QuizPage />
            },
            {
                path: "*",
                element: <NotFound />
            },
        ]
    }
]);

export default router;

// createHashRouter used as per assignment's recommendation
// hash-based routing for straightforward deploy