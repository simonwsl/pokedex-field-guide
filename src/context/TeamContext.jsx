
// Session 50 - Shared state
// Shared team context

import { createContext, useContext } from "react";

import useTeam from "../hooks/useTeam.js";

const TeamContext = createContext(null);

export function TeamProvider({ children }) {

    const team = useTeam();

    return (

        <TeamContext.Provider value={team}>

            {children}

        </TeamContext.Provider>
    );
}

export function useTeamContext() {

    const context = useContext(TeamContext);

    if (!context) {

        throw new Error("useTeamContext must be used inside TeamProvider");
    }

    return context;

}
