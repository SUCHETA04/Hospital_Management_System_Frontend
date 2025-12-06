import { useState } from 'react';
import { Col, Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import { Prev } from 'react-bootstrap/esm/PageItem';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import axios from 'axios';

function PatientRegistration() {
    const [formData, setFormData] = useState({
        patient_name: '',
        patient_admissionDate: '',
        patient_admissionWard: '',
        patient_undertakenDoctor: '',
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
            const response = await axios.post('http://localhost:8084/api/v1/patient/save', formData, {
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
                <h1>Patient Registration Form</h1>
            </div>
            <div className='d-flex justify-content-center align-items-center'>
                <Container className='mt-4'>
                    <Form className='border p-4 rounded' style={{ width: '100%', maxWidth: '1200px' }} onSubmit={handleSubmit}>
                        <Form.Group as={Row} className='mb-3' controlId="formPatientName">
                            <Form.Label column sm={2}>Patient Name</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='patient_name' value={formData.patient_name} onChange={handleChange} placeholder="Enter Patient Name" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formPatientAdmissionDate">
                            <Form.Label column sm={2}>Patient Admission Date</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='patient_admissionDate' value={formData.patient_admissionDate} onChange={handleChange} placeholder="Enter Patient Admission Date" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formPatientAdmissionWard">
                            <Form.Label column sm={2}>Patient Admission Ward</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='patient_admissionWard' value={formData.patient_admissionWard} onChange={handleChange} placeholder="Enter Patient Admission Ward" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formPatientUndertakenDoctor">
                            <Form.Label column sm={2}>Patient Undertaken Doctor</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='patient_undertakenDoctor' value={formData.patient_undertakenDoctor} onChange={handleChange} placeholder="Enter Patient Undertaken Doctor" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formPatientMobileNo">
                            <Form.Label column sm={2}>Patient Mobile No</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='mobile_no' value={formData.mobile_no} onChange={handleChange} placeholder="Enter Patient Mobile No" /></Col>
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

export default PatientRegistration;