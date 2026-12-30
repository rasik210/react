import Star from "./star.jsx";
import { useState } from "react";
import React from "react";

function StarRating({totalStars = 5}) {
    const [currentRating, updateRating] = useState(3);
    // Initialise a dense array of length totalStars and iterate it with map() to render the stars
    const createArray = length => [...Array(length)];
    return (
        <React.Fragment>  
            {createArray(totalStars).map((n, i) => (<Star key={i} index={i} selected={currentRating > i} callback={newRating => {updateRating(newRating)}} />))}   
            <p>
                {currentRating} of {totalStars} stars
            </p>
        </React.Fragment>
    );
}

export default StarRating;