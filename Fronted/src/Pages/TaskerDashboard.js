import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function TaskerDashboard() {
  const navigate = useNavigate();

  const [tasker, setTasker] = useState(null);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const currentTasker = JSON.parse(localStorage.getItem("currentTasker"));
    const taskers = JSON.parse(localStorage.getItem("taskers")) || [];
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    let activeTasker = currentTasker;

    if (!activeTasker && taskers.length > 0) {
      activeTasker = taskers[taskers.length - 1];
      localStorage.setItem("currentTasker", JSON.stringify(activeTasker));
    }

    if (!activeTasker) {
      navigate("/register-tasker");
      return;
    }

    setTasker(activeTasker);

    const taskerRequests = bookings.filter(
      (booking) => booking.taskerId === activeTasker.id
    );

    setRequests(taskerRequests);
  }, [navigate]);

  const updateBookingStatus = (bookingId, status) => {
    const allBookings = JSON.parse(localStorage.getItem("bookings")) || [];

    const updatedBookings = allBookings.map((booking) =>
      booking.id === bookingId ? { ...booking, status } : booking
    );

    localStorage.setItem("bookings", JSON.stringify(updatedBookings));

    setRequests((prev) =>
      prev.map((booking) =>
        booking.id === bookingId ? { ...booking, status } : booking
      )
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("currentTasker");
    navigate("/register-tasker");
  };

  const getStatusBadge = (status) => {
    if (status === "Accepted") return "success";
    if (status === "Rejected") return "danger";
    if (status === "Completed") return "primary";
    return "warning";
  };

  return (
    <div style={styles.page}>
      <Container fluid>
        <div style={styles.header}>
          <div>
            <h2 style={styles.heading}>Tasker Dashboard</h2>
            <p style={styles.subText}>
              Manage your booking requests from nearby customers.
            </p>
          </div>

          <Button variant="dark" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        {tasker && (
          <Row className="g-4 mt-3">
            <Col md={4}>
              <Card style={styles.card}>
                <Card.Body>
                  <h5>Professional Profile</h5>
                  <p>
                    <b>Name:</b> {tasker.fullName}
                  </p>
                  <p>
                    <b>Phone:</b> {tasker.phone}
                  </p>
                  <p>
                    <b>Service:</b> {tasker.category}
                  </p>
                  <p>
                    <b>Location:</b> {tasker.area}, {tasker.city}
                  </p>
                  <p>
                    <b>Pincode:</b> {tasker.pincode}
                  </p>
                  <p>
                    <b>Price:</b> ₹{tasker.price}
                  </p>
                  <p>
                    <b>Trust Score:</b> ⭐ {tasker.selfRating}
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card style={styles.card}>
                <Card.Body>
                  <h5>Total Requests</h5>
                  <h2>{requests.length}</h2>
                  <p style={styles.smallText}>Bookings received</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card style={styles.card}>
                <Card.Body>
                  <h5>Accepted Requests</h5>
                  <h2>
                    {
                      requests.filter(
                        (request) => request.status === "Accepted"
                      ).length
                    }
                  </h2>
                  <p style={styles.smallText}>Confirmed bookings</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}

        <Row className="g-4 mt-3">
          <Col md={12}>
            <Card style={styles.card}>
              <Card.Body>
                <h5>Booking Requests</h5>

                {requests.length === 0 ? (
                  <p style={styles.smallText}>
                    No booking requests yet. When a user books you, it will show
                    here.
                  </p>
                ) : (
                  requests.map((request) => (
                    <div key={request.id} style={styles.requestItem}>
                      <div>
                        <h6 style={{ margin: 0 }}>{request.service}</h6>

                        <small>
                          <b>User:</b> {request.userName}
                        </small>
                        <br />

                        <small>
                          <b>Phone:</b> {request.userPhone}
                        </small>
                        <br />

                        <small>
                          <b>Location:</b> {request.location}
                        </small>
                        <br />

                        <small>
                          <b>Price:</b> ₹{request.price} | <b>Date:</b>{" "}
                          {request.date}
                        </small>
                      </div>

                      <div style={styles.actions}>
                        <Badge bg={getStatusBadge(request.status)}>
                          {request.status}
                        </Badge>

                        <div style={{ marginTop: "12px" }}>
                          <Button
                            size="sm"
                            variant="success"
                            disabled={request.status === "Accepted"}
                            onClick={() =>
                              updateBookingStatus(request.id, "Accepted")
                            }
                          >
                            Accept
                          </Button>{" "}

                          <Button
                            size="sm"
                            variant="danger"
                            disabled={request.status === "Rejected"}
                            onClick={() =>
                              updateBookingStatus(request.id, "Rejected")
                            }
                          >
                            Reject
                          </Button>{" "}

                          <Button
                            size="sm"
                            variant="primary"
                            disabled={request.status === "Completed"}
                            onClick={() =>
                              updateBookingStatus(request.id, "Completed")
                            }
                          >
                            Complete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f7fb",
    padding: "35px",
  },

  header: {
    background: "linear-gradient(135deg, #198754, #20c997)",
    color: "white",
    padding: "30px",
    borderRadius: "22px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 10px 25px rgba(25,135,84,0.25)",
  },

  heading: {
    fontWeight: "800",
    marginBottom: "5px",
  },

  subText: {
    color: "rgba(255,255,255,0.85)",
    margin: 0,
  },

  smallText: {
    color: "#6c757d",
    margin: 0,
  },

  card: {
    border: "none",
    borderRadius: "20px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.07)",
  },

  requestItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px",
    borderRadius: "16px",
    background: "#f8f9fa",
    marginTop: "15px",
  },

  actions: {
    textAlign: "right",
  },
};

export default TaskerDashboard;