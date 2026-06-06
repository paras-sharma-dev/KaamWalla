import React, { useState } from "react";
import { Container, Form, Button, Card, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./LoginPage.css";

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      setFormData({
        ...formData,
        phone: value.replace(/\D/g, "").slice(0, 10),
      });
      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.phone.length !== 10) {
      toast.error("Phone number must be 10 digits.");
      return;
    }

    if (!formData.password) {
      toast.error("Please enter your password.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const matchedUser = users.find(
      (user) =>
        user.phone === formData.phone &&
        user.password === formData.password
    );

    if (!matchedUser) {
      toast.error("Invalid phone number or password.");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(matchedUser));
    localStorage.setItem("isUserLoggedIn", "true");

    toast.success(`Welcome back, ${matchedUser.name}!`);

    setFormData({
      phone: "",
      password: "",
    });

    setTimeout(() => {
      navigate("/user-dashboard");
    }, 1200);
  };

  return (
    <div className="login-page">
      <Container fluid className="login-wrapper">
        <Row className="align-items-center min-vh-100">
          <Col lg={6} className="d-none d-lg-flex">
            <div className="login-left-content">
              <span className="login-badge">Trusted Home Services</span>

              <h1>
                Book trusted help
                <br />
                for your home tasks
              </h1>

              <p>
                From cleaning and plumbing to repairs and beauty services,
                KaamWalla connects you with reliable professionals at your
                doorstep.
              </p>

              <div className="login-feature-box">
                <div className="feature-item">
                  <span>✔</span>
                  <p>Verified taskers</p>
                </div>

                <div className="feature-item">
                  <span>✔</span>
                  <p>Affordable pricing</p>
                </div>

                <div className="feature-item">
                  <span>✔</span>
                  <p>Quick booking experience</p>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={6} md={12}>
            <Card className="login-card shadow-lg border-0">
              <Card.Body className="p-4 p-md-5">
                <div className="text-center mb-4">
                  <h2 className="login-title">Welcome Back</h2>
                  <p className="login-subtitle">
                    Log in to continue with KaamWalla
                  </p>
                </div>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="login-label">
                      Phone Number
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="phone"
                      placeholder="Enter your 10-digit phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={10}
                      className="login-input"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="login-label">Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      className="login-input"
                      required
                    />
                  </Form.Group>

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <Form.Check
                      type="checkbox"
                      label="Remember me"
                      className="remember-text"
                    />

                    <span
                      className="forgot-link"
                      onClick={() =>
                        toast.info("Forgot password will be added later.")
                      }
                      style={{ cursor: "pointer" }}
                    >
                      Forgot Password?
                    </span>
                  </div>

                  <Button type="submit" className="login-btn w-100">
                    Log In
                  </Button>
                </Form>

                <div className="text-center my-4 divider-text">
                  <span>OR</span>
                </div>

                <Button
                  variant="light"
                  className="social-btn w-100 mb-3"
                  onClick={() =>
                    toast.info("Google login will be added later.")
                  }
                >
                  Continue with Google
                </Button>

                <p className="text-center mt-4 mb-0 signup-text">
                  Don’t have an account?{" "}
                  <Link to="/signup" className="signup-link">
                    Sign Up
                  </Link>
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default LoginPage;