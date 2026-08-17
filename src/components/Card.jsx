export default function Card({ img, title, altText }) {
    return (
        <article className="card" key={title}>
            <img src={img} alt={altText} />
            <h3>{title}</h3>
        </article>
    );
}
