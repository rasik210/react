import Star from "./star.jsx";
import React from "react";

function StarRating({ id, maxRating = 5, selectedRating = 0, onRate }) {
    // Initialise a dense array of length totalStars and iterate it with map() to render the stars
    const createArray = length => [...Array(length)];
    return (
        <React.Fragment>  
            {createArray(maxRating).map((n, i) => (<Star key={i} index={i} id={id} selected={selectedRating > i} onRate={onRate} />))}   
            <p>
                {selectedRating} of {maxRating} stars
            </p>
        </React.Fragment>
    );
}

export default StarRating;