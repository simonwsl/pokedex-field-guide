
// Session 45 - Reusable components
// Evolution chains

import { Link } from "react-router";

function formatRequirement(detail) {

    if(!detail) {
        return "";
    }

    const requirements = [];

    if (detail.trigger?.name) {
        requirements.push(
            detail.trigger.name.replace(/-/g, " ")
        );
    }

    if (detail.min_level != null) {
        requirements.push(`Level ${detail.min_level}`);
    }

    if (detail.item) {
        requirements.push(detail.item.name);
    }

    if (detail.held_item) {
        requirements.push(`Hold ${detail.held_item.name}`);
    }

    if (detail.min_happiness != null) {
        requirements.push(`Happiness ${detail.min_happiness}`);
    }

    if (detail.min_affection != null) {
        requirements.push(`Affection ${detail.min_affection}`);
    }

    if (detail.min_beauty != null) {
        requirements.push(`Beauty ${detail.min_beauty}`);
    }

    if (detail.time_of_day) {
        requirements.push(detail.time_of_day);
    }

    if (detail.location) {
        requirements.push(detail.location.name);
    }

    if (detail.known_move) {
        requirements.push(`Know ${detail.known_move.name}`);
    }

    if (detail.known_move_type) {
        requirements.push(`Know ${detail.known_move_type.name} move`);
    }

    if (detail.gender != null) {
        requirements.push(detail.gender === 1 ? "Female" : "Male");
    }

    if (detail.needs_overworld_rain) {
        requirements.push("During rain");
    }

    if (detail.turn_upside_down) {
        requirements.push("Turn device upside down");
    }

    if (detail.party_species) {
        requirements.push(`Party: ${detail.party_species.name}`);
    }

    if (detail.party_type) {
        requirements.push(`Party type: ${detail.party_type.name}`);
    }

    if (detail.trade_species) {
        requirements.push(`Trade for ${detail.trade_species.name}`);
    }

    if (detail.relative_physical_stats != null) {

        const comparison = detail.relative_physical_stats;

        requirements.push(comparison === 1 ? "Attack > Defense" : comparison === -1 ? "Attack < Defense" : "Attack = Defense");
    }

    return requirements.join(", ");

}

function EvolutionNode({ node, currentId }) {

    const id = Number(node.species.url.split("/").filter(Boolean).pop());

    const isCurrent = id === currentId;

    const requirements = node.evolution_details.map(formatRequirement).filter(Boolean).join(" OR ");

    const image = id <= 25 ? `/pokemon/${id}.png` : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

    return (

        <div className="space-y-3">

            {requirements && (

                <p className="text-sm capitalize">
                    Evolution: {requirements}
                </p>

            )}

            <Link 
                to={`/pokemon/${id}`}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex flex-wrap items-center gap-3 border-2 border-green-900 p-3 ${isCurrent ? "bg-amber-300 font-bold" : "bg-lime-100"}`}>

                <img src={image} alt="" className="w-16 h-16 object-contain" />

                <div className="min-w-0">

                    <p>
                        #{String(id).padStart(3, "0")}
                    </p>

                    <p className="capitalize break-words">
                        {node.species.name}
                    </p>

                    {isCurrent && (
                        <p className="text-xs">
                            Current Pokemon
                        </p>
                    )}

                </div>

            </Link>

            {node.evolves_to.length > 0 && (

                <div className="border-l-2 border-green-900 pl-3 space-y-3">

                    {node.evolves_to.map(child => (

                        <EvolutionNode key={child.species.name} node={child} currentId={currentId} />
                    
                    ))}

                </div>
            )}

        </div>
    );

}

export default function EvolutionChain({
    chain,
    currentId

}) {

    return (

        <section>

            <h2>
                Evolution Chain
            </h2>

            {chain ? (<EvolutionNode node={chain} currentId={currentId} />
            
        ): (

            <p>No evolution information available.</p>

        )}

        </section>
    );
}