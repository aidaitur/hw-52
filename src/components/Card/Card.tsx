interface CardProps {
    rank: string;
    suit: string;
}

const Card: React.FC<CardProps> = (props) => {
    let suitSymbol = '';

    if (props.suit === 'diams') {
        suitSymbol = '♦';
    } else if (props.suit === 'hearts') {
        suitSymbol = '♥';
    } else if (props.suit === 'clubs') {
        suitSymbol = '♣';
    } else if (props.suit === 'spades') {
        suitSymbol = '♠';
    }

    return (
        <span className="card">
      <span className="rank">{props.rank}</span>
      <span className="suit">{suitSymbol}</span>
    </span>
    );
};

export default Card;
