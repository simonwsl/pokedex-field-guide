
// Session 50 - Team builder

export default function TeamPage() {

    return (

        <section className="space-y-4">

            <h1 className="text-3xl font-bold">
                Team Builder
            </h1>

            <p>
                Build your team of up to 6 Pokemon.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Array.from({ length: 6}, (_, index) => (

                    <div key={index} className="border-4 border-dashed border-green-900 bg-amber-100 p-6 text-center">
                        <p>Slot {index + 1}</p>

                        <p>Empty</p>

                    </div>
                ))}
            </div>

        </section>
    );

}

// 6 slots layout 