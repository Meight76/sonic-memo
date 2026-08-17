import ring from '../assets/rings/ring.svg';

export default function Health({ healthNumber }) {
    return (
        <div className="health-div">
            <span className="health-number">{healthNumber}</span>
            <img src={ring} alt="Ring svg" />
        </div>
    );
}
