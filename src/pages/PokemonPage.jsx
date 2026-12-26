
// Session 49 - API and offline data
// Session 51 - Dynamic route params

// Pokemon details page

import { useState, useEffect } from "react";

import { Link, useParams } from "react-router";

import { fetchPokemonProfile } from "../utils/pokemonApi.js";

import classroomPokemon from "../classroom-pokemon.json";

import StatBars from "../components/StatBars.jsx";

import TypeMatchup from "../components/TypeMatchup.jsx";

import EvolutionChain from "../components/EvolutionChain.jsx";

// Shared team state
import { useTeamContext } from "../context/TeamContext.jsx";


export default function PokemonPage() {

    const { id } = useParams();

    const pokemonId = Number(id);

    // Team selection
    const {
        isInTeam,
        isFull,
        toggleMember
    } = useTeamContext();

    const selected = isInTeam(pokemonId);

    const validId = /^\d+$/.test(id) && Number.isInteger(pokemonId) && pokemonId >= 1 && pokemonId <= 1025;

    const [pokemon, setPokemon] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [source, setSource] = useState("");

    const [retry, setRetry] = useState(0);

    // Load Pokemon details
    useEffect(() => {

        if (!validId) {
            return;
        }

        const controller = new AbortController();

        let ignore = false;

        const timeout = setTimeout(() => {

            controller.abort();

        }, 15000);

        async function loadPokemon() {

            setLoading(true);
            setPokemon(null);
            setError("");

            try {

                const data = await fetchPokemonProfile(pokemonId, controller.signal);

                if (!ignore) {

                    setPokemon(data);
                    setSource("live");
                }

            } catch {

                if (!ignore) {

                    const sample = classroomPokemon.find(
                        item => item.id === pokemonId
                    );

                    if (sample) {

                        setPokemon(sample);
                        setSource("sample");

                    } else {

                        setError("Could not load this Pokemon. Please check your connection and try again.");
                    }
                }

            } finally {

            clearTimeout(timeout);

            if (!ignore) {
                setLoading(false);
            }
        }
    } 

    loadPokemon();

    return () => {

        ignore = true;

        clearTimeout(timeout);

        controller.abort();
    };

}, [pokemonId, validId, retry]);


// Invalid Pokemon ID
if (!validId) {

    return (

        <section className="border-4 border-green-900 bg-amber-100 p-6 space-y-4">

            <h1 className="text-3xl font-bold">
                Pokemon not found
            </h1>

            <p>
                Please select a Pokemon numbered 1 to 1025.
            </p>

            <Link to="/" className="inline-block border-2 border-green-900 bg-amber-300 px-4 py-2">
                Back to Field Guide
            </Link>

        </section>
    );
}

// Loading state
if (loading || (pokemon && pokemon.id !== pokemonId)) {

    return (

        <section className="space-y-4">

            <h1 className="text-3xl font-bold">
                Pokemon Details
            </h1>

            <p role="status">
                Loading Pokemon #{pokemonId}...
            </p>

            <div aria-hidden="true" className="h-64 border-4 border-green-900 bg-amber-100 motion-safe:animate-pulse" />

        </section>
    );
}

// Network error
if (error || !pokemon) {

    return (

        <section className="border-4 border-green-900 bg-amber-100 p-6 space-y-4">

            <h1 className="text-3xl font-bold">
                Unable to load Pokemon
            </h1>

            <p role="alert">
                {error}
            </p>

            <div className="flex flex-wrap gap-2">

                <button type="button" onClick={() => setRetry(previous => previous + 1)} className="border-2 border-green-900 bg-amber-300 px-4 py-2">
                    Retry
                </button>

                <Link to="/" className="border-2 border-green-900 bg-blue-200 py-2">
                    Back to Field Guide
                </Link>

            </div>

        </section>
    );
}

// Full Pokemon profile

return (

    <section className="space-y-4">

        <Link to="/" className="inline-block border-2 border-green-900 bg-amber-100 px-4 py-2">
            Back to Field Guide
        </Link>

        {source === "sample" && (

            <p role="status" className="border-2 border-green-900 bg-amber-200 p-3">
                Live data unavailable.
                Using offline Pokemon information.
            </p>
        )}

        {/* Main Pokemon informaiton */}
        <div className="border-4 border-green-900 bg-amber-100 p-4 grid grid-cols-1 md:grid-cols-2 gap-4">

            <img src={pokemon.image} alt={pokemon.name} className="w-64 max-w-full object-contain mx-auto" />

            <div className="space-y-3">

                <p>
                    #{String(pokemon.id).padStart(3, "0")}
                </p>

                <h1 className="text-3xl font-bold capitalize break-words">
                    {pokemon.name}
                </h1>

                <div className="flex flex-wrap gap-2">

                    {pokemon.types.map(type => (

                        <span key={type} className="border-2 border-green-900 bg-lime-200 px-3 py-1 capitalize">
                            {type}
                        </span>

                    ))}

                </div>

                <p>
                    {pokemon.description}
                </p>

                <div className="grid grid-cols-2 gap-3">

                    <div className="border-2 border-green-900 bg-lime-100 p-3">

                        <p className="font-bold">
                            Height
                        </p>

                        <p>
                            {pokemon.height} m
                        </p>

                    </div>

                    <div className="border-2 border-green-900 bg-lime-100 p-3">

                        <p className="font-bold">
                            Weight
                        </p>

                        <p>
                            {pokemon.weight} kg
                        </p>

                    </div>

                    </div>
                    <p className="capitalize">

                        <strong>Habitat: </strong>

                        {pokemon.habitat}

                    </p>

                    <p className="capitalize">

                        <strong>Abilities: </strong>

                        {pokemon.abilities.join(", ")}

                    </p>

                    {/* Team selection button */}
                    {/* disabled={isFull && !selected} prevents a 7th Pokemon from joining while still allowing existing team members to be removed */}
                    <button type="button" onClick={() => toggleMember(pokemon.id)} disabled={isFull && !selected} className={`w-full border-2 border-green-900 px-4 py-3 font-bold ${selected ? "bg-red-200 hover:bg-red-300" : "bg-amber-300 hover:bg-amber-400"} disabled:opacity-50 disabled:cursor-not-allowed`}>
                        {selected ? "Remove from Team" : "Add to Team"}
                    </button>

                    {/* Compare Pokemon */}
                    <Link to={`/compare?first=${pokemon.id}&second=${pokemon.id === 7 ? 4 : 7}`} className="block border-2 border-green-900 bg-blue-200 hover:bg-blue-300 px-4 py-3 text-center font-bold">
                        Compare Pokemon
                    </Link>

                    {isFull && !selected && (

                        <p className="text-sm">
                            Your team is full
                            Remove a Pokemon before adding another.
                        </p>
                    )}

                </div>

            </div>
            
            {/* Statistics and defensive matchups */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <StatBars stats={pokemon.stats} />

                <TypeMatchup types={pokemon.types} />

            </div>

            {/* Evolution chain */}
            <EvolutionChain chain={pokemon.evolutionChain} currentId={pokemon.id} />

            {/* Additional species information */}
            <section className="text-xl font-bold">

                <h2 className="text-xl font-bold">
                    Species Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                    <div className="border-2 border-green-900 bg-lime-100 p-3">

                        <p className="font-bold">
                            Egg Groups
                        </p>

                        <p className="capitalize">
                            {pokemon.eggGroups?.join(", ") || "Unknown"}
                        </p>

                    </div>

                    <div className="border-2 border-green-900 bg-lime-100 p-3">

                        <p className="font-bold">
                            Growth Rate
                        </p>

                        <p className="capitalize">
                            {pokemon.growthRate || "Unknown"}
                        </p>

                    </div>

                    <div className="border-2 border-green-900 bg-lime-100 p-3">

                        <p className="font-bold">
                            Capture Rate
                        </p>

                        <p>
                            {pokemon.captureRate ?? "Unknown"}
                        </p>

                    </div>

                    <div className="border-2 border-green-900 bg-lime-100 p-3">

                        <p className="font-bold">
                            Base Happiness
                        </p>

                        <p>
                            {pokemon.baseHappiness ?? "Unknown"}
                        </p>

                    </div>

                </div>

            </section>

    </section>
);
}