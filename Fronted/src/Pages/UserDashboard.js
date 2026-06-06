import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Spinner,
  Alert,
  Form,
} from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import {
  getAvailableTaskers,
  addTaskerFeedback,
} from "../services/taskerApi";
import { toast } from "react-toastify";

function UserDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedService = new URLSearchParams(location.search).get("service");

  const [user, setUser] = useState(null);
  const [taskers, setTaskers] = useState([]);
  const [bookedTaskers, setBookedTaskers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [feedbackData, setFeedbackData] = useState({});

  useEffect(() => {
    const storedUser =
      JSON.parse(localStorage.getItem("currentUser")) ||
      JSON.parse(sessionStorage.getItem("currentUser"));

    const isLoggedIn =
      localStorage.getItem("isUserLoggedIn") ||
      sessionStorage.getItem("isUserLoggedIn");

    if (!storedUser || !isLoggedIn) {
      navigate("/login");
      return;
    }

    setUser(storedUser);

    const savedBookings =
      JSON.parse(localStorage.getItem("bookedTaskers")) || [];
    setBookedTaskers(savedBookings);

    fetchTaskers(storedUser);
  }, [navigate, selectedService]);

  const fetchTaskers = async (storedUser) => {
    try {
      setLoading(true);
      setError("");

      const response = await getAvailableTaskers({
        city: storedUser.city,
        area: storedUser.area,
        pincode: storedUser.pincode,
        category: selectedService || "",
      });

      setTaskers(response.data);
    } catch (error) {
      console.error("Error fetching taskers:", error);
      setError("Unable to load taskers. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleBookTasker = (tasker) => {
    const alreadyBooked = bookedTaskers.find((item) => item.id === tasker.id);

    if (alreadyBooked) {
      toast.info(`${tasker.fullName} is already booked.`);
      return;
    }

    const newBooking = {
      ...tasker,
      bookingDate: new Date().toLocaleString(),
      status: "Booked",
    };

    const updatedBookings = [...bookedTaskers, newBooking];

    localStorage.setItem("bookedTaskers", JSON.stringify(updatedBookings));
    localStorage.setItem("selectedTasker", JSON.stringify(tasker));

    setBookedTaskers(updatedBookings);

    toast.success(`${tasker.fullName} has been booked successfully!`);
  };

  const handleStarClick = (taskerId, stars) => {
    setFeedbackData((prev) => ({
      ...prev,
      [taskerId]: {
        ...prev[taskerId],
        stars,
      },
    }));
  };

  const handleCommentChange = (taskerId, comment) => {
    setFeedbackData((prev) => ({
      ...prev,
      [taskerId]: {
        ...prev[taskerId],
        comment,
      },
    }));
  };

  const handleSubmitFeedback = async (tasker) => {
    const feedback = feedbackData[tasker.id];

    if (!feedback || !feedback.stars) {
      toast.error("Please select stars before submitting feedback.");
      return;
    }

    try {
      await addTaskerFeedback(tasker.id, {
        userName: user.name,
        userPhone: user.phone,
        stars: feedback.stars,
        comment: feedback.comment || "",
      });

      toast.success("Feedback submitted successfully!");

      setFeedbackData((prev) => ({
        ...prev,
        [tasker.id]: {
          stars: 0,
          comment: "",
        },
      }));

      fetchTaskers(user);
    } catch (error) {
      console.error("Feedback error:", error);
      toast.error("Unable to submit feedback.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("isUserLoggedIn");
    sessionStorage.removeItem("currentUser");
    sessionStorage.removeItem("isUserLoggedIn");
    navigate("/login");
  };

  return (
    <div style={styles.page}>
      <Container>
        <div style={styles.headerCard}>
          <div>
            <Badge bg="success" style={styles.badge}>
              KaamWalla User
            </Badge>

            <h2 style={styles.heading}>User Dashboard</h2>

            {user && (
              <p style={styles.locationText}>
                Showing taskers near{" "}
                <strong>
                  {user.area}, {user.city} - {user.pincode}
                </strong>
              </p>
            )}

            {selectedService && (
              <p style={styles.serviceText}>
                Selected Service: <strong>{selectedService}</strong>
              </p>
            )}
          </div>

          <Button variant="outline-danger" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        {bookedTaskers.length > 0 && (
          <div style={styles.bookedSection}>
            <h4 style={styles.sectionTitle}>My Booked Taskers</h4>

            <Row className="mt-3">
              {bookedTaskers.map((tasker) => (
                <Col md={4} sm={6} xs={12} key={tasker.id} className="mb-3">
                  <Card style={styles.bookedCard}>
                    <Card.Body>
                      <Badge bg="success" className="mb-2">
                        {tasker.status}
                      </Badge>

                      <h5 style={styles.taskerName}>{tasker.fullName}</h5>

                      <p style={{ marginBottom: "6px" }}>
                        <strong>Service:</strong> {tasker.category}
                      </p>

                      <p style={{ marginBottom: "6px" }}>
                        <strong>Area:</strong> {tasker.area}, {tasker.city}
                      </p>

                      <p style={{ marginBottom: "0", color: "#666" }}>
                        <strong>Booked On:</strong> {tasker.bookingDate}
                      </p>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        )}

        <div style={styles.sectionHeader}>
          <h4 style={styles.sectionTitle}>Available Taskers Near You</h4>

          <Button
            variant="outline-success"
            size="sm"
            onClick={() => navigate("/services")}
          >
            Change Service
          </Button>
        </div>

        {loading && (
          <div style={styles.centerBox}>
            <Spinner animation="border" variant="success" />
            <p style={{ marginTop: "12px" }}>Loading nearby taskers...</p>
          </div>
        )}

        {error && !loading && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && taskers.length === 0 && (
          <Card style={styles.emptyCard}>
            <h5>No taskers available in your area right now.</h5>
            <p style={{ color: "#777", marginBottom: "16px" }}>
              Try another service or make sure your city, area, and pincode
              match with registered taskers.
            </p>

            <Button variant="success" onClick={() => navigate("/services")}>
              Explore Services
            </Button>
          </Card>
        )}

        {!loading && !error && taskers.length > 0 && (
          <Row>
            {taskers.map((tasker) => {
              const selectedStars = feedbackData[tasker.id]?.stars || 0;

              return (
                <Col md={4} sm={6} xs={12} key={tasker.id} className="mb-4">
                  <Card style={styles.taskerCard}>
                    <Card.Body>
                      <div style={styles.cardTop}>
                        <Badge bg="success">{tasker.category}</Badge>

                        <span style={styles.rating}>
                          ⭐{" "}
                          {tasker.averageRating && tasker.averageRating > 0
                            ? tasker.averageRating.toFixed(1)
                            : tasker.selfRating || "New"}
                        </span>
                      </div>

                      <h5 style={styles.taskerName}>{tasker.fullName}</h5>

                      <p style={styles.desc}>{tasker.description}</p>

                      <div style={styles.infoBox}>
                        <p>
                          <strong>Area:</strong> {tasker.area}
                        </p>
                        <p>
                          <strong>City:</strong> {tasker.city}
                        </p>
                        <p>
                          <strong>Pincode:</strong> {tasker.pincode}
                        </p>
                        <p>
                          <strong>Price:</strong> ₹{tasker.price}
                        </p>
                        <p>
                          <strong>User Feedback:</strong>{" "}
                          {tasker.feedbackCount || 0} reviews
                        </p>
                      </div>

                      <Button
                        variant="success"
                        className="w-100 mb-3"
                        onClick={() => handleBookTasker(tasker)}
                      >
                        Book Now
                      </Button>

                      <div style={styles.feedbackBox}>
                        <p style={styles.feedbackTitle}>Give Feedback</p>

                        <div style={styles.starBox}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span
                              key={star}
                              onClick={() => handleStarClick(tasker.id, star)}
                              style={{
                                ...styles.star,
                                color:
                                  star <= selectedStars ? "#ffc107" : "#ccc",
                              }}
                            >
                              ★
                            </span>
                          ))}
                        </div>

                        <Form.Control
                          as="textarea"
                          rows={2}
                          placeholder="Write feedback..."
                          value={feedbackData[tasker.id]?.comment || ""}
                          onChange={(e) =>
                            handleCommentChange(tasker.id, e.target.value)
                          }
                          style={styles.commentBox}
                        />

                        <Button
                          variant="outline-success"
                          size="sm"
                          className="w-100 mt-2"
                          onClick={() => handleSubmitFeedback(tasker)}
                        >
                          Submit Feedback
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              );
            })}
          </Row>
        )}
      </Container>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f4f8f6 0%, #eef7f1 100%)",
    padding: "40px 0",
  },
  headerCard: {
    background: "linear-gradient(135deg, #ffffff, #f8fffb)",
    borderRadius: "22px",
    padding: "32px",
    marginBottom: "30px",
    boxShadow: "0 14px 35px rgba(0,0,0,0.09)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    border: "1px solid #e8f4ee",
  },
  badge: {
    marginBottom: "10px",
    padding: "8px 12px",
    borderRadius: "20px",
  },
  heading: {
    fontWeight: "800",
    marginBottom: "8px",
    color: "#1f2937",
  },
  locationText: {
    color: "#666",
    marginBottom: "4px",
  },
  serviceText: {
    color: "#198754",
    marginBottom: "0",
  },
  bookedSection: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "26px",
    marginBottom: "30px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
    border: "1px solid #e7f2ec",
  },
  bookedCard: {
    border: "1px solid #e6f3ec",
    borderRadius: "18px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.06)",
    height: "100%",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  sectionTitle: {
    fontWeight: "800",
    marginBottom: "0",
    color: "#1f2937",
  },
  centerBox: {
    background: "#fff",
    padding: "45px",
    borderRadius: "18px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.07)",
  },
  emptyCard: {
    padding: "38px",
    textAlign: "center",
    border: "none",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.07)",
  },
  taskerCard: {
    border: "none",
    borderRadius: "20px",
    boxShadow: "0 10px 28px rgba(0,0,0,0.09)",
    height: "100%",
    overflow: "hidden",
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "14px",
  },
  rating: {
    fontSize: "14px",
    fontWeight: "700",
    background: "#fff8e1",
    padding: "5px 10px",
    borderRadius: "20px",
  },
  taskerName: {
    fontWeight: "800",
    marginBottom: "10px",
    color: "#1f2937",
  },
  desc: {
    color: "#666",
    minHeight: "50px",
  },
  infoBox: {
    background: "#f6f9f7",
    padding: "15px",
    borderRadius: "14px",
    marginBottom: "16px",
    border: "1px solid #e8f0eb",
  },
  feedbackBox: {
    background: "#fbfdfb",
    borderRadius: "14px",
    padding: "13px",
    border: "1px solid #e5e5e5",
  },
  feedbackTitle: {
    fontWeight: "700",
    marginBottom: "6px",
  },
  starBox: {
    marginBottom: "8px",
  },
  star: {
    fontSize: "24px",
    cursor: "pointer",
    marginRight: "4px",
  },
  commentBox: {
    fontSize: "14px",
    resize: "none",
  },
};

export default UserDashboard;