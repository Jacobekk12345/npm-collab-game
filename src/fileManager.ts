import { input } from "@inquirer/prompts"
import { access, readFile, writeFile } from "node:fs/promises"
import { requestInput } from "./io";
import { request } from "node:http";

export async function importFile(): Promise<string> {
    const filePath = await input({
        message: "Podaj sciezke do pliku ktory chcesz importowac: ",
        validate: async (path) => {
            try {
                await access(path);
                return true;
            }
            catch {
                return "plik nie istnieje"
            }
        }
    });

    const content: string = await readFile(filePath, "utf-8");

    console.log("zaimportowano plik");

    return content;
}

export async function writeToFile(content: string): Promise<void> {
    const filePath: string = await requestInput("Podaj sciezke pliku do ktorego chcesz wyeksportowac gre");

    await writeFile(filePath, content);
}