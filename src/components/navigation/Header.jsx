import React from "react";
import Button from "react-bootstrap/Button";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";
import "./navigation.css";

const Header = () => {
  return (
    <>
      <header>
        <div className="container">
          <Navbar expand="lg" className="">
            <Navbar.Brand>Webcrafters</Navbar.Brand>
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-lg`}
              aria-labelledby={`offcanvasNavbarLabel-expand-lg`}
              placement="end"
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-lg`}>
                  Webcrafters
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-center flex-grow-1 pe-3">
                  <Nav.Link href="#action1">Home</Nav.Link>
                  <Nav.Link href="#action2">Tour </Nav.Link>
                  <Nav.Link href="#action2">Destination </Nav.Link>
                  <Nav.Link href="#action2">Activities </Nav.Link>
                  <Nav.Link href="#action2">Contact us </Nav.Link>
                </Nav>
              </Offcanvas.Body>
            </Navbar.Offcanvas>
            <div className="header-action text-end">
              <button className="primary-btn me-2">Log in </button>
              <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-lg`} />
            </div>
          </Navbar>
        </div>
      </header>
    </>
  );
};

export default Header;
