import "./App.css";
import Header from "./components/navigation/Header";
import Footer from "./components/navigation/Footer";
import HeroSection from "./components/layout/HeroSection/HeroSection";
import Heading from "./components/common/Heading";
import { destinations, tours, features } from "./constants/data";
import DestinationCard from "./components/layout/cards/DestinationCard";
import TourCard from "./components/layout/cards/TourCard";

function App() {
  return (
    <>
      <Header />

      <HeroSection />
      
      <section className="features section-spacing ">
        <div className="container">
          <div className="row">
            {features.map((val, index) => {
              return (
                <div className="col-lg-3 col-md-6 mb-4" key={index}>
                  <div className="feature-card d-flex align-items-start">
                    <div className="feature-icon me-3">
                      <i className={val.icon + " fs-1 primary-clr"}></i>
                    </div>
                    <div className="feature-info">
                      <h5 className="fw-bold ">{val.title}</h5>
                      <small className="mb-0">{val.desc}</small>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="trading-tours section-spacing  light-bg">
        <div className="container">
          <Heading title="Trending Destinations" />
          <div className="row">
            {destinations.map((val, index) => {
              return (
                <div className="col-lg-2 col-md-4 col-6   mb-4" key={index}>
                  <DestinationCard val={val} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-us section-spacing ">
        <div className="container">
          <Heading title="Find Popular Tours" />
          <div className="row">
            {tours.map((val, index) => {
              return (
                <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={index}>
                  <TourCard val={val} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default App;
