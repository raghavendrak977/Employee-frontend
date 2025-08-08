import { Button, Form } from "react-bootstrap";
import "./PostUser.css";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const PostUser = () => {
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
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(formData);

    try {
      const response = await fetch("http://localhost:8080/api/employee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      console.log("employee created: ", data);
      // setFormData(" ");
      alert("Employee created: " + JSON.stringify(data));

      navigate("/");
    } catch (error) {
      console.log("ERROR IN CREATING EMPLOYEE: ", error.message);
    }
  };

  return (
    <div className="center-form">
      <h1>Post new employee</h1>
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
          Post Employee
        </Button>
      </Form>
    </div>
  );
};

export default PostUser;
