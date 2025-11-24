import Card from "./Card";

class CardDeck {
    suits = ['diams', 'hearts', 'clubs', 'spades'];
    ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

    cards: Card[] = [];

    constructor() {
        for (let i = 0; i < this.suits.length; i++) {
            for (let j = 0; j < this.ranks.length; j++) {
                this.cards.push(new Card(this.ranks[j], this.suits[i]));
            }
        }
    }

    getCard() {
        if (this.cards.length === 0) {
            return null;
        }

        const index = Math.floor(Math.random() * this.cards.length);
        const removed = this.cards.splice(index, 1);
        return removed[0];
    }

    getCards(howMany: number) {
        const result: Card[] = [];
        for (let i = 0; i < howMany; i++) {
            const card = this.getCard();
            if (card !== null) {
                result.push(card);
            }
        }
        return result;
    }
}

export default CardDeck;
