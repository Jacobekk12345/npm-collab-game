import { takeInput, closeInput } from "./io.ts";
import { Player } from "./player.ts";
import { DEFAULT_INFO } from "./json.ts";
import { displayQuests } from "./quests.ts";
import { saveGame, gameLoad } from "./json.ts";
import { Enemy } from "./enemy.ts";

const isFinished = false;
const isFighting = false;
const chestOpened = false;

const player: Player = new Player(DEFAULT_INFO.location, DEFAULT_INFO.level, DEFAULT_INFO.attack, DEFAULT_INFO.health, DEFAULT_INFO.items, DEFAULT_INFO.quests);

function isNumeric(str: string): boolean {
    return str.trim() !== "" && !isNaN(Number(str));
}

const testEnemy = new Enemy("krab", 8, 2); //test enemy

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

        console.log("DEBUG: input = ", input);

        if (isNumeric(input)) {
            if (isFighting) {
                switch(input) {
                    case "1": {
                        player.fightEnemy(testEnemy);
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
                saveGame();
                break;
            }
            case "w": {
                gameLoad();
                break;
            }
            case "q": {
                closeInput();
                return;
            }
        }

    } while (!isFinished);
}

main();