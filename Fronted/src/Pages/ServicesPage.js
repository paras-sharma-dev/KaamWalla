import React from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import servicesData from "../data/servicesData";
import "./ServicesPage.css";

function ServicesPage() {
  const navigate = useNavigate();

  const handleExploreService = (service) => {
    const isLoggedIn =
      localStorage.getItem("isUserLoggedIn") ||
      sessionStorage.getItem("isUserLoggedIn");

    if (!isLoggedIn) {
      localStorage.setItem("pendingService", service.category);
      toast.info(
        "Please login first to check if this service is available in your area."
      );
      navigate("/login");
      return;
    }

    navigate(`/user-dashboard?service=${encodeURIComponent(service.category)}`);
  };

  return (
    <div className="services-page">
      <Container>
        <div className="services-hero text-center">
          <Badge bg="success" className="services-badge">
            Trusted Services
          </Badge>

          <h1 className="services-heading">Our Services</h1>

          <p className="services-subheading">
            Explore services on KaamWalla. Book trusted professionals for
            everything from cleaning and repairs to car washing and doorstep
            vehicle help.
          </p>
        </div>

        <Row className="g-4">
          {servicesData.map((service, index) => (
            <Col md={6} lg={4} key={index}>
              <Card className="service-card h-100 border-0">
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="service-title">
                    {service.category}
                  </Card.Title>

                  <p className="service-description">
                    {service.description}
                  </p>

                  <ul className="service-list">
                    {service.subServices.slice(0, 5).map((subService, i) => (
                      <li key={i}>{subService}</li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-3">
                    <Button
                      className="service-btn w-100"
                      onClick={() => handleExploreService(service)}
                    >
                      Check Availability
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default ServicesPage;