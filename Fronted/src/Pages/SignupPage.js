import React, { useState } from "react";
import { Container, Form, Button, Card, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import logo from "../assets/kaamwalla-logo.png";
import "./SignupPage.css";

function SignupPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    area: "",
    pincode: "",
    password: "",
    confirmPassword: "",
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

    if (name === "pincode") {
      setFormData({
        ...formData,
        pincode: value.replace(/\D/g, "").slice(0, 6),
      });
      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const normalizeText = (text) => {
    return text.trim().toLowerCase();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.name.trim().length < 3) {
      toast.error("Please enter a valid full name.");
      return;
    }

    if (formData.phone.length !== 10) {
      toast.error("Phone number must be 10 digits.");
      return;
    }

    if (!formData.city.trim()) {
      toast.error("Please enter your city.");
      return;
    }

    if (!formData.area.trim()) {
      toast.error("Please enter your area/locality.");
      return;
    }

    if (formData.pincode.length !== 6) {
      toast.error("Pincode must be 6 digits.");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const phoneAlreadyExists = users.some(
      (user) => user.phone === formData.phone
    );

    if (phoneAlreadyExists) {
      toast.error("Account already exists with this phone number.");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      city: formData.city.trim(),
      area: formData.area.trim(),
      pincode: formData.pincode.trim(),
      cityKey: normalizeText(formData.city),
      areaKey: normalizeText(formData.area),
      pincodeKey: formData.pincode.trim(),
      password: formData.password,
      role: "USER",
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    localStorage.removeItem("currentUser");
    localStorage.removeItem("isUserLoggedIn");
    sessionStorage.removeItem("currentUser");
    sessionStorage.removeItem("isUserLoggedIn");

    sessionStorage.setItem("currentUser", JSON.stringify(newUser));
    sessionStorage.setItem("isUserLoggedIn", "true");

    toast.success("Account created successfully!");

    setFormData({
      name: "",
      phone: "",
      city: "",
      area: "",
      pincode: "",
      password: "",
      confirmPassword: "",
    });

    setTimeout(() => {
      navigate("/user-dashboard");
    }, 1200);
  };

  return (
    <div className="signup-page">
      <Container fluid className="signup-wrapper">
        <Row className="align-items-center min-vh-100">
          <Col lg={6} className="d-none d-lg-flex">
            <div className="signup-left-content">
              <span className="signup-badge">Join KaamWalla Today</span>

              <h1>
                Create your account
                <br />
                and find nearby workers
              </h1>

              <p>
                Sign up to explore trusted services, book skilled taskers near
                your location, and enjoy a smooth experience.
              </p>

              <div className="signup-feature-box">
                <div className="signup-feature-item">
                  <span>✔</span>
                  <p>Trusted professionals</p>
                </div>

                <div className="signup-feature-item">
                  <span>✔</span>
                  <p>Location-based workers</p>
                </div>

                <div className="signup-feature-item">
                  <span>✔</span>
                  <p>Fast and easy booking</p>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={6} md={12}>
            <Card className="signup-card shadow-lg border-0">
              <Card.Body className="p-4 p-md-5">
                <div className="text-center mb-4">
  <img
    src={logo}
    alt="KaamWalla Logo"
    style={{
      width: "75px",       
      height: "75px",
      objectFit: "contain",
      marginBottom: "12px",
    }}
  />

  <h3 className="signup-title">Create Account</h3>
  <p className="signup-subtitle">Sign up to continue</p>
</div>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="signup-label">Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      className="signup-input"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="signup-label">
                      Phone Number
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="phone"
                      placeholder="Enter 10-digit phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={10}
                      className="signup-input"
                      required
                    />
                  </Form.Group>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="signup-label">City</Form.Label>
                        <Form.Control
                          type="text"
                          name="city"
                          placeholder="Enter city"
                          value={formData.city}
                          onChange={handleChange}
                          className="signup-input"
                          required
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="signup-label">
                          Pincode
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="pincode"
                          placeholder="Enter pincode"
                          value={formData.pincode}
                          onChange={handleChange}
                          maxLength={6}
                          className="signup-input"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label className="signup-label">
                      Area / Locality
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="area"
                      placeholder="Enter your area/locality"
                      value={formData.area}
                      onChange={handleChange}
                      className="signup-input"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="signup-label">Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      placeholder="Create password"
                      value={formData.password}
                      onChange={handleChange}
                      className="signup-input"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="signup-label">
                      Confirm Password
                    </Form.Label>
                    <Form.Control
                      type="password"
                      name="confirmPassword"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="signup-input"
                      required
                    />
                  </Form.Group>

                  <Button type="submit" className="signup-btn w-100">
                    Create Account
                  </Button>
                </Form>

                <div className="text-center my-4 signup-divider-text">
                  <span>OR</span>
                </div>

                <Button
                  variant="light"
                  className="signup-social-btn w-100 mb-3"
                  onClick={() =>
                    toast.info("Google login will be added later.")
                  }
                >
                  Continue with Google
                </Button>

                <p className="text-center mt-4 mb-0 signin-text">
                  Already have an account?{" "}
                  <Link to="/login" className="signin-link">
                    Log In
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

export default SignupPage;