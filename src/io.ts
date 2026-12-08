import * as readline from "readline/promises";
import { stdin, stdout } from "process";

let prompt : String = "Wpisz odpowiednią liczbe literke albo cos nwm ";

let gameInfo : String[] = ["Tu jest jakies miejsce", "Tu jest jakiś cel", "Tu masz cos zrobic", "Tu tez masz cos zrobic"];

const rl = readline.createInterface({
    input: stdin,
    output: stdout,

});

export async function takeInput() { 
    const allowedOptions: string[] = ["1", "2", "3", "4", "i", "z", "s", "w", "q"];

    let input : String = "";

    console.log(gameInfo.join("\n"));
    input = await rl.question(prompt + "\n");

    

    console.log(`User napisal: ${input}`);
    rl.close();
}

takeInput(); // for testing


