import React from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import servicesData from "../data/servicesData";
import "./CategoryPage.css";

function CategoryPage() {
  const { categorySlug } = useParams();

  const selectedCategory = servicesData.find(
    (item) => item.slug === categorySlug
  );

  if (!selectedCategory) {
    return (
      <div className="category-page">
        <Container className="py-5 text-center">
          <div className="category-not-found">
            <h2>Category not found</h2>
            <p>Please check the URL or return to the services page.</p>
            <Button as={Link} to="/services" className="category-back-btn">
              Back to Services
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="category-page">
      <Container>
        <div className="category-header text-center">
          <Badge bg="success" className="category-badge">
            Trusted Doorstep Services
          </Badge>

          <h1>{selectedCategory.category}</h1>

          <p>
            {selectedCategory.description}
          </p>
        </div>

        <Row className="g-4">
          {selectedCategory.subServices.map((subService, index) => (
            <Col md={6} lg={4} key={index}>
              <Card className="subcategory-card border-0 h-100">
                <Card.Body className="d-flex flex-column">
                  <div>
                    <h5 className="subcategory-title">{subService}</h5>
                    <p className="subcategory-text">
                      Book trusted professionals for{" "}
                      {subService.toLowerCase()} at your doorstep with
                      KaamWalla.
                    </p>
                  </div>

                  <div className="mt-auto">
                    <Button variant="success" className="subcategory-btn w-100">
                      Book Now
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-5">
          <Button as={Link} to="/services" variant="outline-success" className="rounded-pill px-4 py-2 fw-semibold">
            Back to All Services
          </Button>
        </div>
      </Container>
    </div>
  );
}

export default CategoryPage;