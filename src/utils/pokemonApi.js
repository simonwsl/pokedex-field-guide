
// Session 49 - Live API fetching

const API_URL = "https://pokeapi.co/api/v2";

// Pokemon types
export const pokemonTypes = [
    "normal",
    "fire",
    "water",
    "electric",
    "grass",
    "ice",
    "fighting",
    "poison",
    "ground",
    "flying",
    "psychic",
    "bug",
    "rock",
    "ghost",
    "dragon",
    "dark",
    "steel",
    "fairy"
];

export async function fetchPokemonList(signal) {

    const response = await fetch(`${API_URL}/pokemon?limit=1025&offset=0`, { signal });

    if (!response.ok) {
        throw new Error("Could not load Pokemon roster.");
    }

    const data = await response.json();


    // Retrieve Pokemon belonging to each type

    const typeResults = await Promise.all(

        pokemonTypes.map(async type => {

            const response = await fetch(`${API_URL}/type/${type}`, { signal });

            if (!response.ok) {
                throw new Error("Could not load Pokemon types.");
            }

            const data = await response.json();

            return {
                type: type,
                pokemon: data.pokemon
            };
        })
    );

    // Combine Pokemon with their types
    return data.results.map(pokemon => {

        const id = Number(pokemon.url.split("/").filter(Boolean).pop());

        const types = typeResults.filter(result => 

            result.pokemon.some(item => item.pokemon.name === pokemon.name)
        ).map(result => result.type);

        return {
            id: id,
            name: pokemon.name,
            types: types,

            image: id <= 25 
            ? `/pokemon/${id}.png` 
            : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
        };

    });
}

export async function fetchPokemonDetails(id, signal) {

    const response = await fetch(`${API_URL}/pokemon/${id}`, { signal });

    if (!response.ok) {
        throw new Error("Could not load Pokemon details.");
    }

    const pokemon = await response.json();

    const stats = pokemon.stats.map(item => ({
        name: item.stat.name,
        value: item.base_stat
    }));

    return {
        id: pokemon.id,
        name: pokemon.name,

        // Use bundled artwork for the first 25 Pokemon
        image: pokemon.id <= 25 
            ? `/pokemon/${pokemon.id}.png`
            : pokemon.sprites.other["official-artwork"].front_default,

        types: pokemon.types.map(item => item.type.name),

        height: pokemon.height / 10,
        weight: pokemon.weight / 10,

        abilities: pokemon.abilities.map(item => item.ability.name),

        stats: stats,

        baseStatTotal: stats.reduce((total, stat) => total + stat.value, 0)
    };
}

// Session 49 - Fetching API data

export async function fetchPokemonProfile(id, signal) {

    const pokemon = await fetchPokemonDetails(id, signal);

    const response = await fetch(`${API_URL}/pokemon-species/${id}`, { signal });

    if (!response.ok) {
        throw new Error("Could not load Pokemon species.");
    }

    const species = await response.json();

    const description = species.flavor_text_entries.find(entry => entry.language.name === "en");

    let evolutionChain = null;

    if (species.evolution_chain) {

        const evolutionResponse = await fetch(species.evolution_chain.url, { signal });

        if (!evolutionResponse.ok) {
            throw new Error("Could not load evolution chain.");
        }

        const evolution = await evolutionResponse.json();

        evolutionChain = evolution.chain;
    }

    return {
        ...pokemon,

        description: description ? description.flavor_text.replace(/\s+/g, " ") : "No description available.",

        habitat: species.habitat?.name || "Unknown",

        eggGroups: species.egg_groups.map(group => group.name),

        growthRate: species.growth_rate?.name || "Unknown",

        captureRate: species.capture_rate,

        baseHappiness: species.base_happiness,

        evolutionChain: evolutionChain
    };
}

// fetchPokemonDetails() - responsible for basic info and stats
// fetchPokemonProfile() - retrieve additional species and evolution info