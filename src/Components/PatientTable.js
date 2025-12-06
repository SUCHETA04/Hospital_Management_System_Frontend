import React, { Component } from "react";
import axios from "axios";
import "./PatientTable.css";
import dcImage from "../BG/Patient_BG.jpg";

class PatientTable extends Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      editingId: null,
      currentPage:1,
      itemsPerPage:5,
      editForm: { patient_id: 0, patient_name: "", patient_admissionDate: "", patient_admissionWard: "", patient_undertakenDoctor: "", mobile_no: "" },
    };
  }

  componentDidMount() {
    this.fetchUsers();
  }

  // GET all Patients
  fetchUsers = () => {  
    axios
      .get("http://localhost:8084/api/v1/patient/getAllPatientDetails")
      .then((res) => this.setState({ users: res.data }))
      .catch((err) => console.error("Error fetching users:", err));
  };

  // DELETE Patient
  handleDelete = (id) => {
    axios
      .delete(`http://localhost:8084/api/v1/patient/delete/${id}`)
      .then(() => {
        // remove deleted patient locally
        this.setState((prevState) => ({
          users: prevState.users.filter((u) => u.patient_id !== id),
        }));
        
        this.fetchUsers();
      })
      .catch((err) => console.error("Delete failed:", err));
  };

  // Start editing
  handleEdit = (user) => {
    this.setState({
      editingId: user.patient_id,
      editForm: {
        patient_id: user.patient_id,
        patient_name: user.patient_name,
        patient_admissionDate: user.patient_admissionDate,
        patient_admissionWard: user.patient_admissionWard,
        patient_undertakenDoctor: user.patient_undertakenDoctor,
        mobile_no: user.mobile_no,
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
      .put("http://localhost:8084/api/v1/patient/update", this.state.editForm)
      .then(() => {
        this.fetchUsers(); // refresh updated list
        this.setState({
          editingId: null,
          editForm: { patient_id: 0, patient_name: "", patient_admissionDate: "", patient_admissionWard: "", patient_undertakenDoctor: "", mobile_no: "" },
        });
      })
      .catch((err) => console.error("Update failed:", err));
  };

  handleCancel = () => {
    this.setState({
      editingId: null,
      editForm: { patient_id: 0, patient_name: "", patient_admissionDate: "", patient_admissionWard: "", patient_undertakenDoctor: "", mobile_no: "" },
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
      height: '100vh',
      width: '100%',
      opacity: 1,
      color: 'white',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'column',
    };
    const tableStyle = {
      width: '60%',
      borderCollapse: 'collapse',
      backgroundColor: 'rgba(0, 0, 0, 0.5)', 
      color: 'White',
      borderRadius: '10px',
    };


    return (
      <div style={pagestyle}>
        <h2 style={{ color: 'Maroon' }}><b>Patient Table</b></h2>
        <table border="1" cellPadding="10" style={tableStyle}>
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Patient Name</th>
              <th>Patient Admission Date</th>
              <th>Patient Admission Ward</th>
              <th>Patient Undertaken Doctor</th>
              <th>Mobile No</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((user) => (
              <tr key={user.patient_id}>
                <td style={{color:'White'}}><b>{user.patient_id}</b></td>
                <td>
                  {editingId === user.patient_id ? (
                    <input
                      type="text"
                      name="patient_name"
                      value={editForm.patient_name}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.patient_name
                  )}
                </td>
                <td>
                  {editingId === user.patient_id ? (
                    <input
                      type="text"
                      name="patient_admissionDate"
                      value={editForm.patient_admissionDate}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.patient_admissionDate
                  )}
                </td>
                <td>
                  {editingId === user.patient_id ? (
                    <input
                      type="text"
                      name="patient_admissionWard"
                      value={editForm.patient_admissionWard}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.patient_admissionWard
                  )}
                </td>
                <td>
                  {editingId === user.patient_id ? (
                    <input
                      type="text"
                      name="patient_undertakenDoctor"
                      value={editForm.patient_undertakenDoctor}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.patient_undertakenDoctor
                  )}
                </td>
                <td>
                  {editingId === user.patient_id ? (
                    <input
                      type="text"
                      name="mobile_no"
                      value={editForm.mobile_no}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.mobile_no
                  )}
                </td>
                <td>
                  {editingId === user.patient_id ? (
                    <>
                      <button onClick={() => this.handleSave(user.patient_id)}>
                        Save
                      </button>
                      <button onClick={this.handleCancel}>Cancel</button>
                    </>
                  ) : (
                    
                      <td>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <button onClick={() => this.handleEdit(user)}>Edit</button>
                            <button onClick={() => this.handleDelete(user.patient_id)}>Delete</button>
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

export default PatientTable;