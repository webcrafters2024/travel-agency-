import React from "react";
import "./card.css"

const DestinationCard = ({val}) => {
  return (
    <>
      <div className="destination-card  ">
        <div className="overflow-hidden rounded-4">
            <img src={val.image} alt={val.title} className="img-fluid  " />
        </div>
        <div className="destination-info pt-3">
          <h5 className="fw-bold">{val.title}</h5>
          <p className="mb-0">{val.tours}</p>
        </div>
      </div>
    </>
  );
};

export default DestinationCard;
