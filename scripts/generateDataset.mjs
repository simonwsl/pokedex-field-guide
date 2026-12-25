
// Session 49 - API fetching
// Session 52 - Data preparation

import { mkdir, writeFile } from "node:fs/promises";
import { platform } from "node:os";
import { sep } from "node:path";
import { stringify } from "node:querystring";
import { types } from "node:util";

const API_URL = "https://pokeapi.co/api/v2";
const SAMPLE_SIZE = 25;

const roster = [];

// Fetch JSON data
async function fetchData(url) {

    const response = await fetch(url, {signal: AbortSignal.timeout(20000)});

    if (!response.ok) {
        throw new Error(`Request failed: ${url}`);
    }
    
    return response.json();
}

// Download Pokemon artwork
async function saveArtwork(url, id) {

    const response = await fetch(url, {signal: AbortSignal.timeout(20000)});

    if (!response.ok) {
        throw new Error(`Artwork failed: ${id}`);
    }

    const image = await response.arrayBuffer();

    await writeFile(
        `public/pokemon/${id}.png`, Buffer.from(image)
    );

    return `/pokemon/${id}.png`;
}

// Generate the dataset
async function generateDataset() {

    await mkdir("public/pokemon", {recursive: true});

    for (let id = 1; id <= SAMPLE_SIZE; id++) {

        const pokemon = await fetchData(`${API_URL}/pokemon/${id}`);

        const species = await fetchData(pokemon.species.url);

        const artwork = pokemon.sprites.other["official-artwork"].front_default;

        const image = await saveArtwork(artwork, id);

        const stats = pokemon.stats.map(item => ({
            name: item.stat.name,
            value: item.base_stat
        }));

        const description = species.flavor_text_entries.find(entry => entry.language.name === "en");

        const evolutionChain = species.evolution_chain ? await fetchData(species.evolution_chain.url) : null;

        roster.push({
            id: pokemon.id,
            name: pokemon.name,
            image: image,

            types: pokemon.types.map(item => item.type.name),

            height: pokemon.height / 10,
            weight: pokemon.weight / 10,

            abilities: pokemon.abilities.map(item => item.ability.name),

            stats: stats,

            baseStatTotal: stats.reduce((total, stat) => total + stat.value, 0),

            description: description ? description.flavor_text.replace(/\s+/g, " ") : "No description available.",

            habitat: species.habitat?.name || "Unknown",

            eggGroups: species.egg_groups.map(group => group.name),

            growthRate: species.growth_rate?.name || "Unknown",

            cpatureRate: species.capture_rate,
            baseHappiness: species.base_happiness,

            evolutionChain: evolutionChain?.chain || null
        });

        console.log(`Saved ${id}/${SAMPLE_SIZE}: ${pokemon.name}`);
    }

    await writeFile("src/classroom-pokemon.json", JSON.stringify(roster, null, 2));

    console.log("Dataset generation complete!");
}

generateDataset().catch(error => {
    console.error(error);
    process.exitCode = 1;
});

// run once to prepare offline resources