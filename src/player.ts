import { type Item } from "./item.ts";
import { type Quest } from './quests.ts'
import { Place } from "./world.ts";

class Player {
    private location: number;
    private level: number;
    private attack: number;
    private health: number;
    private items: Item[];
    private quests: Quest[];

    constructor(location: number, level: number, attack: number, health: number, items: Item[], quests: Quest[]) {
        this.location = location;
        this.level = level;
        this.attack = attack;
        this.health = health;
        this.items = items;
        this.quests = quests;
    }

    pickupItem(item: Item) {
        this.items.push(item);
        if (item.attack)
            this.attack += item.attack;
        if (item.health)
            this.health += item.health;
    }

    go(place: Place) {
        this.location = place.id;
    }
}
