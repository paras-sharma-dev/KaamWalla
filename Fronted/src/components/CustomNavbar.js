import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "../assets/kaamwalla-logo.png";

function CustomNavbar() {
  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <Navbar bg="white" expand="lg" className="py-3 shadow-sm sticky-top">
      <Container>

        {/* 🔥 LOGO + BRAND */}
        <Navbar.Brand
          as={Link}
          to="/"
          className="d-flex align-items-center gap-2"
        >
          <img
            src={logo}
            alt="KaamWalla"
            style={{
              height: "50px",
              width: "auto",
              objectFit: "contain",
            }}
          />

          {/* Optional text (keep or remove) */}
          <span
            style={{
              fontWeight: "800",
              fontSize: "22px",
              color: "#198754",
            }}
          >
            KaamWalla
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className="align-items-center gap-4">

            {/* SERVICES */}
            <Nav.Link
              as={Link}
              to="/services"
              style={{ fontWeight: "600", color: "#000" }}
            >
              Services
            </Nav.Link>

            {/* USER SECTION */}
            {user ? (
              <>
                <Nav.Link
                  style={{
                    fontWeight: "600",
                    color: "#000",
                    background: "#f1f5f9",
                    padding: "8px 16px",
                    borderRadius: "20px",
                  }}
                >
                  Hi, {user} 👋
                </Nav.Link>

                <Button
                  variant="outline-danger"
                  size="sm"
                  className="px-3 py-2 rounded-pill fw-semibold"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link
                  as={Link}
                  to="/login"
                  style={{ fontWeight: "600", color: "#000" }}
                >
                  Log in
                </Nav.Link>

                <Nav.Link
                  as={Link}
                  to="/signup"
                  style={{ fontWeight: "600", color: "#000" }}
                >
                  Sign up
                </Nav.Link>
              </>
            )}

            {/* CTA BUTTON */}
            <Button
              as={Link}
              to="/register-tasker"
              variant="success"
              className="px-4 py-2 rounded-pill fw-semibold"
            >
              Become a Tasker
            </Button>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;