import { takeInput } from "./io.ts";
import { Player } from "./player.ts";
import { DEFAULT_INFO } from "./json.ts";
import { displayQuests } from "./quests.ts";
import { saveGame, gameLoad } from "./json.ts";
import { importFile, writeToFile } from "./fileManager.ts";

const isFinished = false;
const isFighting = false;
const chestOpened = false;

const player: Player = new Player(DEFAULT_INFO.location, DEFAULT_INFO.level, DEFAULT_INFO.attack, DEFAULT_INFO.health, DEFAULT_INFO.items, DEFAULT_INFO.quests);

function isNumeric(str: string): boolean {
    return str.trim() !== "" && !isNaN(Number(str));
}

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

        if (isNumeric(input)) {
            if (isFighting) {
                switch(input) {
                    case "1": {
                        // attack
                        break;
                    }
                    case "2": {
                        // run away
                        break;
                    }
                }
            }
            else {
                let inputNumber = Number(input);
                if (inputNumber > 2 && chestOpened)
                    inputNumber += 1; // if chest is opened, move other options one down

                switch(inputNumber) {
                    case 1: {
                        // talk
                        break;
                    }
                    case 2: {
                        // open chest
                        break;
                    }
                    case 3: {
                        // go storage
                        break;
                    }
                    case 4: {
                        // go podnoze
                        break;
                    }
                }
            }
            continue; // dont enter the second switch
        }

        switch(input.toLowerCase()) {
            case "i": {
                player.displayInventory();
                break;
            }
            case "z": {
                displayQuests(player.getQuests());
                break;
            }
            case "s": {
                writeToFile(""); // placeholder, use game state json
                break;
            }
            case "w": {
                const importContent: string = await importFile();
                gameLoad(importContent);
                break;
            }
            case "q": {
                break;
            }
        }

    } while (!isFinished || input === "q");
}

main();