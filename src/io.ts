import * as readline from "readline/promises";
import { stdin, stdout } from "process";

let prompt : string = "Wpisz odpowiednią liczbe literke albo cos nwm ";

let gameInfo : string[] = ["Tu jest jakies miejsce", "Tu jest jakiś cel", "Tu masz cos zrobic", "Tu tez masz cos zrobic"];

const rl : readline.Interface = readline.createInterface({
    input: stdin,
    output: stdout,

});

export async function takeInput() : Promise<string> { 
    const allowedOptions: string[] = ["1", "2", "3", "4", "i", "z", "s", "w", "q"];

    let input : string;

    do {
    console.log(gameInfo.join("\n"));
    input = await rl.question(prompt + "\n");

    if (!allowedOptions.includes(input)) {
        console.log("Chuja zle napisales");
    }

    } while (!allowedOptions.includes(input));

    console.log(`User napisal: ${input}`);
    rl.close();
    return input;
}

takeInput(); // for testing

export async function requestInput(message: string): Promise<string> {
    const input: string = await rl.question(`${message}: `);

    return input;
}

