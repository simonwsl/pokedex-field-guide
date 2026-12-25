
// Session 46 - State and events
// Session 49 - LocalStorage
// Session 50 - Custom hooks

import { useState, useEffect, useSyncExternalStore } from "react";

import generateQuiz, { TOTAL_ROUNDS } from "../utils/generateQuiz.js";

const STORAGE_KEY = "pokedex.quiz.best.v1";

// Load saved best score
function loadBestScore() {

    try {

        const saved = Number(localStorage.getItem(STORAGE_KEY));

        if (Number.isInteger(saved) && saved >= 0 && saved <= TOTAL_ROUNDS) {

            return saved;
        }

        return 0;

    } catch {

        return 0;

    }
}

export default function useQuiz() {

    const [questions, setQuestions] = useState(generateQuiz);

    const [round, setRound] = useState(0);

    const [selectedId, setSelectedId] = useState(null);

    const [score, setScore] = useState(0);

    const [streak, setStreak] = useState(0);

    const [bestStreak, setBestStreak] = useState(0);

    const [bestScore, setBestScore] = useState(loadBestScore);

    const [finished, setFinished] = useState(false);

    // Current question
    const question = questions[round];

    const answered = selectedId !== null;

    const isCorrect = answered && selectedId === question.pokemon.id;

    // Save best score
    useEffect(() => {

        try {

            localStorage.setItem(STORAGE_KEY, String(bestScore));

        } catch (error) {

            console.error("Could not save quiz best score:", error);
        }

    }, [bestScore]);

    // Select an answer
    function answerQuestion(id) {

        if (answered || finished) {
            return;
        }

        if (!question.choices.some(item => item.id === id)) {
            return;
        }

        setSelectedId(id);

        if (id === question.pokemon.id) {

            setScore(score + 1);

            const nextStreak = streak + 1;

            setStreak(nextStreak);

            setBestStreak(Math.max(bestStreak, nextStreak));

        } else {
            
            setStreak(0);
        }
    }

    // Continue to next round
    function nextQuestion() {

        if (!answered || finished) {
            return;
        }

        if (round === questions.length - 1) {

            setBestScore(Math.max(bestScore, score));

            setFinished(true);

        } else{

            setRound(round + 1);

            setSelectedId(null);
        }
    }

    // Start a fresh quiz
    function restartQuiz() {

        setQuestions(generateQuiz());

        setRound(0);

        setSelectedId(null);

        setScore(0);

        setStreak(0);

        setBestStreak(0);

        setFinished(false);
    }

    return {
        question,
        round,
        totalRounds: questions.length,
        selectedId,
        answered,
        isCorrect,
        score,
        streak,
        bestStreak,
        bestScore,
        finished,
        answerQuestion,
        nextQuestion,
        restartQuiz
    };
}

// This hook manages the quiz state