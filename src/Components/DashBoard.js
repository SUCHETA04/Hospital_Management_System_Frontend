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
      <Navbar bg="light" expand="lg">
        <Container>
          <Navbar.Brand as={Link} to="/dashboard">Hospital Management System</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/dashboard">Home</Nav.Link>

              {/* Direct Table Links */}
              <Nav.Link as={Link} to="/dashboard/DoctorTableTest">Doctor Table</Nav.Link>
              <Nav.Link as={Link} to="/dashboard/PatientTable">Patient Table</Nav.Link>
              <Nav.Link as={Link} to="/dashboard/DiagnosisTable">Diagnosis Table</Nav.Link>
              <Nav.Link as={Link} to="/dashboard/TestLabTable">Test Laboratory Table</Nav.Link>

              {/* Registration Dropdown */}
              <NavDropdown title="Registration" id="reg-dropdown">
                <NavDropdown.Item as={Link} to="/dashboard/DoctorRegistration">
                  Doctor Registration
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/dashboard/PatientRegistration">
                  Patient Registration
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/dashboard/DiagnosisRegistration">
                  Diagnosis Registration
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/dashboard/TestLaboratoriesRegistration">
                  Test Laboratories Registration
                </NavDropdown.Item>
              </NavDropdown>

              {/* Info Table Dropdown */}
              <NavDropdown title="Information Tables" id="table-dropdown">
                <NavDropdown.Item as={Link} to="/dashboard/DoctorTableTest">
                  Doctor Table
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/dashboard/PatientTable">
                  Patient Table
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/dashboard/DiagnosisTable">
                  Diagnosis Table
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/dashboard/TestLabTable">
                  Test Laboratory Table
                </NavDropdown.Item>
              </NavDropdown>

            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ROUTES INSIDE DASHBOARD */}
      <Container className="mt-4">
        <Routes>
          {/* Dashboard Home */}
          <Route path="/" element={<Home />} />

          {/* Registration Routes */}
          <Route path="DoctorRegistration" element={<DoctorRegistration />} />
          <Route path="PatientRegistration" element={<PatientRegistration />} />
          <Route path="DiagnosisRegistration" element={<DiagnosisRegistration />} />
          <Route path="TestLaboratoriesRegistration" element={<TestLaboratoriesRegistration />} />

          {/* Table Routes */}
          <Route path="DoctorTableTest" element={<DoctorTable />} />
          <Route path="PatientTable" element={<PatientTable />} />
          <Route path="DiagnosisTable" element={<DiagnosisTable />} />
          <Route path="TestLabTable" element={<TestLabTable />} />
        </Routes>
      </Container>
    </div>
  );
}

export default DashBoard;