import { input } from "@inquirer/prompts"
import { access, readFile } from "node:fs/promises"

export async function importFile() {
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

    const content = await readFile(filePath, "utf-8");

    console.log("zaimportowano plik");

    return content;
}