import React from 'react';
import Card from '../Card/Card';
import styles from './Board.module.css';

const Board = ({ cards, onCardClick }) => {

    const getColumnCount = () => {
        const totalCards = cards.length;
        if (totalCards <= 12) {
            return 4;
        }
        if (totalCards <= 16) {
            return 4;
        }
        return 5;
    };

    const columns = getColumnCount();

    // 2. Створюємо динамічний стиль для сітки
    const boardStyle = {
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
    };

    return (

        <div className={styles.board} style={boardStyle}>
            {cards.map((card, index) => (
                <Card
                    key={card.id}
                    face={card.face}
                    isFlipped={card.isFlipped || card.isMatched}
                    onClick={() => onCardClick(index)}
                />
            ))}
        </div>
    );
};

export default Board;