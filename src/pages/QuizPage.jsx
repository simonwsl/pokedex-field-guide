
// Session 46 - Quiz state and events
// Session 49 - Persistence
// Session 50 - Custom hooks

import { useEffect } from "react";

import useQuiz from "../hooks/useQuiz.js";

import QuizResults from "../components/QuizResults.jsx";


export default function QuizPage() {

    const {
        question,
        round,
        totalRounds,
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
    } = useQuiz();

    // Keyboard controls
    useEffect(() => {

        function handleKeyDown(event) {

            if (
                finished ||
                event.repeat ||
                event.ctrlKey ||
                event.metaKey ||
                event.altKey
            ) {
                return;
            }

            if (["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName) || event.target.isContentEditable) {
                return;
            }

            // Keys 1-4 select answers
            if (!answered && ["1", "2", "3", "4"].includes(event.key)) {

                event.preventDefault();

                const index = Number(event.key) - 1;

                answerQuestion(question.choices[index].id);
            }

            // Enter continues after answering
            if (answered && event.key === "Enter" && !event.target.closest("button, a")) {

                event.preventDefault();

                nextQuestion();
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {

            window.removeEventListener("keydown", handleKeyDown);
        };

    }, [
        answered,
        finished,
        question,
        answerQuestion,
        nextQuestion
    ]);

    return (
        <section className="space-y-4 max-w-3xl mx-auto">

            <h1 className="text-3xl font-bold">
                Pokemon Quiz
            </h1>

            <p>
                Identify the Pokemon and test your knowledge.
            </p>

            {finished ? (

                <QuizResults
                    score={score}
                    totalRounds={totalRounds}
                    bestStreak={bestStreak}
                    bestScore={bestScore}
                    restartQuiz={restartQuiz} />

            ) : (

                <>

                    {/* Quiz statistics */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">

                        <div className="border-2 border-green-900 bg-amber-100 p-3 text-center">

                            <p className="text-sm">
                                Round
                            </p>

                            <p className="text-xl font-bold">
                                {round + 1}/{totalRounds}
                            </p>

                        </div>

                        <div className="border-2 border-green-900 bg-amber-100 p-3 text-center">

                            <p className="text-sm">
                                Score
                            </p>

                            <p className="text-xl font-bold">
                                {score}
                            </p>

                        </div>

                        <div className="border-2 border-green-900 bg-amber-100 p-3 text-center">

                            <p className="text-sm">
                                Streak
                            </p>

                            <p className="text-xl font-bold">
                                {streak}
                            </p>

                        </div>

                        <div className="border-2 border-green-900 bg-amber-100 p-3 text-center">

                            <p className="text-sm">
                                Best Streak
                            </p>

                            <p className="text-xl font-bold">
                                {bestStreak}
                            </p>

                        </div>

                    </div>

                    {/* Round progress */}
                    <div 
                        role="progressbar"
                        aria-label="Quiz progress"
                        aria-valuemin={0}
                        aria-valuemax={totalRounds}
                        aria-valuenow={round + (answered ? 1 : 0)}
                        className="h-4 border-2 border-green-900 bg-amber-100">

                        <div className="h-full bg-green-600" style={{width: `${(round + (answered ? 1 : 0)) / totalRounds * 100}%`}} />

                    </div>

                    {/* Question panel */}
                    <div className="border-4 border-green-900 bg-amber-100 p-4 space-y-4 text-center">

                        <h2 className="text-2xl font-bold">
                            Who's that Pokemon?
                        </h2>

                        {/* Pokemon silhouette */}
                        <div className="bg-white border-2 border-green-900 p-3">

                            <img src={question.pokemon.image} alt={answered ? question.pokemon.name : "Mystery Pokemon silhouette"} className={`w-48 h-48 object-contain mx-auto ${answered ? "" : "brightness-0"}`} />

                        </div>

                        {/* Four answer choices */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                            {question.choices.map((pokemon, index) => {

                                const correctChoice = pokemon.id === question.pokemon.id;

                                const selectedChoice = pokemon.id === selectedId;

                                let color = "bg-amber-300 hover:bg-amber-400";

                                if (answered) {

                                    if (correctChoice) {

                                        color = "bg-green-200";
                                
                                    } else if (selectedChoice) {

                                        color = "bg-red-200";

                                    } else {
                                        color = "bg-gray-200";
                                    }
                                }

                                return (

                                    <button key={pokemon.id} type="button" disabled={answered} onClick={() => answerQuestion(pokemon.id)} className={`border-2 border-green-900 px-3 py-3 font-bold capitalize break-words ${color} disabled:cursor-default`}>
                                        
                                        {index + 1}. {pokemon.name}

                                        {answered && correctChoice && " - Correct"}

                                        {answered && selectedChoice && !correctChoice && " - Incorrect"}

                                    </button>
                                );
                            }                            
                        )}

                    </div>

                    {/* Answer feedback */}
                    <div role="status" aria-live="polite" className="space-y-2">

                        {answered && (

                            <>

                                <p className="text-xl font-bold">
                                    {isCorrect ? "Correct!" : "Incorrect!"}
                                </p>

                                <p className="capitalize">
                                    The answer is{" "}

                                    <strong>
                                        {question.pokemon.name}
                                    </strong>

                                </p>

                            </>
                        )}

                    </div>

                    {/* Next question */}
                    {answered && (

                        <button type="button" autoFocus onClick={nextQuestion} className="w-full border-2 border-green-900 bg-blue-200 hover:bg-blue-300 px-4 py-3 font-bold">

                            {round + 1 === totalRounds ? "View Results" : "Next Question"}

                        </button>

                    )}

                    {/* Keyboard instructions */}
                    <p className="text-sm">
                        {answered ? "Press Enter to continue." : "Press 1-4 to select your answer."}
                    </p>

                </div>

                <p className="text-sm text-center">
                    Best Score: {bestScore}/{totalRounds}
                </p>

            </>
        )}

    </section>
    );
}

// silhouette created with 'brightness-0'