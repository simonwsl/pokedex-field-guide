
// Session 45 - Components and props
// Pokemon comparison card

import { Link } from "react-router";

export default function CompareCard({ pokemon }) {

    if (!pokemon || pokemon.unavailable) {

        return (

            <div className="border-4 border-green-900 bg-amber-100 p-4">

                <p role="status">  
                    {pokemon?.unavailable ? "Pokemon information unavailable." : "Loading Pokemon information..."}
                </p>

            </div>
        );
    }

    return (

        <article className="border-4 border-green-900 bg-amber-100 p-4 space-y-3 text-center">

            <p>
                #{String(pokemon.id).padStart(3, "0")}
            </p>

            <img src={pokemon.image} alt={pokemon.name} className="w-40 h-40 object-contain mx-auto" />

            <h2 className="text-2xl font-bold capitalize break-words">
                {pokemon.name}
            </h2>

            <div className="flex flex-wrap justify-center gap-2">

                {pokemon.types.map(type => (

                    <span key={type} className="border-2 border-green-900 bg-lime-200 px-2 py-1 capitalize">
                        {type}
                    </span>

                ))}

            </div>

            <p className="text-xl font-bold">
                BST: {pokemon.baseStatTotal}
            </p>

            <Link to={`/pokemon/${pokemon.id}`} className="inline-block border-2 border-green-900 bg-blue-200 px-3 py-2" >
                View Details
            </Link>

        </article>
    );
}