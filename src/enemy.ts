export class Enemy {
    private health: number;
    private attack: number;
    private name: string;

    private isDead: boolean = false;

    constructor(name: string, health: number, attack: number) {
        this.health = health;
        this.name = name;
        this.attack = attack;
    }

    takeDamage(damage: number): void {
        this.health = Math.max(0, this.health - damage);
        if (this.health === 0)
            this.isDead = true;
    }

    getAttack(): number {
        return this.attack;
    }

    getIsDead(): boolean {
        return this.isDead;
    }

    getName(): string {
        return this.name;
    }

    getHealth(): number {
        return this.health;
    }
};

