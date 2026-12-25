
// Session 45 - Components and props
// Show the base stat in bars

const statLabels = {

    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    "special-attack": "Sp. Attack",
    "special-defense": "Sp. Defense",
    speed: "Speed"
};

export default function StatBars({ stats }) {

    const total = stats.reduce((sum, stat) => sum + stat.value, 0);

    return (

        <section className="border-4 border-green-900 bg-amber-100 p-4 space-y-3">
            
            <h2 className="text-xl font-bold">
                Base Stats
            </h2>

            {stats.map(stat => (

                <div key={stat.name} className="space-y-1">

                    <div className="flex justify-between gap-2">

                        <span>
                            {statLabels[stat.name] || stat.name}
                        </span>

                        <span className="font-bold">
                            {stat.value}
                        </span>

                    </div>

                    <div className="h-4 bg-lime-100 border-2 border-green-900" aria-hidden="true">

                        <div 
                            className="h-full bg-green-600" 
                            style={{ width: `${Math.min(stat.value / 255 * 100, 100)}%`}} />

                    </div>

                </div>

            ))}

            <p className="border-t-2 border-green-900 pt-3 font-bold">
                Base Stat Total: {total}
            </p>

        </section>
    );
}