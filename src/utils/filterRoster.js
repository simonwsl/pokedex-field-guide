

// Session 47 - Search and filtering
// Session 52 - Pure helper functions

export default function filterRoster(
    roster,
    search,
    selectedType

) {

    const query = search.trim().toLowerCase();

    return roster.filter(pokemon => {

        const matchesSearch =
            pokemon.name.toLowerCase().includes(query) ||
            String(pokemon.id) === query ||
            String(pokemon.id).padStart(3, "0") === query;
        
        const matchesType =
            selectedType === "all" ||
            pokemon.types.includes(selectedType);

        return matchesSearch && matchesType;
    });
}

// Supports partial name searches and exact number searches, 
// including padded numbers such as 025