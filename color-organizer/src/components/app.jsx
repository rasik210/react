import colorData from "./color-data.json";
import ColorList from "./color-list.jsx";
import {useState} from "react";

export default function App() {
    const [colors, setColors] = useState(colorData);

    function removeColor(id) {
        const newColors = colors.filter(color => color.id !== id);
        setColors(newColors);
    }
    
    return <ColorList colors={colors} onRemoveColor={removeColor} />;
}