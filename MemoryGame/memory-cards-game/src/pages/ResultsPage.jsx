import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ResultsPage.module.css'; // 1. Імпортуємо стилі

const ResultsPage = () => {
    // 2. Отримуємо функцію навігації
    const navigate = useNavigate();

    return (
        // 3. Застосовуємо стилі
        <div className={styles.resultsContainer}>
            <h1 className={styles.title}>Гра завершена!</h1>
            <p className={styles.message}>Вітаємо з перемогою!</p>
            {/* 4. Використовуємо navigate для повернення на головну */}
            <button onClick={() => navigate('/')}>Грати знову</button>
        </div>
    );
};

export default ResultsPage;