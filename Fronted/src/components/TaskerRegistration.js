import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTasker } from "../services/taskerApi";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { toast } from "react-toastify";
import "./TaskerRegistration.css";

function TaskerRegistration() {
  const [rating, setRating] = useState(0);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    aadhaarNumber: "",
    category: "",
    city: "",
    area: "",
    pincode: "",
    price: "",
    description: "",
    selfRating: 0,
  });

  const categories = [
    "Cleaning",
    "Plumbing",
    "Electrical",
    "Carpentry",
    "Painting",
    "Appliance Repair",
    "Moving Help",
    "Beauty Services",
    "Car Washing",
    "Vehicle Repair",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const onlyDigits = value.replace(/\D/g, "").slice(0, 10);
      setFormData({
        ...formData,
        [name]: onlyDigits,
      });
      return;
    }

    if (name === "aadhaarNumber") {
      const onlyDigits = value.replace(/\D/g, "").slice(0, 12);
      setFormData({
        ...formData,
        [name]: onlyDigits,
      });
      return;
    }

    if (name === "pincode") {
      const onlyDigits = value.replace(/\D/g, "").slice(0, 6);
      setFormData({
        ...formData,
        [name]: onlyDigits,
      });
      return;
    }

    if (name === "price") {
      if (value === "") {
        setFormData({
          ...formData,
          [name]: "",
        });
        return;
      }

      const numericValue = Number(value);

      setFormData({
        ...formData,
        [name]: numericValue < 1 ? 1 : numericValue,
      });
      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleRating = (star) => {
    setRating(star);
    setFormData({
      ...formData,
      selfRating: star,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.phone.length !== 10) {
      toast.error("Phone number must be 10 digits.");
      return;
    }

    if (formData.aadhaarNumber.length !== 12) {
      toast.error("Aadhaar number must be 12 digits.");
      return;
    }

    if (formData.pincode.length !== 6) {
      toast.error("Pincode must be 6 digits.");
      return;
    }

    if (rating === 0) {
      toast.error("Please select your trust score.");
      return;
    }

    if (!formData.price || Number(formData.price) < 1) {
      toast.error("Service price must be greater than 0.");
      return;
    }

    try {
      await createTasker({
        ...formData,
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        city: formData.city.trim(),
        area: formData.area.trim(),
        pincode: formData.pincode.trim(),
        price: parseFloat(formData.price),
        selfRating: rating,
      });

      toast.success("Tasker registered successfully! ");

      setFormData({
        fullName: "",
        phone: "",
        aadhaarNumber: "",
        category: "",
        city: "",
        area: "",
        pincode: "",
        price: "",
        description: "",
        selfRating: 0,
      });

      setRating(0);

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (error) {
      console.error(error);
      toast.error("Error submitting form");
    }
  };

  return (
    <div className="tasker-page">
      <Container fluid className="tasker-wrapper">
        <Row className="align-items-center min-vh-100">
          <Col lg={6} className="d-none d-lg-flex">
            <div className="tasker-left-content">
              <span className="tasker-badge">Join as a Professional</span>
              <h1>
                Start earning
                <br />
                with KaamWalla
              </h1>
              <p>
                Register as a trusted tasker and get discovered by nearby
                customers looking for home, beauty, and vehicle services.
              </p>

              <div className="tasker-feature-box">
                <div className="tasker-feature-item">
                  <span>✔</span>
                  <p>Build trust with your profile</p>
                </div>
                <div className="tasker-feature-item">
                  <span>✔</span>
                  <p>Set your own service price</p>
                </div>
                <div className="tasker-feature-item">
                  <span>✔</span>
                  <p>Get more bookings nearby</p>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={6} md={12}>
            <Card className="tasker-card border-0">
              <Card.Body className="p-4 p-md-5">
                <div className="text-center mb-4">
                  <h2 className="tasker-title">Become a Tasker</h2>
                  <p className="tasker-subtitle">
                    Fill in your details so customers can view your category,
                    location, pricing, and trust score.
                  </p>
                </div>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="tasker-label">Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="tasker-input"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="tasker-label">
                      Phone Number
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter 10-digit phone number"
                      maxLength={10}
                      className="tasker-input"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="tasker-label">
                      Aadhaar Number
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="aadhaarNumber"
                      value={formData.aadhaarNumber}
                      onChange={handleChange}
                      placeholder="Enter 12-digit Aadhaar number"
                      maxLength={12}
                      className="tasker-input"
                      required
                    />
                    <small className="tasker-note">
                      This should be stored securely in the backend and never
                      shown publicly in full.
                    </small>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="tasker-label">
                      Select Category
                    </Form.Label>
                    <Form.Select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="tasker-input"
                      required
                    >
                      <option value="">Choose category</option>
                      {categories.map((category, index) => (
                        <option key={index} value={category}>
                          {category}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="tasker-label">City</Form.Label>
                        <Form.Control
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Enter your city"
                          className="tasker-input"
                          required
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="tasker-label">
                          Pincode
                        </Form.Label>
                        <Form.Control
                          type="text"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleChange}
                          placeholder="Enter pincode"
                          maxLength={6}
                          className="tasker-input"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label className="tasker-label">
                      Area / Locality
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      placeholder="Enter your area or locality"
                      className="tasker-input"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="tasker-label">
                      Service Price
                    </Form.Label>
                    <Form.Control
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="Enter your service price"
                      className="tasker-input"
                      min="1"
                      step="1"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label className="tasker-label">
                      Skills / Description
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Write about your work experience, skills, and the kind of service you provide"
                      className="tasker-textarea"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="tasker-label">
                      Give Yourself a Trust Score
                    </Form.Label>

                    <div className="rating-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          onClick={() => handleRating(star)}
                          className={star <= rating ? "star active" : "star"}
                        >
                          ★
                        </span>
                      ))}
                    </div>

                    <div className="rating-text">
                      Selected Rating: {rating}{" "}
                      {rating === 1 ? "Star" : "Stars"}
                    </div>
                  </Form.Group>

                  <Button type="submit" className="tasker-btn w-100">
                    Submit Registration
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default TaskerRegistration;