import { useState } from 'react';
import { Col, Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import { Prev } from 'react-bootstrap/esm/PageItem';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import axios from 'axios';

function DiagnosisRegistration() {
    const [formData, setFormData] = useState({
        patient_id: '',
        doctor_id: '',
        diagnosis_date: '',
        diagnosis_description: '',
        suggested_medicines: '',
        suggested_tests: '',
        next_appointmentDate: '',
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log(formData);
            const response = await axios.post('http://localhost:8084/api/v1/diagnosis/save', formData, {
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
                <h1>Diagnosis Registration Form</h1>
            </div>
            <div className='d-flex justify-content-center align-items-center'>
                <Container className='mt-4'>
                    <Form className='border p-4 rounded' style={{ width: '100%', maxWidth: '1200px' }} onSubmit={handleSubmit}>
                        <Form.Group as={Row} className='mb-3' controlId="formPatientID">
                            <Form.Label column sm={2}>Patient ID</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='patient_id' value={formData.patient_id} onChange={handleChange} placeholder="Enter Patient ID" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formDoctorID">
                            <Form.Label column sm={2}>Doctor ID</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='doctor_id' value={formData.doctor_id} onChange={handleChange} placeholder="Enter Doctor ID" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formDiagnosisDate">
                            <Form.Label column sm={2}>Diagnosis Date</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='diagnosis_date' value={formData.diagnosis_date} onChange={handleChange} placeholder="Enter Diagnosis Date" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formDiagnosisDescription">
                            <Form.Label column sm={2}>Diagnosis Description</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='diagnosis_description' value={formData.diagnosis_description} onChange={handleChange} placeholder="Enter Diagnosis Description" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formSuggestedMedicines">
                            <Form.Label column sm={2}>Suggested Medicines</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='suggested_medicines' value={formData.suggested_medicines} onChange={handleChange} placeholder="Enter Suggested Medicines" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formSuggestedTests">
                            <Form.Label column sm={2}>SuggestedTests</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='suggested_tests' value={formData.suggested_tests} onChange={handleChange} placeholder="Enter Suggested Tests" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formNextAppointmentDate">
                            <Form.Label column sm={2}>Next Appointment Date</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='next_appointmentDate' value={formData.next_appointmentDate} onChange={handleChange} placeholder="Enter Next Appointment Date" /></Col>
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

export default DiagnosisRegistration;