import { FaStar } from "react-icons/fa";

function Star({ index, selected = false, callback }){
    return (<FaStar color={selected ? "red" : "grey"} onClick={() => callback(index + 1)} />);
}

export default Star;