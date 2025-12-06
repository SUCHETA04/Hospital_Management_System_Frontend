import React, { Component } from "react";
import axios from "axios";
import "./DiagnosisTable.css";
import dcImage from "../BG/Patient_background.jpg";

class DiagnosisTable extends Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      editingId: null,
      currentPage:1,
      itemsPerPage:5,
      editForm: { diagnosis_id: 0, patient_id: "", doctor_id: "", diagnosis_date: "", diagnosis_description: "", suggested_medicines: "", suggested_tests: "", next_appointmentDate: "" },
    };
  }

  componentDidMount() {
    this.fetchUsers();
  }

  fetchUsers = () => {  
    axios
      .get("http://localhost:8084/api/v1/diagnosis/getAlldiagnosesDetails")
      .then((res) => this.setState({ users: res.data }))
      .catch((err) => console.error("Error fetching users:", err));
  };

  handleDelete = (id) => {
    axios
      .delete(`http://localhost:8084/api/v1/diagnosis/delete/${id}`)
      .then(() => {
        this.setState((prevState) => ({
          users: prevState.users.filter((u) => u.diagnosis_id !== id),
        }));
        
        this.fetchUsers();
      })
      .catch((err) => console.error("Delete failed:", err));
  };

  // Start editing
  handleEdit = (user) => {
    this.setState({
      editingId: user.diagnosis_id,
      editForm: {
        diagnosis_id: user.diagnosis_id,
        patient_id: user.patient_id,
        doctor_id: user.doctor_id,
        diagnosis_date: user.diagnosis_date,
        diagnosis_description: user.diagnosis_description,
        suggested_medicines: user.suggested_medicines,
        suggested_tests: user.suggested_tests,
        next_appointmentDate: user.next_appointmentDate
      },
    });
  };

  // Handle input changes
  handleChange = (e) => {
    this.setState({
      editForm: { ...this.state.editForm, [e.target.name]: e.target.value },
    });
  };

  // Save updates
  handleSave = (id) => {
    axios
      .put("http://localhost:8084/api/v1/diagnosis/update", this.state.editForm)
      .then(() => {
        this.fetchUsers(); // refresh updated list
        this.setState({
          editingId: null,
          editForm: { diagnosis_id: 0, patient_id: "", doctor_id: "", diagnosis_date: "", diagnosis_description: "", suggested_medicines: "", suggested_tests: "", next_appointmentDate: "" },
        });
      })
      .catch((err) => console.error("Update failed:", err));
  };

  handleCancel = () => {
    this.setState({
      editingId: null,
      editForm: { diagnosis_id: 0, patient_id: "", doctor_id: "", diagnosis_date: "", diagnosis_description: "", suggested_medicines: "", suggested_tests: "", next_appointmentDate: "" },
    });
  };

  // Pagination handlers
  goToPage = (page) => {
    this.setState({ currentPage: page });
  };
  render() {
    const { users, editingId, editForm, currentPage, itemsPerPage } = this.state;

    // Pagination logic
    const indexOfLast = currentPage * itemsPerPage;
    const indexOfFirst = indexOfLast - itemsPerPage;
    const currentUsers = users.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(users.length / itemsPerPage);

    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }
    const pagestyle = {
  backgroundImage: `url(${dcImage})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  minHeight: '100vh',   // <-- use minHeight instead of fixed height
  width: '100%',
  color: 'white',
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  flexDirection: 'column',
  paddingTop: '40px',
};

const tableStyle = {
  width: '80%',
  borderCollapse: 'collapse',
  backgroundColor: 'rgba(0, 0, 0, 0.6)',  // darker overlay for readability
  color: 'white',
  borderRadius: '12px',
  boxShadow: '0px 0px 20px rgba(0,0,0,0.7)', // adds depth
  backdropFilter: 'blur(6px)',  // glass blur effect
};


    return (
      <div style={pagestyle}>
        <h2 style={{ color: 'Violet' }}><b>Diagnosis Table</b></h2>
        <table border="1" cellPadding="10" style={tableStyle}>
          <thead>
            <tr>
              <th>Diagnosis ID</th>
              <th>Patient ID</th>
              <th>Doctor ID</th>
              <th>Diagnosis Date</th>
              <th>Diagnosis Description</th>
              <th>Suggested Medicines</th>
              <th>Suggested Tests</th>
              <th>Next Appointment Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((user) => (
              <tr key={user.diagnosis_id}>
                <td style={{color:'White'}}><b>{user.diagnosis_id}</b></td>
                <td>
                  {editingId === user.diagnosis_id ? (
                    <input
                      type="text"
                      name="patient_id"
                      value={editForm.patient_id}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.patient_id
                  )}
                </td>
                <td>
                  {editingId === user.diagnosis_id ? (
                    <input
                      type="text"
                      name="doctor_id"
                      value={editForm.doctor_id}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.doctor_id
                  )}
                </td>
                <td>
                  {editingId === user.diagnosis_id ? (
                    <input
                      type="text"
                      name="diagnosis_date"
                      value={editForm.diagnosis_date}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.diagnosis_date
                  )}
                </td>
                <td>
                  {editingId === user.diagnosis_id ? (
                    <input
                      type="text"
                      name="diagnosis_description"
                      value={editForm.diagnosis_description}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.diagnosis_description
                  )}
                </td>
                <td>
                  {editingId === user.diagnosis_id ? (
                    <input
                      type="text"
                      name="suggested_medicines"
                      value={editForm.suggested_medicines}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.suggested_medicines
                  )}
                </td>
                <td>
                  {editingId === user.diagnosis_id ? (
                    <input
                      type="text"
                      name="suggested_tests"
                      value={editForm.suggested_tests}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.suggested_tests
                  )}
                </td>
                <td>
                  {editingId === user.diagnosis_id ? (
                    <input
                      type="text"
                      name="next_appointmentDate"
                      value={editForm.next_appointmentDate}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.next_appointmentDate
                  )}
                </td>
                <td>
                  {editingId === user.diagnosis_id ? (
                    <>
                      <button onClick={() => this.handleSave(user.diagnosis_id)}>
                        Save
                      </button>
                      <button onClick={this.handleCancel}>Cancel</button>
                    </>
                  ) : (
                  
                      <td>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <button onClick={() => this.handleEdit(user)}>Edit</button>
                            <button onClick={() => this.handleDelete(user.diagnosis_id)}>Delete</button>
                          </div>
                      </td>
                  
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* Pagination */}
        <div style={{ marginTop: "15px" }}>
          <button disabled={currentPage === 1} onClick={() => this.goToPage(currentPage - 1)}>Previous</button>

          {pageNumbers.map((num) => (
            <button
              key={num}
              style={{
                margin: "3px",
                fontWeight: currentPage === num ? "bold" : "normal",
              }}
              onClick={() => this.goToPage(num)}
            >
              {num}
            </button>
          ))}

          <button disabled={currentPage === totalPages} onClick={() => this.goToPage(currentPage + 1)}>Next</button>
      </div>
      </div>
    );
  }
}

export default DiagnosisTable;