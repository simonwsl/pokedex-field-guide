
// Session 49 - API and offline data
// Session 50 - Custom hooks
// Load selected Pokemon information

import { useState, useEffect } from "react";

import { fetchPokemonDetails, pokemonTypes } from "../utils/pokemonApi.js";

import classroomPokemon from "../classroom-pokemon.json";

export default function useTeamMembers(teamIds) {

    const [members, setMembers] = useState([]);

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        if (teamIds.length === 0) {

            setMembers([]);
            setLoading(false);

            return;
        }

        const controller = new AbortController();

        let ignore = false;

        const timeout = setTimeout(() => {
            
            controller.abort();

        }, 10000);

        async function loadMembers() {

            setLoading(true);

            try {

                const results = await Promise.all(

                    teamIds.map(async id => {

                        const sample = classroomPokemon.find(pokemon => pokemon.id === id);

                        // Use bundled data when available
                        if (sample) {

                            return sample;

                        }

                        // Fetch Pokemon outside the sample

                        try {

                            return await fetchPokemonDetails(id, controller.signal);

                        } catch {

                            return {
                                id: id,
                                unavailable: true
                            };
                        }
                    })
                );

                if (!ignore) {

                    setMembers(results);

                }
            } finally {

                clearTimeout(timeout);

                if (!ignore) {
                    setLoading(false);
                }
            }
        } 

        loadMembers();

        return () => {

            ignore = true;

            clearTimeout(timeout);

            controller.abort();

        };

    }, [teamIds]);

    return {
        members,
        loading
    };
}

// This hook manages Pokemon information
// Load artwork, names, types and stats