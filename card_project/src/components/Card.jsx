import React from "react";
import { Bookmark } from "lucide-react";

const Card = (props) => {
  return (
    //1: top div - we are making a card in which there i small image logo img in top left and save button on right for tht we have this top div.
    //2: center div - center div is for the center parts of card
    //3: bottom div - bottom div is for bottom part of card
      <div className="card">
        <div>
          <div className="top">
            <img
                src={props.logo}
                alt=""
            />
            <button>
              Save <Bookmark size={12} />
            </button>
          </div>
          <div className="center">
            <h3>
              {props.company} <span>{props.date}</span>
            </h3>
            <h2>{props.posts}</h2>
            <div className="tag">
              <h4>{props.t1}</h4>
              <h4>{props.t2}</h4>
            </div>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>{props.payment}</h3>
            <p>{props.loc}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
  );
};

export default Card;
