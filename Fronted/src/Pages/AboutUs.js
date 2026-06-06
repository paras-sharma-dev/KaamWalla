import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./AboutUs.css";

function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="about-page">
      <Container>
        <section className="about-hero">
          <span className="about-badge">About KaamWalla</span>
          <h1>Trusted help, right near your doorstep</h1>
          <p>
            KaamWalla connects users with skilled local taskers for home,
            beauty, repair, moving, and vehicle services.
          </p>

          <Button
            variant="success"
            className="about-cta"
            onClick={() => navigate("/services")}
          >
            Explore Services
          </Button>
        </section>

        <Row className="align-items-center about-section">
          <Col lg={6}>
            <h2>Who We Are</h2>
            <p>
              KaamWalla is a local service marketplace where users can find
              reliable professionals based on their area, city, and pincode.
              Taskers can register, show their skills, set their price, and
              receive user feedback.
            </p>
          </Col>

          <Col lg={6}>
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80"
              alt="Home service professional"
              className="about-img"
            />
          </Col>
        </Row>

        <Row className="align-items-center about-section flex-lg-row flex-column-reverse">
          <Col lg={6}>
            <img
              src="https://images.unsplash.com/photo-1600880292089-90e6f3b0b6f4?auto=format&fit=crop&w=900&q=80"
              alt="Team work"
              className="about-img"
            />
          </Col>

          <Col lg={6}>
            <h2>Our Mission</h2>
            <p>
              Our mission is to make service booking simple for users and help
              independent workers grow through ratings, feedback, and local
              visibility.
            </p>
          </Col>
        </Row>

        <Row className="g-4 about-cards">
          <Col md={4}>
            <Card className="about-card">
              <h4>Verified Profiles</h4>
              <p>Users can view tasker details, area, service price, and rating.</p>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="about-card">
              <h4>Location Based</h4>
              <p>Taskers appear according to user city, area, and pincode.</p>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="about-card">
              <h4>User Feedback</h4>
              <p>Ratings help promote better taskers and improve trust.</p>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default AboutUs;