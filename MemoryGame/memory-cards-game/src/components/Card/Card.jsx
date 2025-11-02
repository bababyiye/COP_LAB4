import React from 'react';
// 1. Import styles as an object
import styles from './Card.module.css';

const Card = ({ face, isFlipped, onClick }) => {
    // 2. Build the className string using the styles object
    const cardClasses = `${styles.card} ${isFlipped ? styles.flipped : ''}`;

    return (
        <div className={styles['card-container']} onClick={onClick}>
            <div className={cardClasses}>
                <div className={`${styles['card-face']} ${styles['card-front']}`}>
                    {face}
                </div>
                <div className={`${styles['card-face']} ${styles['card-back']}`}>
                    ?
                </div>
            </div>
        </div>
    );
};

export default Card;