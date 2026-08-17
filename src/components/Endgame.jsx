import winImg from '../assets/modal-imgs/win-img.png';
import loseImg from '../assets/modal-imgs/lose-img.png';

export default function EndGame({ isWin, isVisible, score }) {
    if (!isVisible) return;
    return (
        <dialog className="endgame-modal" closeby="any">
            <div className="decorative-div" aria-hidden="true"></div>
            <img src={isWin ? winImg : loseImg} alt={isWin ? 'a trophy' : 'fail'} />
            <h3
                className={[isWin ? 'winner-header' : 'loser-header', 'endgame-modal-header'].join(
                    ' '
                )}
            >
                {isWin ? 'You win!' : 'You failed!'}
            </h3>
            <span className="score">{score}</span>
            <div className="decorative-div" aria-hidden="true"></div>
        </dialog>
    );
}
