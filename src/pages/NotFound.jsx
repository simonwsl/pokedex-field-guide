
// Session 51 - missing route

import { Link } from "react-router";

export default function NotFound() {

    return (
        <section className="border-4 border-green-900 bg-amber-100 p-6 space-y-4">

            <h1 className="text-3xl font-bold">
                Page not found
            </h1>

            <p>
                The page you are looking for does not exist.
            </p>

            <Link to="/" className="inline-block border-2 border-green-900 bg-amber-300 p-2">
                Return tot Field Guide
            </Link>
        </section>
    )
}