
// Session 45 - Components and props
// Session 47 - Derived data
// Team analysis

import teamAnalysis from "../utils/teamAnalysis.js";

const statLabels = {
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    "special-attack": "Sp. Attack",
    "special-defense": "Sp. Defense",
    speed: "Speed"
};

export default function TeamAnalysis({ members, teamCount, loading }) {

    // Wait until current team information is ready
    if (loading) {

        return (

            <section className="border-4 border-green-900 bg-amber-100 p-4">

                <h2 className="text-xl font-bold">
                    Team Analysis
                </h2>

                <p role="status">
                    Calculating team information...
                </p>

            </section>
        );
    }

    const analysis = teamAnalysis(members);

    return (

        <section className="space-y-4">

            <h2 className="text-2xl font-bold">
                Team Analysis
            </h2>

            {teamCount === 0 ? (

                <div className="border-4 border-green-900 bg-amber-100 p-4">

                    <p>
                        Add Pokemon to view your team analysis.
                    </p>

                </div>

            ) : (

                <>

                    {/* Incomplete data warning */}
                    {analysis.memberCount < teamCount && (

                        <p role="status" className="border-2 border-green-900 bg-amber-300 p-3">
                            Analysis uses {analysis.memberCount} 
                            {" "}of {teamCount} members.
                            Some Pokemon information is unavailable.
                        </p>

                    )}

                    {/* Summary cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">

                        <div className="border-4 border-green-900 bg-amber-100 p-3 text-center">

                            <h3>
                                Members
                            </h3>

                            <p className="text-2xl font-bold">
                                {teamCount}/6
                            </p>

                        </div>

                        <div className="border-4 border-green-900 bg-amber-100 p-3 text-center">

                            <h3>
                                Average BST
                            </h3>

                            <p className="text-2xl font-bold">
                                {analysis.memberCount ? Math.round(analysis.averageBST) : "N/A"}
                            </p>

                        </div>

                        <div className="border-4 border-green-900 bg-amber-100 p-3 text-center">

                            <h3>
                                Type Coverage
                            </h3>

                            <p className="text-2xl font-bold">
                                {analysis.memberCount ? `${analysis.coveredTypes.length}/18` : "N/A"}
                            </p>

                        </div>

                        <div className="border-4 border-green-900 bg-amber-100 p-3 text-center">

                            <h3>
                                Shared Weaknesses
                            </h3>

                            <p className="text-2xl font-bold">
                                {analysis.memberCount ? analysis.sharedWeaknesses.length : "N/A"}
                            </p>

                        </div>

                    </div>

                    {analysis.memberCount > 0 && (

                        <>

                            {/* Team types */}
                            <div className="border-4 border-green-900 bg-amber-100 p-4 space-y-3">

                                <h3 className="text-xl font-bold">
                                    Team Types
                                </h3>

                                <div className="flex flex-wrap gap-2">

                                    {analysis.teamTypes.map(type => (

                                        <span key={type} className="border-2 border-green-900 bg-lime-200 px-3 py-1 capitalize">
                                            {type}
                                        </span>

                                    ))}

                                </div>

                            </div>

                            {/* Average stats */}
                            <div className="border-4 border-green-900 bg-amber-100 p-4 space-y-3">

                                <h3 className="text-xl font-bold">
                                    Average Base Stats
                                </h3>

                                {analysis.averageStats.map(stat => (

                                    <div key={stat.name} className="space-y-1">

                                        <div className="flex justify-between">

                                            <span>
                                                {statLabels[stat.name]}
                                            </span>

                                            <span className="font-bold">
                                                {stat.value.toFixed(1)}
                                            </span>

                                        </div>

                                        <div aria-hidden="true" className="h-4 border-2 border-green-900 bg-lime-100">

                                            <div className="h-full bg-green-600" style={{width: `${Math.min(stat.value / 255 * 100, 100)}%`}} />

                                        </div>

                                    </div>

                                ))}

                            </div>

                            {/* Offensive coverage */}
                            <div className="border-4 border-green-900 bg-amber-100 p-4 space-y-4">

                                <h3 className="text-xl font-bold">
                                    Offensive Type Coverage
                                </h3>

                                <p className="text-sm">
                                    Types your team can hit 
                                    super effectively using
                                    its own Pokemon types.
                                </p>

                                <h4 className="font-bold">

                                    Covered Types
                                    ({analysis.coveredTypes.length})

                                </h4>

                                <div className="flex flex-wrap gap-2">

                                    {analysis.coveredTypes.length === 0 && <p>None</p>}

                                    {analysis.coveredTypes.map(type => (

                                        <span key={type} className="border-2 border-green-900 bg-green-200 px-2 py-1 capitalize text-sm">
                                            {type}
                                        </span>

                                    ))}

                                </div>

                                <h4 className="font-bold">

                                    Uncovered Types
                                    ({analysis.uncoveredTypes.length})

                                </h4>

                                <div className="flex flex-wrap gap-2">

                                    {analysis.uncoveredTypes.length === 0 && <p>None</p>}
                                    
                                    {analysis.uncoveredTypes.map(type => (

                                        <span key={type} className="border-2 border-green-900 bg-gray-300 px-2 py-1 capitalize text-sm">
                                            {type}
                                        </span>

                                    ))}

                                </div>

                            </div>

                            {/* Shared weaknesses */}
                            <div className="border-4 border-green-900 bg-amber-100 p-4 space-y-3">

                                <h3 className="text-xl font-bold">
                                    Shared Weaknesses
                                </h3>

                                <p className="text-sm">
                                    Attacking types that are
                                    super effective against 
                                    two or more team members.
                                </p>

                                {analysis.sharedWeaknesses.length === 0 ? (

                                    <p>
                                        No shared weaknesses found 
                                        among available members.
                                    </p>

                                ) : (

                                    <ul className="space-y-2">

                                        {analysis.sharedWeaknesses.map(weakness => (

                                            <li key={weakness.type} className="border-2 border-green-900 bg-red-200 p-3">

                                                <div className="flex flex-wrap justify-between gap-2">

                                                    <strong className="capitalize">

                                                        {weakness.type}

                                                    </strong>

                                                    <span>

                                                        {weakness.count}
                                                        {" "}members weak

                                                    </span>

                                                </div>

                                                <p className="capitalize text-sm break-words">
                                                    {weakness.members.join(", ")}
                                                </p>

                                            </li>

                                        ))}

                                    </ul>

                                )}

                            </div>

                        </>

                    )}

                </>

            )}

        </section>
    );
}