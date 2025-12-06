import { useState } from 'react';
import { Col, Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import { Prev } from 'react-bootstrap/esm/PageItem';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import axios from 'axios';

function DoctorRegistration() {
    const [formData, setFormData] = useState({
        doctor_name: '',
        dept: '',
        mobile_no: ''
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log(formData);
            const response = await axios.post('http://localhost:8084/api/v1/doctor/save', formData, {
                headers: {
                    'Content-Type': 'application/json'
                },
            });
            alert('success' + JSON.stringify(response.data));
        } catch (error) {
            console.error('error while submitting' + error);
            alert('failed to submit');
        }
    };
    return (
        <div>
            <div>
                <h1>Doctor Registration Form</h1>
            </div>
            <div className='d-flex justify-content-center align-items-center'>
                <Container className='mt-4'>
                    <Form className='border p-4 rounded' style={{ width: '100%', maxWidth: '1200px' }} onSubmit={handleSubmit}>
                        <Form.Group as={Row} className='mb-3' controlId="formDoctorName">
                            <Form.Label column sm={2}>Doctor Name</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='doctor_name' value={formData.doctor_name} onChange={handleChange} placeholder="Enter Doctor Name" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formDoctorDepartment">
                            <Form.Label column sm={2}>Doctor Department</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='dept' value={formData.dept} onChange={handleChange} placeholder="Enter Doctor Department" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formDoctorMobileNo">
                            <Form.Label column sm={2}>Doctor Mobile No</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='mobile_no' value={formData.mobile_no} onChange={handleChange} placeholder="Enter Doctor Mobile No" /></Col>
                        </Form.Group>

                        <Form.Group className='mt-4'>
                            <Button variant="primary" type="submit">
                                Submit
                            </Button>
                        </Form.Group>
                    </Form>
                </Container>
            </div>
        </div>
    );
}

export default DoctorRegistration;