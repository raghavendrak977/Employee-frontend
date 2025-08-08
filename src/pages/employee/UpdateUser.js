import React, { useEffect, useState } from "react";
import "./UpdateUser.css";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
function UpdateUser() {
  const navigate = useNavigate();
  const { id } = useParams();
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
  });
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/api/employee/${id}`
        );
        const data = await response.json();
        setFormData(data);
      } catch (error) {
        console.error("error fetching employee.", error.message);
      }
    };
    fetchEmployee();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:8080/api/employee/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      console.log("updated user", data);
      navigate("/");
    } catch (error) {
      console.error("error fetching employee.", error.message);
    }
  };
  return (
    <div className="center-form">
      <h1>Edit employee</h1>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="formBasicName">
          <Form.Control
            placeholder="enter name"
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
          ></Form.Control>
        </Form.Group>

        <Form.Group controlId="formBasicName">
          <Form.Control
            required
            placeholder="enter email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
          ></Form.Control>
        </Form.Group>

        <Form.Group controlId="formBasicName">
          <Form.Control
            required
            placeholder="enter phone"
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
          ></Form.Control>
        </Form.Group>

        <Form.Group controlId="formBasicName">
          <Form.Control
            required
            placeholder="enter department"
            type="text"
            name="department"
            value={formData.department}
            onChange={handleInputChange}
          ></Form.Control>
        </Form.Group>
        <Button variant="primary" type="submit " className="w-100">
          Edit Employee
        </Button>
      </Form>
    </div>
  );
}

export default UpdateUser;
