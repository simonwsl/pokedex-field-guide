
// Session 47 - Search and lists
// Pokemon picker

import { useState } from "react";

import usePokemon from "../hooks/usePokemon.js";

import filterRoster from "../utils/filterRoster.js";

import { useTeamContext } from "../context/TeamContext.jsx";

export default function PokemonPicker() {

    const [search, setSearch] = useState("");

    const {
        roster,
        source,
        loading,
        error,
        changeSource
    } = usePokemon();

    const {
        isFull,
        isInTeam,
        addMember
    } = useTeamContext();

    const filteredPokemon = filterRoster(
        roster, 
        search,
        "all"
    );

    return (

        <section className="border-4 border-green-900 bg-amber-100 p-4 space-y-4">

            <h2 className="text-xl font-bold">
                Pokemon Picker
            </h2>

            <p className="text-sm">
                Search and add Pokemon to your team.
            </p>

            {/* Data source buttons */}
            <div className="flex flex-wrap gap-2">

                <button type="button" onClick={() => changeSource("live")} aria-pressed={source === "live"} className={`border-2 border-green-900 px-3 py-2 ${source === "live" ? "bg-amber-300 font-bold" : "bg-lime-100"}`}>
                    Live
                </button>

                <button type="button" onClick={() => changeSource("sample")} aria-pressed={source === "sample"} className={`border-2 border-green-900 px-3 py-2 ${source === "sample" ? "bg-amber-300 font-bold" : "bg-lime-100"}`}>
                    Offline Sample
                </button>

            </div>

            {source === "sample" && (

                <p role="status" className="text-sm">
                    {error || "Using offline sample of 25 Pokemon."}
                </p>
            )}

            {/* Search input */}
            <div className="space-y-1">

                <label htmlFor="team-picker-search" className="block font-bold">
                    Search Pokemon
                </label>

                <input id="team-picker-search" type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Name or number..." className="w-full border-2 border-green-900 bg-white p-2" />
            
            </div>

            {isFull && (

                <p role="status" className="border-2 border-green-900 bg-red-200 p-3 text-sm">
                    Team full (6/6).
                    Remove a Pokemon before adding another.
                </p>

            )}

            {/* Pokemon list */}
            {loading ? (

                <p role="status">
                    Loading Pokemon...
                </p>

            ) : filteredPokemon.length === 0 ? (

                <div className="space-y-2">

                    <p>No Pokemon found.</p>

                    <button type="button" onClick={() => setSearch("")} className="border-2 border-green-900 bg-amber-300 px-3 py-2">
                        Clear search
                    </button>

                </div>

            ) : (

                <>

                    <p role="status" className="text-sm">
                        {filteredPokemon.length} Pokemon found
                    </p>

                    {/* max-h-80 overflow-y-auto -> make the Pokemon picker scrollable  */}
                    <ul className="max-h-80 overflow-y-auto space-y-2">

                        {filteredPokemon.map(pokemon => {

                            const selected = isInTeam(pokemon.id);

                            return (

                                <li key={pokemon.id} className="flex flex-wrap items-center gap-2 border-2 border-green-900 bg-lime-100 p-2">

                                    <img src={pokemon.image} alt="" loading="lazy" className="w-12 h-12 object-contain" />

                                    <div className="flex-1 min-w-0">

                                        <p className="text-xs">
                                            #{String(pokemon.id).padStart(3, "0")}
                                        </p>

                                        <p className="font-bold capitalize break-words">
                                            {pokemon.name}
                                        </p>

                                    </div>

                                    <button type="button" disabled={selected || isFull} onClick={() => addMember(pokemon.id)} aria-label={selected ? `${pokemon.name} already in team` : `Add ${pokemon.name} to team`} className="border-2 border-green-900 bg-amber-300 px-3 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                                        {selected ? "In Team" : "Add"}
                                    </button>

                                </li>
                            );
                        })}

                    </ul>

                </>
            )}

        </section>
    );
}