import React,{useState,useEffect}from 'react';
import axios from 'axios';
import { Table,Container,Spinner } from 'react-bootstrap';

function DoctorTable() {
    const [data, setData]=useState([]);
    const [loading, setLoading]=useState(true)
    useEffect(()=>{
        axios.get('http://localhost:8084/api/v1/doctor/getAllDoctorDetails')
        .then(response=>{setData(response.data);
            setLoading(false);
        })
        .catch(error=>{console.error('error fetching data', error);
            setLoading(false);
        });
    } ,[]);
    return(
        <Container className='mt-4'>
            <h3 className='mb-4'>Doctor Details</h3>
            {loading?(
                <div className='text-center'>
                    <Spinner animation='border'></Spinner>
                </div>
            ):(
                <Table striped bordered hover responsive>
                    <thread>
                        <tr className="text-center">
                            <th className="text-center">doctor_id</th>
                            <th className="text-center">doctor_name</th>
                            <th className="text-center">dept</th>
                            <th className="text-center">mobile_no</th>
                        </tr>
                    </thread>
                    <tbody>
                        {data.map(doctor=>(
                            <tr key={doctor.doctor_id}>
                                <td>{doctor.doctor_id}</td>
                                <td>{doctor.doctor_name}</td>
                                <td>{doctor.dept}</td>
                                <td>{doctor.mobile_no}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </Container>
    );
}
    
export default DoctorTable;