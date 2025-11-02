import React, { useEffect } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom'; // Нові імпорти
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { settingsSchema } from '../utils/validationSchemas';
import styles from './StartPage.module.css';

const StartPage = () => {
    // Отримуємо дані з контексту App.jsx, а не з пропсів
    const { settings, setSettings } = useOutletContext();
    const navigate = useNavigate(); // Хук для навігації

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: yupResolver(settingsSchema),
        defaultValues: settings,
    });

    useEffect(() => {
        if(settings) reset(settings);
    }, [settings, reset]);

    const onSubmit = (data) => {
        setSettings({ ...data, pairsCount: parseInt(data.pairsCount, 10) });
        navigate('/game'); // Переходимо на сторінку гри
    };
    return (
        <div>
            <h1>Парні Картки</h1>
            <p>Оберіть кількість пар для гри.</p>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                <div className={styles.field}>
                    <label>Кількість пар:</label>
                    <select {...register('pairsCount')}>
                        <option value="6">6 пар (легко)</option>
                        <option value="8">8 пар (середньо)</option>
                        <option value="10">10 пар (складно)</option>
                    </select>
                    {errors.pairsCount && <p className={styles.error}>{errors.pairsCount.message}</p>}
                </div>
                <button type="submit">Почати гру</button>
            </form>
        </div>
    );
};

export default StartPage;