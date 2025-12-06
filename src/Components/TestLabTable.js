import React, { Component } from "react";
import axios from "axios";
import "./TestLabTable.css";
import dcImage from "../BG/TestLab_BG.jpg";

class TestLabTable extends Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      editingId: null,
      currentPage:1,
      itemsPerPage:5,
      editForm: { laboratoryTest_id: 0, patient_id: "", doctor_id: "", test_name: "", test_date: "", reportDelivery_date: "", report_description: "", report_riskStatus: "" },
    };
  }

  componentDidMount() {
    this.fetchUsers();
  }

  fetchUsers = () => {  
    axios
      .get("http://localhost:8084/api/v1/testLaboratories/getAllTestLaboratoriesDetails")
      .then((res) => this.setState({ users: res.data }))
      .catch((err) => console.error("Error fetching users:", err));
  };

  handleDelete = (id) => {
    axios
      .delete(`http://localhost:8084/api/v1/testLaboratories/delete/${id}`)
      .then(() => {
        this.setState((prevState) => ({
          users: prevState.users.filter((u) => u.laboratoryTest_id !== id),
        }));
        
        this.fetchUsers();
      })
      .catch((err) => console.error("Delete failed:", err));
  };

  // Start editing
  handleEdit = (user) => {
    this.setState({
      editingId: user.laboratoryTest_id,
      editForm: {
        laboratoryTest_id: user.laboratoryTest_id,
        patient_id: user.patient_id,
        doctor_id: user.doctor_id,
        test_name: user.test_name,
        test_date: user.test_date,
        reportDelivery_date: user.reportDelivery_date,
        report_description: user.report_description,
        report_riskStatus: user.report_riskStatus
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
      .put("http://localhost:8084/api/v1/testLaboratories/update", this.state.editForm)
      .then(() => {
        this.fetchUsers(); // refresh updated list
        this.setState({
          editingId: null,
          editForm: { laboratoryTest_id: 0, patient_id: "", doctor_id: "", test_name: "", test_date: "", reportDelivery_date: "", report_description: "", report_riskStatus: "" },
        });
      })
      .catch((err) => console.error("Update failed:", err));
  };

  handleCancel = () => {
    this.setState({
      editingId: null,
      editForm: { laboratoryTest_id: 0, patient_id: "", doctor_id: "", test_name: "", test_date: "", reportDelivery_date: "", report_description: "", report_riskStatus: "" },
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
        <h2 style={{ color: 'Purple' }}><b>Test Laboratory Table</b></h2>
        <table border="1" cellPadding="10" style={tableStyle}>
          <thead>
            <tr>
              <th>Laboratory Test ID</th>
              <th>Patient ID</th>
              <th>Doctor ID</th>
              <th>Test Name</th>
              <th>Test Date</th>
              <th>Report Delivery Date</th>
              <th>Report Description"</th>
              <th>Report Risk Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((user) => (
              <tr key={user.laboratoryTest_id}>
                <td style={{color:'White'}}><b>{user.laboratoryTest_id}</b></td>
                <td>
                  {editingId === user.laboratoryTest_id ? (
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
                  {editingId === user.laboratoryTest_id ? (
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
                  {editingId === user.laboratoryTest_id ? (
                    <input
                      type="text"
                      name="test_name"
                      value={editForm.test_name}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.test_name
                  )}
                </td>
                <td>
                  {editingId === user.laboratoryTest_id ? (
                    <input
                      type="text"
                      name="test_date"
                      value={editForm.test_date}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.test_date
                  )}
                </td>
                <td>
                  {editingId === user.laboratoryTest_id ? (
                    <input
                      type="text"
                      name="reportDelivery_date"
                      value={editForm.reportDelivery_date}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.reportDelivery_date
                  )}
                </td>
                <td>
                  {editingId === user.laboratoryTest_id ? (
                    <input
                      type="text"
                      name="report_description"
                      value={editForm.report_description}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.report_description
                  )}
                </td>
                <td>
                  {editingId === user.laboratoryTest_id ? (
                    <input
                      type="text"
                      name="report_riskStatus"
                      value={editForm.report_riskStatus}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.report_riskStatus
                  )}
                </td>
                <td>
                  {editingId === user.laboratoryTest_id ? (
                    <>
                      <button onClick={() => this.handleSave(user.laboratoryTest_id)}>
                        Save
                      </button>
                      <button onClick={this.handleCancel}>Cancel</button>
                    </>
                  ) : (
                  
                      <td>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <button onClick={() => this.handleEdit(user)}>Edit</button>
                            <button onClick={() => this.handleDelete(user.laboratoryTest_id)}>Delete</button>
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

export default TestLabTable;