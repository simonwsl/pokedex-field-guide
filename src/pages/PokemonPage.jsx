
// Session 51 - Dynamic route params

import { Link, useParams } from "react-router";

export default function PokemonPage() {

    const { id } = useParams();

    return (
        <section className="space-y-4">

            <Link to="/" className="inline-block border-2 border-green-900 bg-amber-300 p-2">
                Back to Field Guide
            </Link>

            <h1 text-3xl font-bold>
                Pokemon Details
            </h1>

            <div className="border-4 border-green-900 bg-amber-100 p-4">
                Pokemon ID: {id}
            </div>

        </section>
    );
}