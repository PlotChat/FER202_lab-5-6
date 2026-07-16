import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import EmployeeDetails from "../components/EmployeeDetails";
import { Container } from "react-bootstrap";

const BASE_URL = "http://localhost:9999";
const api = axios.create({
	baseURL: BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
});

const EmployeeDetailsPage = () => {
    const { id } = useParams();
    const [employee, setEmployee] = useState(null);
    const [department, setDepartment] = useState(null);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const empRes = await api.get(`/employees/${id}`);
                const empData = empRes.data;
                setEmployee(empData);

                if (empData.depId) {
                    const depRes = await api.get(`/departments/${empData.depId}`);
                    setDepartment(depRes.data);
                }

                const workonsRes = await api.get(`/workons?empId=${id}`);
                const empWorkons = workonsRes.data;

                const projsRes = await api.get(`/projects`);
                const allProjects = projsRes.data;

                const empProjects = empWorkons.map(w => {
                    const proj = allProjects.find(p => Number(p.id) === Number(w.proId));
                    return proj;
                }).filter(Boolean);

                setProjects(empProjects);
            } catch (error) {
                console.error("Failed to fetch details", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    if (loading) {
        return <Container className="mt-4"><p>Loading information...</p></Container>;
    }

    if (!employee) {
        return <Container className="mt-4"><p>Employee not found.</p></Container>;
    }

    return (
        <Container className="mt-4">
            <EmployeeDetails 
                e={employee} 
                depName={department ? department.depName : employee.depId} 
                projects={projects} 
            />
            <div className="mt-4 mb-5 text-end">
                <Link to="/" className="btn btn-primary">Quay lại danh sách</Link>
            </div>
        </Container>
    );
};

export default EmployeeDetailsPage;
