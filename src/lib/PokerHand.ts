import Card from "./Card";

class PokerHand {
    public myHand: Card[];

    constructor(myHand: Card[]) {
        this.myHand = myHand;
    }

    public getCombination(): string {
        const rankCount: { [key: string]: number } = {};
        for (let i = 0; i < this.myHand.length; i++) {
            const rank = this.myHand[i].rank;
            if (rankCount[rank] === undefined) {
                rankCount[rank] = 1;
            } else {
                rankCount[rank] += 1;
            }
        }

        const suitCount: { [key: string]: number } = {};
        for (let i = 0; i < this.myHand.length; i++) {
            const suit = this.myHand[i].suit;
            if (suitCount[suit] === undefined) {
                suitCount[suit] = 1;
            } else {
                suitCount[suit] += 1;
            }
        }

        let isFlush = false;
        const suitCountsArray = Object.values(suitCount);
        for (let i = 0; i < suitCountsArray.length; i++) {
            if (suitCountsArray[i] === 5) {
                isFlush = true;
                break;
            }
        }

        const ranksOrder = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"];
        const ranksAsNumbers: number[] = [];
        for (let i = 0; i < this.myHand.length; i++) {
            const rank = this.myHand[i].rank;
            let index = 0;
            for (let j = 0; j < ranksOrder.length; j++) {
                if (ranksOrder[j] === rank) {
                    index = j;
                    break;
                }
            }
            ranksAsNumbers.push(index);
        }

        for (let i = 0; i < ranksAsNumbers.length; i++) {
            for (let j = i + 1; j < ranksAsNumbers.length; j++) {
                if (ranksAsNumbers[j] < ranksAsNumbers[i]) {
                    const temp = ranksAsNumbers[i];
                    ranksAsNumbers[i] = ranksAsNumbers[j];
                    ranksAsNumbers[j] = temp;
                }
            }
        }

        let isStraight = true;
        for (let i = 0; i < ranksAsNumbers.length - 1; i++) {
            if (ranksAsNumbers[i + 1] !== ranksAsNumbers[i] + 1) {
                isStraight = false;
                break;
            }
        }

        let royal = false;
        if (isStraight && isFlush && ranksAsNumbers[0] === 8) {
            royal = true;
        }

        if (royal) return "Роял-флэш";
        if (isStraight && isFlush) return "Стрит-флэш";

        let fours = 0;
        let threes = 0;
        let pairs = 0;

        for (const rank in rankCount) {
            if (rankCount[rank] === 4) {
                fours = 1;
            } else if (rankCount[rank] === 3) {
                threes += 1;
            } else if (rankCount[rank] === 2) {
                pairs += 1;
            }
        }

        if (fours === 1) return "Каре";
        if (threes === 1 && pairs === 1) return "Фулл-хаус";
        if (isFlush) return "Флэш";
        if (isStraight) return "Стрит";
        if (threes === 1) return "Тройка";
        if (pairs === 2) return "Две пары";
        if (pairs === 1) return "Пара";

        return "Старшая карта";
    }
}

export default PokerHand;
