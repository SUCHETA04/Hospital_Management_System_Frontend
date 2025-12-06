import React, { Component } from "react";
import axios from "axios";
import "./DoctorTableTest.css";
import dcImage from "../BG/Doctor_BG.jpg";

class DoctorTableTest extends Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      editingId: null,
      currentPage:1,
      itemsPerPage:5,
      editForm: { doctor_id: 0, doctor_name: "", dept: "", mobile_no: "" },
    };
  }

  componentDidMount() {
    this.fetchUsers();
  }

  // GET all doctors
  fetchUsers = () => {  
    axios
      .get("http://localhost:8084/api/v1/doctor/getAllDoctorDetails")
      .then((res) => this.setState({ users: res.data }))
      .catch((err) => console.error("Error fetching users:", err));
  };

  // DELETE doctor
  handleDelete = (id) => {
    axios
      .delete(`http://localhost:8084/api/v1/doctor/delete/${id}`)
      .then(() => {
        // remove deleted doctor locally
        this.setState((prevState) => ({
          users: prevState.users.filter((u) => u.doctor_id !== id),
        }));
        
        this.fetchUsers();
      })
      .catch((err) => console.error("Delete failed:", err));
  };

  // Start editing
  handleEdit = (user) => {
    this.setState({
      editingId: user.doctor_id,
      editForm: {
        doctor_id: user.doctor_id,
        doctor_name: user.doctor_name,
        dept: user.dept,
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
      .put("http://localhost:8084/api/v1/doctor/update", this.state.editForm)
      .then(() => {
        this.fetchUsers(); // refresh updated list
        this.setState({
          editingId: null,
          editForm: { doctor_id: 0, doctor_name: "", dept: "", mobile_no: "" },
        });
      })
      .catch((err) => console.error("Update failed:", err));
  };

  handleCancel = () => {
    this.setState({
      editingId: null,
      editForm: { doctor_id: 0, doctor_name: "", dept: "", mobile_no: "" },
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
        <h2 style={{ color: 'Blue' }}><b>Doctor Table</b></h2>
        <table border="1" cellPadding="10" style={tableStyle}>
          <thead>
            <tr>
              <th>Doctor ID</th>
              <th>Doctor Name</th>
              <th>Department</th>
              <th>Mobile No</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((user) => (
              <tr key={user.doctor_id}>
                <td style={{color:'White'}}><b>{user.doctor_id}</b></td>
                <td>
                  {editingId === user.doctor_id ? (
                    <input
                      type="text"
                      name="doctor_name"
                      value={editForm.doctor_name}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.doctor_name
                  )}
                </td>
                <td>
                  {editingId === user.doctor_id ? (
                    <input
                      type="text"
                      name="dept"
                      value={editForm.dept}
                      onChange={this.handleChange}
                    />
                  ) : (
                    user.dept
                  )}
                </td>
                <td>
                  {editingId === user.doctor_id ? (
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
                  {editingId === user.doctor_id ? (
                    <>
                      <button onClick={() => this.handleSave(user.doctor_id)}>
                        Save
                      </button>
                      <button onClick={this.handleCancel}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => this.handleEdit(user)}>Edit</button>
                      <button onClick={() => this.handleDelete(user.doctor_id)}>
                        Delete
                      </button>
                    </>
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

export default DoctorTableTest;