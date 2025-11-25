import React, { useState } from 'react';
import './App.css';
import CardDeck from './lib/CardDeck';
import PokerHand from './lib/PokerHand';
import Card from './components/Card/Card';

const App: React.FC = () => {
    const [hand, setHand] = useState<{ rank: string; suit: string }[]>([]);
    const [combination, setCombination] = useState('');

    const deck = new CardDeck();

    const takeCards = () => {
        const newCards = deck.getCards(5);
        setHand(newCards);
        const pokerHand = new PokerHand(newCards);
        setCombination(pokerHand.getCombination());
    };

    let buttonOrText;
    if (deck.cards.length > 0) {
        buttonOrText = <button onClick={takeCards}>Взять 5 карт</button>;
    } else {
        buttonOrText = <p>Колода пустая</p>;
    }

    return (
        <div>
            {buttonOrText}
            <div id="cardsContainer" className="playingCards faceImages">
                {hand.map((c, i) => (
                    <Card key={i} rank={c.rank} suit={c.suit} />
                ))}
            </div>
            <div id="combinationContainer" className="combination">
                {combination && `Текущая рука: ${combination}`}
            </div>
        </div>
    );
};

export default App;
