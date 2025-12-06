import { useState } from 'react';
import { Col, Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import { Prev } from 'react-bootstrap/esm/PageItem';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import axios from 'axios';

function TestLaboratoriesRegistration() {
    const [formData, setFormData] = useState({
        patient_id: '',
        doctor_id: '',
        test_name: '',
        test_date: '',
        reportDelivery_date: '',
        report_description: '',
        report_riskStatus: '',
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log(formData);
            const response = await axios.post('http://localhost:8084/api/v1/testLaboratories/save', formData, {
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
                <h1>Test Laboratories Registration Form</h1>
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

                        <Form.Group as={Row} className='mb-3' controlId="formTestName">
                            <Form.Label column sm={2}>Test Name</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='test_name' value={formData.test_name} onChange={handleChange} placeholder="Enter Test Name" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formTestDate">
                            <Form.Label column sm={2}>Test Date</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='test_date' value={formData.test_date} onChange={handleChange} placeholder="Enter Test Date" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formReportDeliveryDate">
                            <Form.Label column sm={2}>Report Delivery Date</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='reportDelivery_date' value={formData.reportDelivery_date} onChange={handleChange} placeholder="Enter Report Delivery Date" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formReportDescription">
                            <Form.Label column sm={2}>Report Description</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='report_description' value={formData.report_description} onChange={handleChange} placeholder="Enter Report Description" /></Col>
                        </Form.Group>

                        <Form.Group as={Row} className='mb-3' controlId="formReportRiskStatus">
                            <Form.Label column sm={2}>Report Risk Status</Form.Label>
                            <Col sm={5}><Form.Control type="text" name='report_riskStatus' value={formData.report_riskStatus} onChange={handleChange} placeholder="Enter Report Risk Status" /></Col>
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

export default TestLaboratoriesRegistration;