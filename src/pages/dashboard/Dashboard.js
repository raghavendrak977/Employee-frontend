import React, { useEffect, useState } from "react";
import { Container, Row, Col, Table, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/employees");
        const data = await response.json();
        console.log(data);
        setEmployees(data);
      } catch (error) {
        console.log("ERROR FETCHING EMPLOYEES", error.message);
      }
    };
    fetchEmployees();
  }, []);

  const handleDelete = async (employeeId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/employee/${employeeId}`,
        {
          method: "DELETE",
        }
      );
      if (response.ok) {
        setEmployees((previousEmployees) =>
          previousEmployees.filter((e) => e.id !== employeeId)
        );
      }
      console.log(`employee with ID :${employeeId} deleted successfully`);
    } catch (error) {
      console.error("error deleting employee.", error.message);
    }
  };
  const handleUpdate = (employeeId) => {
    navigate(`/employee/${employeeId}`);
  };
  return (
    <>
      <Container className="mt-5">
        <Row>
          <Col>
            <h1 className="text-center">Employees List</h1>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.length > 0 ? (
                  employees.map((e) => (
                    <tr key={e.id}>
                      <td>{e.name}</td>
                      <td>{e.email}</td>
                      <td>{e.phone}</td>
                      <td>{e.department}</td>
                      <td>
                        <Button
                          onClick={() => handleUpdate(e.id)}
                          variant="outline-secondary"
                        >
                          UPDATE
                        </Button>
                        <Button
                          onClick={() => handleDelete(e.id)}
                          variant="outline-secondary"
                        >
                          DELETE
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center text-muted">
                      No employees found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Dashboard;
