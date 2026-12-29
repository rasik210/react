import Star from "./star.jsx";
import { useState } from "react";

function StarRating({totalStars = 5}) {
    const [selectedStars] = useState(3);
    const createArray = length => [...Array(length)];
    return (
        <>  
            {createArray(totalStars).map((n, i) => (<Star key={i} selected={selectedStars > i} />))}   
            <p>
                {selectedStars} of {totalStars} stars
            </p>
        </>
    );
}

export default StarRating;