
// Session 46 - State and events
// Session 50 - Shared state
// Team builder page 

import { useState } from "react";

import { Link } from "react-router";

import { useTeamContext } from "../context/TeamContext.jsx";

import useTeamMembers from "../hooks/useTeamMembers.js";

import TeamSlot from "../components/TeamSlot.jsx";

import PokemonPicker from "../components/PokemonPicker.jsx";

// Team analysis
import TeamAnalysis from "../components/TeamAnalysis.jsx";
import { pokemonTypes } from "../utils/pokemonApi.js";

export default function TeamPage() {

    const {
        teamIds,
        teamCount,
        clearTeam
    } = useTeamContext();

    const {
        members,
        loading
    } = useTeamMembers(teamIds);

    const [confirmClear, setConfirmClear] = useState(false);

    function handleClearTeam() {

        clearTeam();
        setConfirmClear(false);
    }

    return (

        <section className="space-y-4">

            <h1 className="text-3xl font-bold">
                Team Builder
            </h1>

            <p>
                Build your team of up to 6 Pokemon.
            </p>

            {/* Team controls */}
            <div className="border-4 border-green-900 bg-amber-100 p-4 space-y-3">

                <div className="flex flex-wrap justify-between items-center gap-3">

                    <p role="status" className="font-bold">
                        Team: {teamCount}/6
                    </p>

                    <button type="button" disabled={teamCount === 0} onClick={() => setConfirmClear(true)} className="border-2 border-green-900 bg-red-200 px-3 py-2 font-bold disabled:opacity-50 disabled:cursor-not-allowed">
                        Clear Team
                    </button>

                </div>

                {/* Clear confirmation */}
                {confirmClear && teamCount > 0 && (

                    <div className="border-2 border-green-900 bg-red-100 p-3 space-y-3">

                        <p role="alert">
                            Remove all Pokemon from your team?
                        </p>

                        <div className="flex flex-wrap gap-2">

                            <button type="button" onClick={handleClearTeam} className="border-2 border-green-900 bg-red-200 px-3 py-2">
                                Yes, Clear Team
                            </button>

                            <button type="button" onClick={() => setConfirmClear(false)} className="border-2 border-green-900 bg-lime-100 px-3 py-2">
                                Cancel
                            </button>

                        </div>

                    </div>

                )}

                {teamCount === 0 && (

                    <p>
                        Your team is empty.
                        Add Pokemon from the picker below
                        or visit the Field Guide.
                    </p>

                )}

                <Link to="/" className="inline-block border-2 border-green-900 bg-blue-200 px-3 py-2">
                    Back to Field Guide
                </Link>

            </div>

            {loading && (

                <p role="status">
                    Loading team information...
                </p>

            )}

            {/* Six team slots */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">

                {Array.from({ length: 6 }, (_, index) => {

                    const pokemonId = teamIds[index];

                    const pokemon = members.find(item => item.id === pokemonId);
                    
                    return (

                        <TeamSlot key={index} slot={index + 1} pokemonId={pokemonId} pokemon={pokemon}/>

                    );
                })}

            </div>

            {/* Pokemon picker */}
            <PokemonPicker />

            {/* Team analysis */}
            <TeamAnalysis members={members.filter(pokemon => teamIds.includes(pokemon.id))} 
                          teamCount={teamCount} 
                          loading={loading || teamIds.some(id => !members.some(pokemon => pokemon.id == id))} />

        </section>
    );

}

// 6 slots layout 
// 