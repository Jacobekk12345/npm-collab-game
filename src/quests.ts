export const QuestState = {
    FINISHED: 0,
    NEW_FINISHED: 1,
    NOT_FINISHED: 2
}
export type QuestState = typeof QuestState[keyof typeof QuestState];

export type Quest = {
    description: string;
    name: string;
    state: QuestState
}
export function checkQuests(quests: Quest[]) {
    quests.forEach((element: Quest) => {
        if (element.state == QuestState.NEW_FINISHED) {
            element.state = QuestState.FINISHED;
            console
        }
    });
}
export function displayQuests(quests: Quest[]) {
    if (quests.length === 0)
        return;
    
    console.log("TWOJE CELE");
    quests.forEach((quest, i) => {
        console.log(`${i+1}. ${quest.name}${quest.state !== QuestState.NOT_FINISHED ? " - wykonany" : ""}`);
        console.log(quest.description);
    });
}