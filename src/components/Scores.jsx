import redRing from '../assets/rings/red-ring.svg';

export default function Scores({ scoreNumber, bestScore }) {
    return (
        <div className="scores">
            <div className="current">
                <span className="scores-number">{scoreNumber}</span>
                <img src={redRing} alt="red ring" />
            </div>
            <div className="best">
                <span className="scores-number">{bestScore}</span>
                <img src={redRing} alt="red ring" />
            </div>
        </div>
    );
}
