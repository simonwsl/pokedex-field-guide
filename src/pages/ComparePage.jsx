
// Compare Pokemon
// Session 47 - Derived data
// Session 50 - Shared state
// Session 51 - URL search parameters

import { useMemo } from "react";

import { useSearchParams } from "react-router";

import { useTeamContext } from "../context/TeamContext.jsx";

import useTeamMembers from "../hooks/useTeamMembers.js";

import classroomPokemon from "../classroom-pokemon.json";

import CompareCard from "../components/CompareCard.jsx";

import CompareStats from "../components/CompareStats.jsx";

import TypeMatchup from "../components/TypeMatchup.jsx";

// Keep selected IDs stable between renders
function useCompareIds(firstId, secondId) {

    return useMemo(() => [firstId, secondId], [firstId, secondId]);
}


export default function ComparePage() {

    const [searchParams, setSearchParams] = useSearchParams();

    const { teamIds } = useTeamContext();

    const { members: teamMembers } = useTeamMembers(teamIds);

    // Read selected Pokemon from URL
    const requestedFirst = Number(searchParams.get("first"));

    const requestedSecond = Number(searchParams.get("second"));

    // Validate Pokemon IDs
    function validId(id) {

        return Number.isInteger(id) && id >= 1 && id <= 1025;
    }

    const firstId = validId(requestedFirst) ? requestedFirst : 4;

    const secondId = validId(requestedSecond) && requestedSecond !== firstId ? requestedSecond : firstId === 7 ? 4 : 7;

    // Load selected Pokemon information
    const { members, loading } = useTeamMembers(

        // Stable array created below
        useCompareIds(firstId, secondId)
    );

    const first = members.find(pokemon => pokemon.id === firstId);

    const second = members.find(pokemon => pokemon.id === secondId);

    // Combine classroom and team Pokemon
    const availablePokemon = [...classroomPokemon];

    teamIds.forEach(id => {

        if (!availablePokemon.some(pokemon => pokemon.id === id)) {

            const pokemon = teamMembers.find(item => item.id === id);

            availablePokemon.push(pokemon && !pokemon.unavailable ? pokemon : {id: id, name: `Pokemon #${id}`});

        }
    });

    // Include Pokemon opened directly from detail page
    [firstId, secondId].forEach(id => {

        if (!availablePokemon.some(pokemon => pokemon.id === id)) {

            const pokemon = members.find(item => item.id === id);

            availablePokemon.push(pokemon && !pokemon.unavailable ? pokemon : {id: id, name: `Pokemon #${id}`});
        }
    });

    availablePokemon.sort((a, b) => a.id - b.id);

    // Change selected Pokemon
    function changePokemon(side, id) {

        if (side === "first" && id === secondId) {
            return;
        }

        if (side === "second" && id === firstId) {
            return;
        }

        setSearchParams({
            first: String(side === "first" ? id : firstId),

            second: String(side === "second" ? id : secondId)
        });
    }

    // Swap Pokemon positions
    function swapPokemon() {

        setSearchParams({
            first: String(secondId),
            second: String(firstId)
        });
    }

    const ready = 
        !loading &&
        first &&
        second &&
        !first.unavailable &&
        !second.unavailable;


    return (
        <section className="space-y-4">

            <h1 className="text-3xl font-bold">
                Compare Pokemon
            </h1>

            <p>
                Compare base stats and defensive 
                type matchups of two Pokemon.
            </p>

            {/* Pokemon selectors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div className="border-4 border-green-900 bg-amber-100 p-4 space-y-3">

                    <label htmlFor="first-pokemon" className="block font-bold">
                        First Pokemon
                    </label>

                    <select id="first-pokemon" value={firstId} onChange={event => changePokemon("first", Number(event.target.value))} className="w-full border-2 border-green-900 bg-lime-100 p-2 capitalize">
                        
                        {availablePokemon.map(pokemon => (

                            <option key={pokemon.id} value={pokemon.id} disabled={pokemon.id === secondId}>
                                
                                #{String(pokemon.id).padStart(3, "0")}
                                {" "}{pokemon.name}

                            </option>

                        ))}

                    </select>

                </div>

                <div className="border-4 border-green-900 bg-amber-100 p-4 space-y-3">

                    <label htmlFor="second-pokemon" className="block font-bold">
                        Second Pokemon
                    </label>

                    <select id="second-pokemon" value={secondId} onChange={event => changePokemon("second", Number(event.target.value))} className="w-full border-2 border-green-900 bg-lime-100 p-2 capitalize">
                        
                        {availablePokemon.map(pokemon => (

                            <option key={pokemon.id} value={pokemon.id} disabled={pokemon.id === firstId}>
                                
                                #{String(pokemon.id).padStart(3, "0")}
                                {" "}{pokemon.name}

                            </option>

                        ))}

                    </select>

                </div>

            </div>

            {/* Swap button */}
            <button type="button" onClick={swapPokemon} className="w-full border-2 border-green-900 bg-blue-200 hover:bg-blue-300 px-4 py-3 font-bold">
                Swap Pokemon
            </button>

            {loading && (

                <p role="status">
                    Loading comparison information...
                </p>

            )}

            {/* Pokemon cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <CompareCard pokemon={first} />

                <CompareCard pokemon={second} />

            </div>

            {/* Stat comparison */}
            {ready && (

                <>
                    
                    <CompareStats first={first} second={second} />

                    {/* Defensive type matchups */}
                    <h2 className="text-2xl font-bold">
                        Defensive Type Matchups
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <div className="space-y-2">

                            <h3 className="text-xl font-bold capitalize">
                                {first.name}
                            </h3>

                            <TypeMatchup types={first.types} />
                        </div>

                        <div className="space-y-2">

                            <h3 className="text-xl font-bold capitalize">
                                {second.name}
                            </h3>

                            <TypeMatchup types={second.types} />
                        </div>

                    </div>

                </>

            )}

            {!loading && (first?.unavailable || second?.unavailable) && (

                <p role="status" className="border-2 border-green-900 bg-red-200 p-3">
                    Some Pokemon information could 
                    not be loaded. Select another
                    Pokemon or check your connection.
                </p>

            )}

        </section>
    );
}

// useTeamMembers.js uses an array as its effect dependency so we must keep selected ID array stable,
// otherwise it could repeatedly fetch data