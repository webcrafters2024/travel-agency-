import React from "react";

const Heading = ({ title }) => {
  return (
    <>
      <div className="row justify-content-between align-items-center mb-md-4 mb-2">
        <div className="col-auto">
          <h2 className="fw-bold fs-3 mb-0">{title }</h2>
        </div>
        <div className="col-auto">
          <span>See all</span>
          <i className="bi bi-arrow-up-right ms-2"></i>
        </div>
      </div>
    </>
  );
};

export default Heading;
