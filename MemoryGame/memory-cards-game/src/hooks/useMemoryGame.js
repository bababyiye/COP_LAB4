import { useState, useEffect, useCallback } from 'react'; // 1. Імпортуємо useCallback
import { generateShuffledCards } from '../utils/cardUtils';

export const useMemoryGame = (pairsCount, onGameWon) => {
    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [moves, setMoves] = useState(0);
    const [isChecking, setIsChecking] = useState(false);

    // 2. "Обгортаємо" функцію в useCallback
    // Тепер ця функція буде створена заново тільки якщо зміниться `pairsCount`
    const startGame = useCallback(() => {
        setCards(generateShuffledCards(pairsCount));
        setFlippedCards([]);
        setMoves(0);
        setIsChecking(false);
    }, [pairsCount]); // 3. Вказуємо залежність

    const handleCardClick = (cardIndex) => {
        if (isChecking || cards[cardIndex].isFlipped || cards[cardIndex].isMatched) {
            return;
        }

        const newCards = [...cards];
        newCards[cardIndex].isFlipped = true;
        setCards(newCards);
        setFlippedCards([...flippedCards, cardIndex]);
    };

    useEffect(() => {
        if (flippedCards.length === 2) {
            setIsChecking(true);
            setMoves(moves + 1);

            const [firstIndex, secondIndex] = flippedCards;
            const firstCard = cards[firstIndex];
            const secondCard = cards[secondIndex];

            setTimeout(() => {
                if (firstCard.face === secondCard.face) {
                    setCards(prevCards => prevCards.map(card =>
                        card.face === firstCard.face ? { ...card, isMatched: true } : card
                    ));
                } else {
                    setCards(prevCards => prevCards.map((card, index) =>
                        index === firstIndex || index === secondIndex ? { ...card, isFlipped: false } : card
                    ));
                }
                setFlippedCards([]);
                setIsChecking(false);
            }, 1000);
        }
    }, [flippedCards, cards]);

    useEffect(() => {
        // Перевіряємо, чи `onGameWon` є функцією, перед викликом
        if (cards.length > 0 && cards.every(card => card.isMatched) && typeof onGameWon === 'function') {
            onGameWon();
        }
    }, [cards, onGameWon]);

    return { cards, moves, startGame, handleCardClick };
};