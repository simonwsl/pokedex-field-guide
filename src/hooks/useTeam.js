
// Session 46 - State and events
// Session 49 - LocalStorage
// Session 50 - Custom hooks

import { useState, useEffect } from "react";

const STORAGE_KEY = "pokedex.team.v1";

const MAX_TEAM_SIZE = 6;

// Load saved team
function loadTeam() {

    try {

        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return [];
        }

        const data = JSON.parse(saved);

        if (!Array.isArray(data)) {
            return [];
        }

        const validIds = data.filter(id => 

            Number.isInteger(id) && id >= 1 && id <= 1025
        );

        return [...new Set(validIds)].slice(0, MAX_TEAM_SIZE);

    } catch {

        return [];
    }
}

export default function useTeam() {

    const [teamIds, setTeamIds] = useState(loadTeam);

    // Save team whenever it changes
    useEffect(() => {

        try {

            localStorage.setItem(STORAGE_KEY, JSON.stringify(teamIds));

        } catch (error) {
            console.error("Could not save team:", error);
        }

    }, [teamIds]);

    // Derived values
    const teamCount = teamIds.length;

    const isFull = teamCount >= MAX_TEAM_SIZE;

    // Check if Pokemon is selected
    function isInTeam(id) {
        return teamIds.includes(id);
    }

    // Add Pokemon
    function addMember(id) {

        if (!Number.isInteger(id) || id < 1 || id > 1025) {
            return;
        }

        setTeamIds(previous => {

            if (previous.includes(id) || previous.length >= MAX_TEAM_SIZE) {
                return previous;
            }

            return [...previous, id];

        });
    }

    // Remove Pokemon
    function removeMember(id) {

        setTeamIds(previous => previous.filter(memberId => memberId !== id));

    }

    // Add or remove Pokemon
    function toggleMember(id) {

        if (isInTeam(id)) {

            removeMember(id);

        } else {

            addMember(id);
        }
    }

    // Clear entire team
    function clearTeam() {

        setTeamIds([]);
    }

    return {

        teamIds,
        teamCount,
        isFull,
        isInTeam,
        addMember,
        removeMember,
        toggleMember,
        clearTeam
    };
}