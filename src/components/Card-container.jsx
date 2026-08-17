import Card from './Card.jsx';

export default function CardContainer({ cardsObjectsArr }) {
    return (
        <section className="card-container">
            {cardsObjectsArr.map((info) => {
                 return (
                     <Card img={info.image} altText={info.altText} title={info.name} />
                );
            })}
        </section>
    );
}
