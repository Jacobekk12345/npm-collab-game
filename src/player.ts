import { type Item } from "./item.ts";
import { type Quest, QuestState } from './quests.ts'
import { Place } from "./world.ts";

export class Player {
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

    pickupItem(item: Item): void {
        this.items.push(item);
        if (item.attack)
            this.attack += item.attack;
        if (item.health)
            this.health += item.health;
    }

    go(place: Place): void {
        this.location = place.id;
    }

    getLocation(): number {
        return this.location;
    }
    getLevel(): number {
        return this.level;
    }
    getAttack(): number {
        return this.attack;
    }
    getHealth(): number { 
        return this.health;
    }
    getItems(): Item[] {
        return this.items;
    }
    getQuests(state?: QuestState): Quest[] {
        if (state)
            return this.quests.filter((quest) => quest.state === state);
        
        return this.quests;
    }
}
