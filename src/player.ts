import { type Item } from "./item.ts";
import { type Quest, QuestState } from './quests.ts'
import { type Place } from "./world.ts";
import { Enemy } from "./enemy.ts";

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
    displayInventory(): void {
        this.items.forEach((item, i) => {
            console.log(`${i+1}. ${item.name}`)
            if (item.health)
                console.log(`\t+${item.health} health`);
            if (item.attack)
                console.log(`\t+${item.attack} attack`);
            if (!item.attack && !item.health)
                console.log("doesnt affect stats");
        });
    }
    fightEnemy(enemy: Enemy) {
        enemy.takeDamage(this.attack);

        console.log(`${enemy.getName()} HP: ${enemy.getHealth()}`);

        if (!enemy.getIsDead()) {
            this.health = Math.max(0, this.health - enemy.getAttack());
            console.log(`${enemy.getName()} zadaje ci ${enemy.getAttack()}. masz teraz ${this.health} HP`);
        }
        else 
            console.log(`Pokonales ${enemy.getName()}`);
        
    }
}
