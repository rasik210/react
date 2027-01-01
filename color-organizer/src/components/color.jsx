import StarRating from "./star-rating.jsx";
import { FaTrash } from "react-icons/fa";

export default function Color({ id, title, color, rating, onRemove }) {
    return (
        <section>
            <h1>{title}</h1>
            <button onClick={() => onRemove(id)}>
                <FaTrash />
            </button>
            <div style={{ height: 50, backgroundColor: color }} />
            <StarRating maxRating={5} selectedRating={rating} />
        </section>
    );
}