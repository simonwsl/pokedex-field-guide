
// Session 49 - API fetching and cleanup
// Session 50 - Custom hook

import { useState, useEffect } from "react";

import { fetchPokemonList } from "../utils/pokemonApi";

import classroomPokemon from "../classroom-pokemon.json";

export default function usePokemon() {

    const [roster, setRoster] = useState([]);

    const [source, setSource] = useState("live");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        if (source === "sample") {

            setRoster(classroomPokemon);
            setLoading(false);

            return;
        }

        const controller = new AbortController();

        let ignore = false;

        const timeout = setTimeout(() => {
            controller.abort();
        }, 10000);

        async function loadPokemon() {

            setLoading(true);
            setError("");

            try {

                const data = await fetchPokemonList(controller.signal);

                if (!ignore) {
                    setRoster(data);
                }

            } catch (error) {

                if (!ignore) {

                    console.error("Live Pokedex error:", error);

                    setError("Live data unavailable. Using offline sample.");

                    setRoster(classroomPokemon);
                    setSource("sample");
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

    }, [source]);

    function changeSource(nextSource) {

        setError("");
        setSource(nextSource);
    }

    return {
        roster,
        source, 
        loading,
        error,
        changeSource
    };
}