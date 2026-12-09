import { type Item } from "./item.ts";
import { type Quest, QuestState, checkQuests, displayQuests } from './quests.ts'

type Player = {
    level: number,
    attack: number,
    health: number,
    xp: number,
    items: Item[],
    quests: Quest[]
}

const player: Player = {
    level: 1,
    attack: 1,
    health: 8,
    xp: 0,
    items: [],
    quests: []
}

function pickup(item: Item) {
    player.items.push(item);
    // change player stats
    if (item.attack)
        player.attack += item.attack;
    if (item.health)
        player.health += item.health;
}

