import StarRating from "./star-rating.jsx";

export default function Color({ title, color, rating }) {
    return (
        <section>
            <h1>{title}</h1>
            <div style={{ height: 50, backgroundColor: color }} />
            <StarRating maxRating={5} selectedRating={rating} />
        </section>
    );
}