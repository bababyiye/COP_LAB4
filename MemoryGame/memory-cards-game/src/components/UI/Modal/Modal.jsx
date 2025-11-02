import React from 'react';
import ReactDOM from 'react-dom';
import styles from './Modal.module.css';

const Modal = ({ isOpen, children }) => {
    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <>
            <div className={styles.overlay} />
            <div className={styles.modal}>
                {children}
            </div>
        </>,
        document.getElementById('modal-root')
    );
};

export default Modal;