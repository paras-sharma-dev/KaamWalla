import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedin, FaFacebook } from "react-icons/fa";
import logo from "../assets/kaamwalla-logo.png";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row className="gy-4">

          {/* LEFT SECTION */}
          <Col md={4}>
            <div className="footer-brand">
              <img
                src={logo}
                alt="KaamWalla Logo"
                className="footer-logo-img"
              />
            </div>

            <p>
              Book trusted local professionals for home, beauty, repair,
              moving, and vehicle services.
            </p>
          </Col>

          {/* MIDDLE SECTION */}
          <Col md={4}>
            <h5>Quick Links</h5>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/services">Services</Link>
              <Link to="/about">About Us</Link>
              <Link to="/register-tasker">Become a Tasker</Link>
            </div>
          </Col>

          {/* RIGHT SECTION */}
          <Col md={4}>
            <h5>Contact</h5>
            <p>Email: support@kaamwalla.com</p>
            <p>Phone: +91 98765 43210</p>

            {/* 🔥 SOCIAL ICONS */}
            <div className="footer-socials">
              <a href="#" className="social-icon">
                <FaInstagram />
              </a>

              <a href="#" className="social-icon">
                <FaLinkedin />
              </a>

              <a href="#" className="social-icon">
                <FaFacebook />
              </a>
            </div>
          </Col>
        </Row>

        <div className="footer-bottom">
          © {new Date().getFullYear()} KaamWalla. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;