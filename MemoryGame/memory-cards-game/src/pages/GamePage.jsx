import React, { useEffect, useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import Board from '../components/Board/Board';
import Modal from '../components/UI/Modal/Modal';
import { useMemoryGame } from '../hooks/useMemoryGame';
import styles from './GamePage.module.css'; // 1. Імпортуємо стилі

const GamePage = () => {
    // 2. Отримуємо дані та навігацію з хуків
    const { settings } = useOutletContext();
    const navigate = useNavigate();

    const [isModalOpen, setIsModalOpen] = useState(false);

    // Передаємо setIsModalOpen як колбек для перемоги
    const { cards, moves, startGame, handleCardClick } = useMemoryGame(
        settings.pairsCount,
        () => setIsModalOpen(true)
    );

    useEffect(() => {
        // Перевірка, чи є налаштування. Якщо ні (зайшли за прямим посиланням), повертаємо на головну
        if (!settings || !settings.pairsCount) {
            navigate('/');
            return;
        }
        startGame();
    }, [settings, startGame, navigate]);

    const handleRestart = () => {
        setIsModalOpen(false);
        startGame();
    };

    return (
        <div>
            <h2>Знайдіть пари!</h2>
            {/* 3. Застосовуємо стилі */}
            <p className={styles.movesCounter}>Ходів зроблено: {moves}</p>
            <Board cards={cards} onCardClick={handleCardClick} />

            <Modal isOpen={isModalOpen}>
                <h2>Перемога!</h2>
                <p>Ви знайшли всі пари за {moves} ходів.</p>
                {/* 4. Використовуємо navigate для переходу на сторінку результатів */}
                <button onClick={() => navigate('/results')}>Таблиця результатів</button>
                <button onClick={handleRestart}>Зіграти цей рівень знову</button>
            </Modal>
        </div>
    );
};

export default GamePage;