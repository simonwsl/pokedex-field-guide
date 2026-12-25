
// Session 45 - Components and props
// Individual team slot

import { Link } from "react-router";

import { useTeamContext } from "../context/TeamContext.jsx";

export default function TeamSlot({ slot, pokemonId, pokemon }) {

    const { removeMember } = useTeamContext();

    // Empty slot
    if (!pokemonId) {

        return (

            <article className="border-4 border-dashed border-green-900 bg-amber-100 p-4 min-h-48 flex flex-col items-center justify-center gap-2 text-center">
                
                <h2 className="font-bold">
                    Slot {slot}
                </h2>

                <p className="text-4xl" aria-hidden="true">
                    +
                </p>

                <p>Empty</p>

            </article>
        );
    }

    // Occupied slot
    return (

        <article className="border-4 border-green-900 bg-amber-100 p-3 space-y-3 text-center">

            <p className="text-sm">
                Slot {slot}
            </p>

            <p className="text-sm">
                #{String(pokemonId).padStart(3, "0")}
            </p>

            {!pokemon ? (

                <p role="status">
                    Loading Pokemon...
                </p>

            ) : pokemon.unavailable ? (

                <p>
                    Pokemon information unavailable.
                </p>

            ) : (

                <>

                    <img src={pokemon.image} alt={pokemon.name} className="w-28 h-28 object-contain mx-auto" />

                    <h2 className="font-bold capitalize break-words">
                        {pokemon.name}
                    </h2>

                    <div className="flex flex-wrap justify-center gap-1">

                        {pokemon.types.map(type => (

                            <span key={type} className="border border-green-900 bg-lime-200 px-2 py-1 text-xs capitalize">
                                {type}
                            </span>

                        ))}

                    </div>

                    <p className="text-sm">
                        BST: {pokemon.baseStatTotal}
                    </p>

                </>
            )}

            <Link to={`/pokemon/${pokemonId}`} aria-label={`View details for ${pokemon?.name || `Pokemon ${pokemonId}`}`} className="block border-2 border-green-900 bg-blue-200 hover:bg-blue-300 px-2 py-2 font-bold text-sm">
                View Details
            </Link>

            <button type="button" onClick={() => removeMember(pokemonId)} aria-label={`Remove ${pokemon?.name || `Pokemon ${pokemonId}`} from team`} className="w-full border-2 border-green-900 bg-red-200 hover:bg-red-300 px-2 py-2 font-bold text-sm">
                Remove
            </button>

        </article>
    );
}