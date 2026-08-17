import { useState } from 'react';
import sonicCards from './cardObj.jsx';

export default function useGame() {
    const [health, setHealth] = useState(100);
    const [score, setScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);
    const [touchedIds, setTouchedIds] = useState([]);
    const [cards, setCards] = useState(sonicCards);
    const [isGameOver, setIsGameOver] = useState(false);
    const [isWon, setIsWon] = useState(false);

    return {
        health,
        setHealth,
        score,
        setScore,
        bestScore,
        setBestScore,
        touchedIds,
        setTouchedIds,
        cards,
        setCards,
        isGameOver,
        setIsGameOver,
        isWon,
        setIsWon
    }
}
