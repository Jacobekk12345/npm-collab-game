import { takeInput } from "./io"

console.log("hello world")



function start() {
    console.log("Wczytac zapis czy zaczac od nowa? Y/N")
    let inp: string = takeInput();
    if (inp === "Y") {
        // TODO: wczytaj zapis
        // TODO: pokaz dostepne zapisy.
        return;
    } 
    // od nowa
    // TODO: load default 
}
function loop() {
    console.log(Player.getCurrentPlaceDescription());


}
function exit() {

}

