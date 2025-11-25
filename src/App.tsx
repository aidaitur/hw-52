import './App.css';
import CardDeck from './lib/CardDeck';
import PokerHand from './lib/PokerHand';

const App = () => {
    const deck = new CardDeck();

    const takeCards = () => {
        const newCards = deck.getCards(5);
        showCards(newCards);

        const pokerHand = new PokerHand(newCards);
        showCombination(pokerHand.getCombination());
    };

    const showCards = (cardsToShow: { rank: string; suit: string }[]) => {
        const container = document.getElementById('cardsContainer');
        if (container === null) {
            return;
        }

        container.innerHTML = '';
        for (let i = 0; i < cardsToShow.length; i++) {
            const cardDiv = document.createElement('div');
            cardDiv.innerText = cardsToShow[i].rank + ' ' + cardsToShow[i].suit;
            container.appendChild(cardDiv);
        }
    };

    const showCombination = (combination: string) => {
        const comboContainer = document.getElementById('combinationContainer');
        if (comboContainer === null) {
            return;
        }

        comboContainer.innerText = `Текущая рука: ${combination}`;
    };

    const showButtonOrText = () => {
        if (deck.cards.length > 0) {
            return <button onClick={takeCards}>Взять 5 карт</button>;
        } else {
            return <p>Колода пустая</p>;
        }
    };

    return (
        <div>
            {showButtonOrText()}
            <div id="cardsContainer" className="playingCards faceImages"></div>
            <div id="combinationContainer" className="combination"></div>
        </div>
    );
};

export default App;
