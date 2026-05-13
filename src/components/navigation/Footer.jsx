import React from "react";
import "./navigation.css";
import footerBg from "../../assets/images/bg/bg.svg";
import { footerInfo } from "../../constants/data";

const Footer = () => {
  return (
    
    <footer className="footer position-relative">
      {/* decorative background */}
      <div className="footer_bg" aria-hidden>
        <img src={footerBg} alt="decorative background" />
      </div>

      <div className="container">
        <div className="row justify-content-between py-4 border-bottom align-items-center">
          <div className="col-12 col-md-auto d-flex align-items-center mb-3 mb-md-0">
            <i className="bi bi-headset h1 me-2" aria-hidden></i>
            <div className="text-20 fw-500 h5 mb-0">
              Speak to our expert at
              <a
                href={`tel:${footerInfo.phone}`}
                className="text-accent-1 ms-1"
              >
                {`+${footerInfo.phone}`}
              </a>
            </div>
          </div>

          <div className="col-12 col-md-auto footerSocials">
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <span className="footerSocials_title me-2">Follow Us</span>
              <i className="bi bi-facebook" aria-hidden></i>
              <i className="bi bi-twitter" aria-hidden></i>
              <i className="bi bi-instagram" aria-hidden></i>
              <i className="bi bi-linkedin" aria-hidden></i>
            </div>
          </div>
        </div>

        <div className="row py-3 py-md-5">
          <div className="col-12 col-md-4 mb-4 mb-md-0">
            <h4 className="fw-bold mb-3">Company</h4>
            <p className="mb-0">{footerInfo.tagline}</p>
          </div>

          <div className="col-6 col-md-2 mb-4 mb-md-0">
            <h4 className="fw-bold mb-3">Quick Links</h4>
            <ul className="list-unstyled mb-0">
              {footerInfo.quickLinks.map((link, idx) => (
                <li key={idx} className="mb-2">
                  {link}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-md-2 mb-4 mb-md-0">
            <h4 className="fw-bold mb-3">Support</h4>
            <ul className="list-unstyled mb-0">
              {footerInfo.supportLinks.map((link, idx) => (
                <li key={idx} className="mb-2">
                  {link}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-12 col-md-4">
            <h4 className="fw-bold mb-3">Contact</h4>
            <p className="mb-2">
               <i className="bi bi-geo-alt-fill me-2"></i>
              {footerInfo.address}
            </p>

            <p className="mb-2">
              <i className="bi bi-envelope-fill me-2"></i>
              {footerInfo.email}
            </p>
            <p className="mb-0">
              <i className="bi bi-telephone-fill me-2"></i>+{footerInfo.phone}
            </p>
          </div>
        </div>

        <div className="row border-top">
          <div className="col-12">
            <p className="pt-4 mb-0 text-center text-md-start">
              {footerInfo.company} — All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
