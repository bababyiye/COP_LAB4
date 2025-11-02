import { Outlet } from 'react-router-dom';
import { useGameSettings } from './hooks/useGameSettings';
import './styles/main.css';

function App() {
    // Хук з налаштуваннями залишається тут, щоб бути доступним для всіх дочірніх сторінок
    const [settings, setSettings] = useGameSettings();

    return (
        <div className="app-container">
            {/* Outlet — це "placeholder" від react-router-dom.
        Саме в це місце роутер буде вставляти потрібну сторінку
        (StartPage, GamePage, і т.д.) залежно від URL.
        `context` дозволяє передати дані вниз по ієрархії.
      */}
            <Outlet context={{ settings, setSettings }} />
        </div>
    );
}

export default App;