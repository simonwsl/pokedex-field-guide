
// Session 45 - Components and props
// Quiz results

import { Link } from "react-router";

export default function QuizResults({
    score, 
    totalRounds,
    bestStreak,
    bestScore,
    restartQuiz
}) {

    const accuracy = Math.round(score / totalRounds * 100);

    return (

        <section className="border-4 border-green-900 bg-amber-100 p-4 space-y-4 text-center">

            <h2 className="text-2xl font-bold">
                Quiz Complete!
            </h2>

            <p className="text-4xl font-bold">
                {score}/{totalRounds}
            </p>

            <p>
                {score === totalRounds ? "Perfect score! Excellent work!" : "Well done! Try again to improve your score."}
            </p>

            <div className="grid grid-cols-2 gap-3">

                <div className="border-2 border-green-900 bg-lime-100 p-3">

                    <h3>
                        Accuracy
                    </h3>

                    <p className="text-xl font-bold">
                        {accuracy}%
                    </p>

                </div>

                <div className="border-2 border-green-900 bg-lime-100 p-3">

                    <h3>
                        Best Streak
                    </h3>

                    <p className="text-xl font-bold">
                        {bestStreak}
                    </p>

                </div>

                <div className="col-span-2 border-2 border-green-900 bg-amber-300 p-3">

                    <h3>
                        Best Score
                    </h3>

                    <p className="text-xl font-bold">
                        {bestScore}/{totalRounds}
                    </p>

                </div>

            </div>

            <button type="button" onClick={restartQuiz} className="w-full border-2 border-green-900 bg-amber-300 hover:bg-amber-400 px-4 py-3 font-bold">
                Play again
            </button>

            <Link to="/" className="block border-2 border-green-900 bg-blue-200 hover:bg-blue-300 px-4 py-3 font-bold">
                Back to Field Guide
            </Link>

        </section>
    )
}

// This component displays the result after all 8 rounds