
// Defensive type matchups

import { getDefensiveMatchup } from "../utils/typeChart.js";

function MatchupGroup({ title, items, color }) {

    return (

        <div className="space-y-2">

            <h3 className="font-bold">
                {title}
            </h3>

            {items.length === 0 ? (

                <p className="text-sm">
                    None
                </p>

            ) : (

                <div className="flex flex-wrap gap-2">

                    {items.map(item => (

                        <span key={item.type} className={`border-2 border-green-900 px-2 py-1 capitalize text-sm ${color}`}>
                            {item.type} {item.multiplier}x
                        </span>

                    ))}

                </div>
            )}

        </div>
    );
}

export default function TypeMatchup({ types }) {

    const {
        weaknesses,
        resistances,
        immunities} = getDefensiveMatchup(types);

    return (

        <section className="border-4 border-green-900 bg-amber-100 p-4 space-y-4">

            <h2 className="text-xl font-bold">
                Type Matchups
            </h2>

            <MatchupGroup title="Weaknesses" items={weaknesses} colors="bg-red-200" />
            
            <MatchupGroup title="Resistances" items={resistances} colors="bg-green-200" />
            
            <MatchupGroup title="Immunities" items={immunities} colors="bg-gray-200" />
        
        </section>
    );
}

// Works with any Pokemon types (including dual-type Pokemon)