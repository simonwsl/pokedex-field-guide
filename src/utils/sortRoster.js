
// Session 47 - Sorting
// Session 52 - Non-mutating helper

export default function sortRoster(roster, sortBy) {

    const sorted = [...roster]; // create new array so original dataset not mutated

    if (sortBy === "id-asc") {
        sorted.sort((a, b) => a.id - b.id);

    } else if (sortBy === "id-desc") {
        sorted.sort((a, b) => b.id - a.id);
        
    } else if (sortBy === "name-asc") {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        
    } else if (sortBy === "name-desc") {
        sorted.sort((a, b) => b.name.localeCompare(a.name));
    } 

    return sorted;
}