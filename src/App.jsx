import './App.css';
import CardContainer from './components/Card-container.jsx';
import Health from './components/Health.jsx';
import Scores from './components/Scores.jsx';
import EndGame from './components/Endgame.jsx';
import useGame from './state/useGame.jsx';

function App() {
  const gameStats = useGame();
    return (
        <>
            <header className="logo">Sonic Memo</header>
            <h1 className='hidden'>Memorization game</h1>
            <div className="game-stats">
                <Scores />
                <Health />
            </div>
            <EndGame isWin={gameStats.isWon} />
            <CardContainer cardsObjectsArr={gameStats.cards} />
            <footer className='footer'>Just a fun project, i hope you enjoy it!</footer>
        </>
    );
}

export default App;
