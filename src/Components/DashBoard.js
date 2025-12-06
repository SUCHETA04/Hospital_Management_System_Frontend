import { Routes, Route, Link } from 'react-router-dom';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import Home from './Home';
import DoctorRegistration from './DoctorRegistration';
import PatientRegistration from './PatientRegistration';
import DiagnosisRegistration from './DiagnosisRegistration';
import TestLaboratoriesRegistration from './TestLaboratoriesRegistration';
import DoctorTable from './DoctorTableTest';
import PatientTable from './PatientTable';
import DiagnosisTable from './DiagnosisTable';
import TestLabTable from './TestLabTable';

function DashBoard() {
  return (
    <div>
      <div>
        
          <Navbar bg="light" expand="lg">
            <Container>
              <Navbar.Brand as={Link} to="/">Hospital Management System</Navbar.Brand>
              <Navbar.Toggle />
              <Navbar.Collapse>
                <Nav className="me-auto">
                  <Nav.Link as={Link} to="/">Home</Nav.Link>
                  <Nav.Link as={Link} to="/DoctorTableTest">Doctor Table</Nav.Link>
                  <Nav.Link as={Link} to="/PatientTable">Patient Table</Nav.Link>
                  <Nav.Link as={Link} to="/DiagnosisTable">Diagnosis Table</Nav.Link>
                  <Nav.Link as={Link} to="/TestLabTable">Test Laboratory Table</Nav.Link> 

                  <NavDropdown title="Registration" id="basic-nav-dropdown">
                    <NavDropdown.Item href="/DoctorRegistration">Doctor Registration</NavDropdown.Item>
                    <NavDropdown.Item href="/PatientRegistration">Patient Registration</NavDropdown.Item>
                    <NavDropdown.Item href="/DiagnosisRegistration">Diagnosis Registration</NavDropdown.Item>
                    <NavDropdown.Item href="/TestLaboratoriesRegistration">Test Laboratories Registration</NavDropdown.Item>
                  </NavDropdown>

                  <NavDropdown title="Information Tables" id="basic-nav-dropdown">
                    <NavDropdown.Item href="/DoctorTableTest">Doctor Table</NavDropdown.Item>
                    <NavDropdown.Item href="/PatientTable">Patient Table</NavDropdown.Item>
                    <NavDropdown.Item href="/DiagnosisTable">Diagnosis Table</NavDropdown.Item>
                    <NavDropdown.Item href="/TestLabTable">Test Laboratory Table</NavDropdown.Item>
                  </NavDropdown>
                </Nav>
              </Navbar.Collapse>
            </Container>
          </Navbar>

          <Container className="mt-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/DoctorRegistration" element={<DoctorRegistration />} />
              <Route path="/PatientRegistration" element={<PatientRegistration />} />
              <Route path="/DiagnosisRegistration" element={<DiagnosisRegistration />} />
              <Route path="/TestLaboratoriesRegistration" element={<TestLaboratoriesRegistration />} />
              <Route path="/DoctorTableTest" element={<DoctorTable />} />
              <Route path="/PatientTable" element={<PatientTable />} />
              <Route path="/DiagnosisTable" element={<DiagnosisTable />} />
              <Route path="/TestLabTable" element={<TestLabTable />} />
            </Routes>
          </Container>
        
      </div>
    </div>
  );
}

export default DashBoard;