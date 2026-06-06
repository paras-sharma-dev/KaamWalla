import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Form, Button, Card } from "react-bootstrap";
import { toast } from "react-toastify";

function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (form.username === "admin" && form.password === "admin123") {
      localStorage.setItem("isAdmin", "true");
      toast.success("Admin login successful");
      navigate("/admin");
    } else {
      toast.error("Wrong username or password");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card className="p-4 shadow" style={{ width: "400px", borderRadius: "18px" }}>
        <h3 className="text-center mb-4">Admin Login</h3>

        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter admin username"
              required
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter admin password"
              required
            />
          </Form.Group>

          <Button type="submit" variant="success" className="w-100 rounded-pill">
            Login
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default AdminLogin;