
// Session 47 - Derived data
// Team analysis calculations

import { pokemonTypes } from "./pokemonApi.js";

import { getEffectiveness } from "./typeChart.js";

const statNames = [
    "hp",
    "attack",
    "defense",
    "special-attack",
    "special-defense",
    "speed"
];

// Calculate team statistics
export default function teamAnalysis(members) {

    const validMembers = members.filter(pokemon => !pokemon.unavailable);

    const memberCount = validMembers.length;

    // Average Base Stat Total
    const averageBST = memberCount === 0 ? 0 : validMembers.reduce((total, pokemon) => total + pokemon.baseStatTotal, 0) / memberCount;

    // Average individual base stats
    const averageStats = statNames.map(name => {

        const total = validMembers.reduce((sum, pokemon) => {

            const stat = pokemon.stats.find(item => item.name === name);

            return sum + (stat?.value || 0);

        }, 0);

        return {
            name: name,
            value: memberCount === 0 ? 0 : total / memberCount
        };
    });


    // Unique Pokemon types in the team
    const teamTypes = [...new Set(validMembers.flatMap(pokemon => pokemon.types))];

    // Offensive type coverage
    const coveredTypes = pokemonTypes.filter(defendingType => teamTypes.some(attackingType => getEffectiveness(attackingType, [defendingType]) > 1));

    const uncoveredTypes = pokemonTypes.filter(type => !coveredTypes.includes(type));

    // Shared defensive weaknesses
    const sharedWeaknesses = pokemonTypes.map(attackingType => {

        const weakMembers = validMembers.filter(pokemon => getEffectiveness(attackingType, pokemon.types) > 1);

        return {
            type: attackingType,
            count: weakMembers.length,
            members: weakMembers.map(pokemon => pokemon.name)
        };
        
    }).filter(item => item.count >= 2).sort((a, b) => b.count - a.count);

    return {
        memberCount,
        averageBST,
        averageStats,
        teamTypes,
        coveredTypes,
        uncoveredTypes,
        sharedWeaknesses
    };
}