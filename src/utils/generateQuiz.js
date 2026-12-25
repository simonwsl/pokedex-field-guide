
// Session 47 - Arrays and derived data
// Generate quiz questions 

import classroomPokemon from "../classroom-pokemon.json";

export const TOTAL_ROUNDS = 8;

// Shuffle an array without changing the original
function shuffle(items) {

    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

// Generate eight random questions
export default function generateQuiz() {

    const selectedPokemon = shuffle(classroomPokemon).slice(0, TOTAL_ROUNDS);

    return selectedPokemon.map(pokemon => {

        // Select three incorrect answers
        const distractors = shuffle(classroomPokemon.filter(item => item.id !== pokemon.id)).slice(0, 3);

        // Mix correct and incorrect answers
        const choices = shuffle([pokemon, ...distractors]);

        return {
            pokemon: pokemon, 
            choices: choices
        };
    });
}

// This file randomly selects 8 different Pokemon from the sample dataset.
// For every question, it selects 3 incorrect answers and shuffles them together with the correct answer
// This ensures that the correct answer is not always in the same position