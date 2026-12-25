
// Field Guide - Main roster page

// Session 45 - Components and props
// Session 47 - Rendering lists
// Session 49 - Live API data
// Session 50 - Custom hooks
// Session 51 - URL search parameters
// Session 52 - Pure helper functions

import { useSearchParams } from "react-router";

import usePokemon from "../hooks/usePokemon.js";

import PokemonCard from "../components/PokemonCard.jsx";

import filterRoster from "../utils/filterRoster.js";

import sortRoster from "../utils/sortRoster.js";

import { pokemonTypes } from "../utils/pokemonApi.js";

// upgrade to 'useParams'
//import { useState } from "react";

export default function FieldGuide() {

    const {
        roster,
        source,
        loading,
        error,
        changeSource} = usePokemon();


    // Read controls from URL
    const [searchParams, setSearchParams] = useSearchParams();

    const search = searchParams.get("search") || "";

    const requestedType = searchParams.get("type");

    const selectedType = pokemonTypes.includes(requestedType) ? requestedType : "all";


    const requestedSort = searchParams.get("sort");

    const sortOptions = [
        "id-asc",
        "id-desc",
        "name-asc",
        "name-desc"
    ];

    const sortBy = sortOptions.includes(requestedSort) ? requestedSort : "id-asc";

    const view = searchParams.get("view") === "list" ? "list" : "grid";

    const page = Math.max(1, parseInt(searchParams.get("page"), 10) || 1);

    
    // Update URL parameters
    function updateParam(name, value) {

        setSearchParams(previous => {
            const next = new URLSearchParams(previous);

            next.set(name, value);

            if (
                name === "search" ||
                name === "type" ||
                name === "sort"
            ) {
                next.set("page", "1");
            }

            return next;
        });
    }

    // Reset controls
    function clearFilters() {

        setSearchParams({});
    }

    //Switch data source
    function selectSource(nextSource) {
        
        changeSource(nextSource);

        updateParam("page", "1");
    }

    // Filter and sort roster
    const filteredRoster = filterRoster(
        roster, 
        search,
        selectedType
    );

    const sortedRoster = sortRoster(
        filteredRoster,
        sortBy
    );


    // Session 46 - Pagination
    const pageSize = 12;

    const totalPage = Math.max(1, Math.ceil(sortedRoster.length / pageSize));

    const currentPage = Math.min(page, totalPage);

    const startIndex = (currentPage - 1) * pageSize;

    const visiblePokemon = sortedRoster.slice(startIndex, startIndex + pageSize);

    return (
        <section className="space-y-4">

            <h1 className="text-3xl font-bold">
                Field Guide
            </h1>

            <p>
                Explore Pokemon from the National Pokedex.
            </p>

            {/* Data source controls */}
            <div className="flex flex-wrap gap-2">

                <button 
                    type="button" 
                    onClick={() => selectSource("live")}
                    aria-pressed={source === "live"} 
                    className={`border-2 border-green-900 p-2 
                            ${source === "live" ? "bg-amber-300 font-bold" : "bg-amber-100"}`}>
                    Live Pokedex
                </button>

                <button 
                    type="button" 
                    onClick={() => selectSource("sample")}                    
                    aria-pressed={source === "sample"} 
                    className={`border-2 border-green-900 p-2 
                            ${source === "sample" ? "bg-amber-300 font-bold" : "bg-amber-100"}`}>                    
                    Offline Sample
                </button>
            </div>

            {/* Offline notice */}

            {source === "sample" && (

                <p
                    role="status"
                    className="border-2 border-green-900 bg-amber-200 p-3">

                    {error || "Using offline sample of 25 Pokemon."}
                </p>
            )}

            {/* Search and filter panel */}
            <div className="border-4 border-green-900 bg-amber-100 p-4 space-y-4">

                <h2 className="text-xl font-bold">
                    Find Pokemon
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

                    {/* Search */}
                    <div className="space-y-1">

                        <label htmlFor="pokemon-search" className="block font-bold">
                            Search
                        </label>

                        <input 
                            id="pokemon-search" 
                            type="search" 
                            value={search} 
                            placeholder="Name or number" 
                            onChange={event => updateParam("search", event.target.value)} 
                            className="w-full border-2 border-green-900 bg-white p-2"
                            />

                    </div>

                    {/* Type filter */}
                    <div className="space-y-1">

                        <label htmlFor="type-filter" className="block font-bold">
                            Type
                        </label>

                        <select 
                            id="type-filter"
                            value={selectedType}
                            onChange={event => updateParam("type", event.target.value)}
                            className="w-full border-2 border-green-900 bg-white p-2 capitalize">

                            <option value="all">
                                All Types
                            </option>

                            {pokemonTypes.map(type => (

                                <option 
                                    key={type} 
                                    value={type}>
                                        
                                    {type}
                                </option>
                            ))}

                        </select>

                    </div>

                    {/* Sorting */}
                    <div className="space-y-1">

                        <label htmlFor="pokemon-sort" className="block font-bold">
                            Sort by
                        </label>

                        <select 
                            id="pokemon-sort"
                            value={sortBy}
                            onChange={event => updateParam("sort", event.target.value)}
                            className="w-full border-2 border-green-900 bg-white p-2">
                            
                            <option value="id-asc">Number: Low to High</option>
                            <option value="id-desc">Number: High to Low</option>
                            <option value="name-asc">Name: A-Z</option>
                            <option value="name-desc">Name: Z-A</option>

                        </select>

                    </div>

                </div>

                {/* Clear and view controls */}
                <div className="flex flex-wrap gap-2">

                    <button 
                        type="button"
                        onClick={clearFilters}
                        className="border-2 border-green-900 bg-red-200 px-3 py-2">
                        Clear Filters
                    </button>

                    <button
                        type="button"
                        onClick={() => updateParam("view", "grid")}
                        aria-pressed={view === "grid"}
                        className={`border-2 border-green-900 px-3 py-2 ${view === "grid" ? "bg-amber-300 font-bold" : "bg-amber-100"}`}>
                        Grid
                    </button>


                    <button
                        type="button"
                        onClick={() => updateParam("view", "list")}
                        aria-pressed={view === "list"}
                        className={`border-2 border-green-900 px-3 py-2 ${view === "list" ? "bg-amber-300 font-bold" : "bg-amber-100"}`}>
                        List
                    </button>

                </div>

            </div>

            {/* Loading state */}

            {loading ? (

                <div role="status" className="space-y-3">

                    <p>Loading Pokemon...</p>     

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

                        {Array.from({ length: 12 }, (_, index) => (

                            <div 
                                key={index}
                                aria-hidden="true"
                                className="border-4 border-green-900 bg-amber-100 h-56 motion-safe:animate-pulse"/>
                            )
                        )}    

                    </div>   

                </div>

            ) : sortedRoster.length === 0 ? (

                /* Empty search results */
                <div 
                    role="status" 
                    className="border-4 border-green-900 bg-amber-100 p-6 text-center space-y-3">

                    <h2 className="text-xl font-bold">
                        No Pokemon found
                    </h2>

                    <p>
                        Try another name, number or type.
                    </p>

                    <button 
                        type="button"
                        onClick={clearFilters}
                        className="border-2 border-green-900 bg-amber-300 px-4 py-2">
                        Clear Filters
                    </button>

                </div>

            ) : (
                <>

                    {/* Result count */}
                    <p role="status">
                        Showing {startIndex + 1}
                        {" - "}
                        {Math.min(startIndex + pageSize, sortedRoster.length)}
                        {" "}of {sortedRoster.length} Pokemon
                    </p>

                    {/* Pokemon roster */}

                    <div className={`grid gap-4 ${view === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4" : "grid-cols-1"}`}>

                        {visiblePokemon.map(pokemon => (
                            <PokemonCard 
                                key={`${source}-${pokemon.id}`}
                                pokemon={pokemon}
                                view={view}/>

                        ))}

                    </div>

                    {/* Session 46 - Pagination */}
                    <div className="flex flex-wrap items-center justify-center gap-3 py-4">

                        <button 
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() => updateParam("page", currentPage - 1)}
                            className="border-2 border-green-900
                                        bg-amber-100 px-4 py-2
                                        disabled:opacity-50
                                        disabled:cursor-not-allowed">
                            Previous
                        </button>

                        <p aria-live="polite" className="font-bold">
                            Page {currentPage} of {totalPage}
                        </p>

                        <button 
                            type="button"
                            disabled={currentPage === totalPage}
                            onClick={() => updateParam("page", currentPage + 1)}
                            className="border-2 border-green-900
                                        bg-amber-100 px-4 py-2
                                        disabled:opacity-50
                                        disabled:cursor-not-allowed">
                            Next
                        </button>
                    </div>

                </>
            )}

        </section>
    );
}