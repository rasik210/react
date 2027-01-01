import { FaStar } from "react-icons/fa";

function Star({id, index, selected = false, onRate}) {
    return (<FaStar color={selected ? "red" : "grey"} onClick={() => onRate(id, index + 1)} />);
}

export default Star;