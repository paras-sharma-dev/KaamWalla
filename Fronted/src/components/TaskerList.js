import React, { useEffect, useState } from "react";
import { getTaskers } from "../services/taskerApi";
import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
import "./TaskerList.css";

function TaskerList() {
  const [taskers, setTaskers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTaskers();
  }, []);

  const fetchTaskers = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getTaskers();
      setTaskers(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Unable to load taskers right now.");
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
    return "★".repeat(safeRating) + "☆".repeat(5 - safeRating);
  };

  const getAvatarUrl = (name) => {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name || "Tasker"
    )}&background=198754&color=ffffff&bold=true&size=128`;
  };

  return (
    <section id="taskers" className="taskers-section">
      <Container>
        <div className="taskers-header">
          <span className="taskers-badge">Available Taskers</span>
          <h2 className="taskers-title">Choose a trusted professional</h2>
          <p className="taskers-subtitle">
            Compare categories, pricing, ratings, and descriptions before
            booking the right tasker for your service.
          </p>
        </div>

        {loading && (
          <div className="taskers-state">
            <Spinner animation="border" variant="success" />
            <p className="taskers-message">Loading taskers...</p>
          </div>
        )}

        {!loading && error && (
          <div className="taskers-state">
            <p className="taskers-error">{error}</p>
            <Button variant="success" onClick={fetchTaskers}>
              Try Again
            </Button>
          </div>
        )}

        {!loading && !error && taskers.length === 0 && (
          <div className="taskers-state">
            <h5 className="taskers-empty-title">No taskers available yet</h5>
            <p className="taskers-message">
              Once taskers register, they will appear here.
            </p>
          </div>
        )}

        {!loading && !error && taskers.length > 0 && (
          <Row className="g-4">
            {taskers.map((tasker) => (
              <Col lg={4} md={6} key={tasker.id}>
                <Card className="tasker-card border-0 rounded-4 h-100 p-3">
                  <div className="tasker-top">
                    <img
                      src={getAvatarUrl(tasker.fullName)}
                      alt={tasker.fullName}
                      className="tasker-avatar"
                    />

                    <div className="tasker-info">
                      <div className="tasker-name-row">
                        <h5 className="tasker-name">{tasker.fullName}</h5>
                        <span className="tasker-verified">✔ Verified</span>
                      </div>

                      <span className="tasker-category">{tasker.category}</span>
                    </div>
                  </div>

                  <div className="tasker-meta">
                    <span className="tasker-price">₹{tasker.price}</span>
                    <span className="tasker-rating">
                      {renderStars(tasker.selfRating)}
                    </span>
                  </div>

                  <p className="tasker-description">
                    {tasker.description || "No description provided."}
                  </p>

                  <Button className="tasker-hire-btn">Hire Now</Button>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
}

export default TaskerList;