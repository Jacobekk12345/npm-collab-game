import { takeInput } from "./io.ts";
import { Player } from "./player.ts"
import { DEFAULT_INFO } from "./json.ts";
import { displayQuests } from "./quests.ts";
import { saveGame, gameLoad } from "./json.ts";

const isFinished = false;

const player: Player = new Player(DEFAULT_INFO.location, DEFAULT_INFO.level, DEFAULT_INFO.attack, DEFAULT_INFO.health, DEFAULT_INFO.items, DEFAULT_INFO.quests);

async function main() {
    let input: string = "";    
    do {
        try {
            input = await takeInput();
        }
        catch (e) {
            console.log("Error: ", e);
            continue;
        }

        switch(input.toLowerCase()) { // TODO: add logic for 1-4
            case "i": {
                // display inventory
                break;
            }
            case "z": {
                displayQuests(player.getQuests());
                break;
            }       
            case "s": {
                saveGame();
                break;
            }
            case "w": {
                gameLoad();
                break;
            }
            case "q": {
                break;
            }
        }

    } while (!isFinished || input === "q");
}

main();