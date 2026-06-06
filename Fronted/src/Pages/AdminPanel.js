import React, { useEffect, useState } from "react";
import {
  getTaskers,
  deleteTasker,
  getAllFeedbacks,
} from "../services/taskerApi";
import { Container, Row, Col, Button, Form, Badge } from "react-bootstrap";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "./AdminPanel.css";

function AdminPanel() {
  const navigate = useNavigate();

  const [taskers, setTaskers] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");

    if (!isAdmin) {
      navigate("/admin-login");
    } else {
      fetchTaskers();
      fetchFeedbacks();
    }
  }, [navigate]);

  const fetchTaskers = async () => {
    try {
      const res = await getTaskers();
      setTaskers(res.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load taskers");
    }
  };

  const fetchFeedbacks = async () => {
    try {
      const res = await getAllFeedbacks();
      setFeedbacks(res.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load feedbacks");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this tasker?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTasker(id);
      setTaskers((prev) => prev.filter((t) => t.id !== id));
      toast.success("Tasker removed");
    } catch (error) {
      console.error(error);
      toast.error("Delete failed");
    }
  };

  const getTaskerName = (taskerId) => {
    const tasker = taskers.find((t) => t.id === taskerId);
    return tasker ? tasker.fullName : `Tasker ID: ${taskerId}`;
  };

  const filteredTaskers = taskers.filter((t) =>
    t.fullName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="admin-section">
      <Container>
        <div className="admin-header">
          <div>
            <h2>Admin Panel</h2>
            <p>Manage registered taskers and user feedback</p>
          </div>

          <Button
            variant="dark"
            className="admin-logout-btn"
            onClick={() => {
              localStorage.removeItem("isAdmin");
              navigate("/admin-login");
            }}
          >
            Logout
          </Button>
        </div>

        <div className="admin-search">
          <Form.Control
            type="text"
            placeholder="Search tasker by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <h4 className="mb-4">Registered Taskers</h4>

        <Row className="g-4">
          {filteredTaskers.map((tasker) => (
            <Col md={6} lg={4} key={tasker.id}>
              <div className="admin-card">
                <div className="admin-card-top">
                  <img
                    src={
                      tasker.image ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        tasker.fullName
                      )}&background=198754&color=fff`
                    }
                    alt={tasker.fullName}
                  />

                  <div>
                    <h5>{tasker.fullName}</h5>
                    <span className="admin-category">{tasker.category}</span>
                  </div>
                </div>

                <div className="admin-meta">
                  <span>₹{tasker.price}</span>
                  <span>Self ⭐ {tasker.selfRating}</span>
                </div>

                <div className="admin-meta">
                  <span>
                    User ⭐{" "}
                    {tasker.averageRating
                      ? tasker.averageRating.toFixed(1)
                      : "0.0"}
                  </span>
                  <span>{tasker.feedbackCount || 0} reviews</span>
                </div>

                <p className="admin-desc">{tasker.description}</p>

                <Button
                  variant="danger"
                  className="admin-delete-btn"
                  onClick={() => handleDelete(tasker.id)}
                >
                  Remove Tasker
                </Button>
              </div>
            </Col>
          ))}
        </Row>

        {filteredTaskers.length === 0 && (
          <p className="text-center mt-5">No taskers found</p>
        )}

        <div className="mt-5">
          <h4 className="mb-4">User Feedback</h4>

          {feedbacks.length === 0 ? (
            <p>No feedback submitted yet.</p>
          ) : (
            <Row className="g-4">
              {feedbacks.map((fb) => (
                <Col md={6} lg={4} key={fb.id}>
                  <div className="admin-card">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h5 className="mb-0">{getTaskerName(fb.taskerId)}</h5>
                      <Badge bg="warning" text="dark">
                        ⭐ {fb.stars}
                      </Badge>
                    </div>

                    <p className="mb-1">
                      <strong>User:</strong> {fb.userName}
                    </p>

                    <p className="mb-1">
                      <strong>Phone:</strong> {fb.userPhone}
                    </p>

                    <p className="admin-desc">
                      {fb.comment || "No comment provided."}
                    </p>

                    <small style={{ color: "#777" }}>
                      {fb.createdAt
                        ? new Date(fb.createdAt).toLocaleString()
                        : "No date"}
                    </small>
                  </div>
                </Col>
              ))}
            </Row>
          )}
        </div>
      </Container>
    </section>
  );
}

export default AdminPanel;