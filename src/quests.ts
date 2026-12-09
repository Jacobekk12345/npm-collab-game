export enum QuestState {
    FINISHED,
    NEW_FINISHED,
    NOT_FINISHED
}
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