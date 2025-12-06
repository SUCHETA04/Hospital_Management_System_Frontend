import React, { Component } from "react";
import { Carousel, Container, Row, Col, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

class Home extends Component {
  render() {
    return (
      <div>
        {/* 🔹 Carousel Section */}
        <Carousel fade interval={3000}>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://img.freepik.com/free-photo/modern-hospital-building_1127-3387.jpg"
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
              Our Hospital Management System ensures seamless patient registration, appointment booking, and doctor management.
              We aim to bring efficiency, transparency, and care into every medical process.
            </p>
          </Row>

          {/* 🔹 Cards Section */}
          <Row>
            <Col md={4}>
              <Card className="shadow-sm mb-4">
                <Card.Img
                  variant="top"
                  src="https://img.freepik.com/free-photo/doctor-talking-with-patient-hospital_23-2148827730.jpg"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>Patient Management</Card.Title>
                  <Card.Text>
                    Manage patient records, appointments, and treatments efficiently through our secure portal.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow-sm mb-4">
                <Card.Img
                  variant="top"
                  src="https://img.freepik.com/free-photo/team-doctors-discussing-results_23-2149150583.jpg"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>Doctor Directory</Card.Title>
                  <Card.Text>
                    Access information about doctors, departments, and specializations quickly and easily.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="shadow-sm mb-4">
                <Card.Img
                  variant="top"
                  src="https://img.freepik.com/free-photo/nurse-writing-patient-notes_23-2148839047.jpg"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>Digital Records</Card.Title>
                  <Card.Text>
                    Store and retrieve patient histories and reports digitally to improve hospital workflow.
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
}

export default Home;