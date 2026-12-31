import colorData from "./color-data.json";
import ColorList from "./colorList.jsx";

export default function App() {
    const [colors] = useState(colorData);
    return <ColorList colors={colors} />;
}