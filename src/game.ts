import { takeInput } from "./io.ts";
import { Player } from "./player.ts"
import { DEFAULT_INFO } from "./json.ts";
import { displayQuests } from "./quests.ts";

const isFinished = false;

const player: Player = new Player(DEFAULT_INFO.location, DEFAULT_INFO.level, DEFAULT_INFO.attack, DEFAULT_INFO.health, DEFAULT_INFO.items, DEFAULT_INFO.quests);

async function main() {
    let input: string;    
    do {
        try {
            input = await takeInput();
        }
        catch (e) {
            console.log("Error: ", e);
            continue;
        }

        switch(input.toLowerCase()) {
            case "i": {
                // display inventory
                break;
            }
            case "z": {
                displayQuests(player.getQuests());
                break;
            }       
            case "s": {
                
                break;
            }
        }

    } while (!isFinished);
}