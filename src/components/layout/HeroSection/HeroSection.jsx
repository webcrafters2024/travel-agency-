import React from "react";
import heroImage from "../../../assets/images/hero/1.png";
import heroshape from "../../../assets/images/hero/shape.svg";
import SearchBar from "../SearchBar/SearchBar";
import "./heroSection.css";

const HeroSection = () => {
  return (
    <>
      <div className="hero-section text-center position-relative ">
      <div className="hero__bg"> 
        <img
          src={heroImage}
          alt="Hero"
          className="hero-image m-auto rounded-5"
        />
        <img src={heroshape} alt="image"  />
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10 col-md-11">
              <div className="hero-content pb-3 ">
                <h1 className="fw-bold text-white">
                  Explore The World 
                </h1>
                <p className="text-white pb-4">
                  Discover breathtaking destinations, unique experiences, and
                  unforgettable adventures
                </p>

                <SearchBar />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
