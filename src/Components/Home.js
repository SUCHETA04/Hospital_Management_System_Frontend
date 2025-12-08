import React from "react";
import { Carousel, Container, Row, Col, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Home() {
  const navigate = useNavigate();

  const goTo = (path) => {
    navigate(path);
  };

  return (
    <div>
      {/* 🔹 Carousel Section */}
      <Carousel fade interval={3000}>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://images.unsplash.com/photo-1725870953863-4ad4db0acfc2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Hospital Building"
            style={{ height: "450px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>Welcome to Our Hospital</h3>
            <p>Providing world-class healthcare with compassion and care.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://img.freepik.com/free-photo/doctor-with-stethoscope-hospital-background_1423-151.jpg"
            alt="Doctors"
            style={{ height: "450px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>Expert Doctors</h3>
            <p>Our qualified team ensures the best treatment for every patient.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://img.freepik.com/free-photo/nurse-taking-care-elderly-patient_23-2149308085.jpg"
            alt="Patient Care"
            style={{ height: "450px", objectFit: "cover" }}
          />
          <Carousel.Caption>
            <h3>24/7 Patient Care</h3>
            <p>Your health is our priority — day and night.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      {/* 🔹 Info Section */}
      <Container className="my-5">
        <Row className="text-center mb-4">
          <h2>About Our Hospital</h2>
          <p className="text-muted">
            Our Hospital Management System ensures seamless patient registration,
            doctor management, diagnosis tracking, and test laboratory records.
            Bringing efficiency and digital healthcare together.
          </p>
        </Row>

        {/* 🔹 Cards Section */}
        <Row>
          {/* Patient Management */}
          <Col md={3}>
            <Card
              className="shadow-sm mb-4"
              onClick={() => goTo("/dashboard/PatientTable")}
              style={{ cursor: "pointer" }}
            >
              <Card.Img
                variant="top"
                src="https://plus.unsplash.com/premium_photo-1658506915122-d37e0d173c06?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>Patient Management</Card.Title>
                <Card.Text>
                  Manage patient records, appointments, and treatments efficiently.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          {/* Doctor Directory */}
          <Col md={3}>
            <Card
              className="shadow-sm mb-4"
              onClick={() => goTo("/dashboard/DoctorTableTest")}
              style={{ cursor: "pointer" }}
            >
              <Card.Img
                variant="top"
                src="https://img.freepik.com/free-photo/team-doctors-discussing-results_23-2149150583.jpg"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>Doctor Directory</Card.Title>
                <Card.Text>
                  Access doctor information, departments & specializations.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          {/* Digital Diagnosis Records */}
          <Col md={3}>
            <Card
              className="shadow-sm mb-4"
              onClick={() => goTo("/dashboard/DiagnosisTable")}
              style={{ cursor: "pointer" }}
            >
              <Card.Img
                variant="top"
                src="https://img.freepik.com/free-photo/nurse-writing-patient-notes_23-2148839047.jpg"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>Digital Diagnosis Records</Card.Title>
                <Card.Text>
                  Manage diagnoses & digital patient history easily.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          {/* Test Laboratory (NEW CARD) */}
          <Col md={3}>
            <Card
              className="shadow-sm mb-4"
              onClick={() => goTo("/dashboard/TestLabTable")}
              style={{ cursor: "pointer" }}
            >
              <Card.Img
                variant="top"
                src="https://img.freepik.com/free-photo/scientist-working-lab_23-2148883020.jpg"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>Test Laboratory</Card.Title>
                <Card.Text>
                  View lab test records, reports, and diagnostic units.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* 🔹 Footer */}
      <footer className="bg-dark text-light text-center py-3">
        <p className="mb-0">
          © {new Date().getFullYear()} Hospital Management System | All Rights Reserved
        </p>
      </footer>
    </div>
  );
}

export default Home;