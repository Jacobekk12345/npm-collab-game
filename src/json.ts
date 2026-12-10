
const jsonKey = "game-status"; // for change

interface defaultGameStatus {
    id : number; // for change
    name : string; // for change
}

export function defaultGameStatus() {
    return {
        // health, location...
    };
}


let gameStatus = defaultGameStatus();

export function saveGame(): boolean {
    try {
        localStorage.setItem(jsonKey, JSON.stringify(gameStatus));
        return true;
    } catch (error) {
        console.error("Saving error: ", error);
        return false;
    }
}

export function gameLoad(): boolean{
    const text = localStorage.getItem(jsonKey);
    if (text === null) {
        return false;
    }

    try {
        const save = JSON.parse(text);

        gameStatus = {...defaultGameStatus(), ...save};
        return true;
    } catch (error) {
        console.error("Corrupted save:", error);
        return false;
    }
}

export function newGame() {
    localStorage.removeItem(jsonKey);
    gameStatus = defaultGameStatus();
}