import React from "react";
import { Bookmark } from "lucide-react";

const Card = (prop) => {
    return (
        <div id="card">
            <div id="top">
                <img
                    src={prop.logo}
                    alt=""
                />
                <button>
                    Save
                    <Bookmark />
                </button>
            </div>
            <div id="center">
                <h3>
                    {prop.company} <span>{prop.daypost}</span>
                </h3>
                <h2>{prop.post}</h2>
                <div id="info">
                    <p>{prop.tag1}</p>
                    <p>{prop.tag2}</p>
                </div>
            </div>
            <div id="bottom">
                <div id="price">
                    <h3>{prop.pay}</h3>
                    <p>{prop.location}</p>
                </div>
                <button>Apply now</button>
            </div>
        </div>
    );
};

export default Card;
