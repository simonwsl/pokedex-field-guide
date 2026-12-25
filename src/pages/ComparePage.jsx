
// Compare Pokemon

export default function ComparePage() {

    return (
        <section className="space-y-4">

            <h1 className="text-3xl font-bold">
                Compare Pokemon
            </h1>

            <p>Compare the stats of two Pokemon.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div className="border-4 border-green-900 bg-amber-100 p-6">
                    First Pokemon
                </div>

                <div className="border-4 border-green-900 bg-amber-100 p-6">
                    Second Pokemon
                </div>

            </div>
        </section>
    )
}