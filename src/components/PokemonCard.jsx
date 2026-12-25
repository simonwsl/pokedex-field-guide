

// Session 45 - Props and reusable components
// Session 49 - API fetching
// Session 51 - Detail page links

import { useState, useEffect } from "react";

import { Link } from "react-router";

import { fetchPokemonDetails } from "../utils/pokemonApi.js";

// Shared team state
import { useTeamContext } from "../context/TeamContext.jsx";

const typeColors = {

    normal: "bg-stone-200",
    fire: "bg-orange-300",
    water: "bg-blue-300",
    electric: "bg-yellow-300",
    grass: "bg-green-300",
    ice: "bg-cyan-200",
    fighting: "bg-red-300",
    poison: "bg-purple-300",
    ground: "bg-amber-400",
    flying: "bg-sky-200",
    psychic: "bg-pink-300",
    bug: "bg-lime-300",
    rock: "bg-stone-300",
    ghost: "bg-violet-300",
    dragon: "bg-indigo-300",
    dark: "bg-gray-300",
    steel: "bg-slate-300",
    fairy: "bg-pink-200",

};

export default function PokemonCard({ pokemon, view }) {

    const {
        isInTeam,
        isFull,
        toggleMember
    } = useTeamContext();

    const selected = isInTeam(pokemon.id);

    const [total, setTotal] = useState(pokemon.baseStatTotal ?? null);

    const [error, setError] = useState(false);

    useEffect(() => {

        setError(false);

        if (pokemon.baseStatTotal != null) {

            setTotal(pokemon.baseStatTotal);

            return;
        }

        setTotal(null);

        const controller = new AbortController();

        let ignore = false;

        async function loadStats() {

            try {

                const details = await fetchPokemonDetails(pokemon.id, controller.signal);

                if (!ignore) {
                    setTotal(details.baseStatTotal);
                }

            } catch {

                if (!ignore) {
                    setError(true);
                }
            }
        }

        loadStats();

        return () => {

            ignore = true;

            controller.abort();
        };

    }, [pokemon.id, pokemon.baseStatTotal]);

    return (

        <article className={`border-4 border-green-900 bg-amber-100 p-3 gap-3 ${view === "list" ? "flex items-center flex-wrap" : "flex flex-col text-center"}`}>

            {/* Pokemon artwork */}
            <img src={pokemon.image} alt={pokemon.name} loading="lazy" className={`object-contain ${view === "list" ? "w-20 h-20" : "w-28 h-28 mx-auto"}`} />

            {/* Pokemon information */}
            <div className="flex-1 min-w-0 space-y-2">

                <p className="text-sm">
                    #{String(pokemon.id).padStart(3, "0")}
                </p>

                <h2 className="font-bold capitalize break-words">
                    {pokemon.name}
                </h2>

                {/* Type badges */}
                <div className={`flex flex-wrap gap-1 ${view === "grid" ? "justify-center" : ""}`}>
                    {pokemon.types.map(type => (

                        <span key={type} className={`border border-green-900 text-green-900 px-2 py-1 text-xs capitalize ${typeColors[type] || "bg-gray-200"}`}>
                            {type}
                        </span>

                    ))}

                </div>


                {/* Base stat total (BST) */}
                <p className="text-sm">
                    BST: {error ? "Unavailable" : total ?? "Loading..."}
                </p>

            </div>

            {/* Details button */}
            <Link to={`/pokemon/${pokemon.id}`} aria-label={`View details for ${pokemon.name}`} className="block border-2 border-green-900 bg-blue-200 px-3 py-2 text-center font-bold hover:bg-blue-300">
                    View Details
            </Link>

            {/* Add or remove team member */}
            <button type="button" onClick={() => toggleMember(pokemon.id)} disabled={isFull && !selected} aria-label={selected ? `Remove ${pokemon.name} from team` : `Add ${pokemon.name} to team`} className={`w-full border-2 border-green-900 px-3 py-2 font-bold ${selected ? "bg-red-200 hover:bg-red-300" : "bg-amber-300 hover:bg-amber-400"} disabled:opacity-50 disabled:cursor-not-allowed`}>
                {selected ? "Remove" : "Add to Team"}
            </button>

            {isFull && !selected && (

                <p className="text-xs text-center">
                    Team full (6/6)
                </p>
            )}

        </article>
    );
}