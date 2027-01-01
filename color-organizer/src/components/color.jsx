import StarRating from "./star-rating.jsx";
import { FaTrash } from "react-icons/fa";

export default function Color({ id, title, color, rating, onRemove, onRate }) {
    return (
        <section>
            <h1>{title}</h1>
            <button onClick={() => onRemove(id)}>
                <FaTrash />
            </button>
            <div style={{ height: 50, backgroundColor: color }} />
            <StarRating id={id} maxRating={5} selectedRating={rating} onRate={onRate} />
        </section>
    );
}