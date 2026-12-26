
// Session 45 - Props
// Session 47 - Derived data

const statLabels = {
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    "special-attack": "Sp. Atk",
    "special-defense": "Sp. Def",
    speed: "Speed"
};

export default function CompareStats({ first, second }) {

    const firstTotal = first.baseStatTotal;

    const secondTotal = second.baseStatTotal;

    const difference = Math.abs(firstTotal - secondTotal);

    return (

        <section className="border-4 border-green-900 bg-amber-100 p-4 space-y-4">

            <h2 className="text-xl font-bold">
                Base Stat Comparison
            </h2>

            <div className="flex justify-between gap-2 font-bold capitalize">

                <span className="break-words">
                    {first.name}
                </span>

                <span className="break-words">
                    {second.name}
                </span>

            </div>

            {/* Compare all six base stats */}
            {first.stats.map(stat => {

                const firstValue = stat.value;

                const secondValue = second.stats.find(item => item.name === stat.name)?.value || 0;

                const firstHigher = firstValue > secondValue;

                const secondHigher = secondValue > firstValue;

                return (

                    <div key={stat.name} className="space-y-1">

                        <h3 className="text-center font-bold">
                            {statLabels[stat.name]}
                        </h3>

                        <div className="flex items-center gap-2">

                            {/* Fisr Pokemon value */}
                            <span className={firstHigher ? "font-bold" : ""}>

                                {firstValue}

                                {firstHigher && " ↑"}

                            </span>

                            {/* Left mirrored bar */}
                            <div aria-hidden="true" className="flex-1 h-4 border-2 border-green-900 bg-lime-100 flex justify-end">

                                <div className={firstHigher ? "bg-green-600" : "bg-gray-400"} style={{width: `${Math.min(firstValue / 255 * 100, 100)}%`}} />

                            </div>

                            {/* Right mirrored bar */}
                            <div aria-hidden="true" className="flex-1 h-4 border-2 border-green-900 bg-lime-100 flex">

                                <div className={secondHigher ? "bg-green-600" : "bg-gray-400"} style={{width: `${Math.min(secondValue / 255 * 100, 100)}%`}} />

                            </div>

                            {/* Second Pokemon value */}

                            <span className={secondHigher ? "font-bold" : ""}>

                                {secondValue}

                                {secondHigher && " ↑"}

                            </span>

                        </div>

                        {firstValue === secondValue && (

                            <p className="text-xs text-center">
                                Equal
                            </p>

                        )}
                        
                    </div>
                );
            })}

            <p className="text-sm">
                ↑ indicates the higher stat.
            </p>

            {/* Base Stat Total result */}
            <div className="border-2 border-green-900 bg-amber-300 p-3 text-center space-y-2">

                <h3 className="font-bold">
                    Base Stat Total Result
                </h3>

                <p className="text-2xl font-bold">
                    {firstTotal} vs {secondTotal}
                </p>

                <p className="capitalize font-bold">
                    {firstTotal === secondTotal ? "Tie!" : `${firstTotal > secondTotal ? first.name : second.name} has higher BST.`}
                </p>

                <p>
                    Difference: {difference}
                </p>

            </div>

        </section>
    );
}

// Higher stat is indicated using green, bold numbers and an upward arrow