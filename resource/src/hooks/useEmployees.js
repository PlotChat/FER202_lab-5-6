import { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:9999";

const api = axios.create({
	baseURL: BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
});


export const useEmployees = () => {
    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [projects, setProjects] = useState([]);
    const [workons, setWorkons] = useState([]);
    const [depFilter, setDepFilter] = useState([]);
    const [search, setSearch] = useState("");

    const handleDelete = async (e) => {
        if (window.confirm(`Bạn có chắc chắn muốn xóa nhân viên này không?`)) {
            try {
                await api.delete(`${BASE_URL}/employees/${e.id}`);
                setEmployees(prev => prev.filter(emp => emp.id !== e.id));
            } catch (error) {
                console.error("Failed to delete employee:", error);
            }
        }
    }

    const getName = (e) => {
        return e.empName.firstName.toLowerCase() + " " + e.empName.lastName.toLowerCase();
    }

    const shownEmployees = employees.filter((e) => {
        const searchMatch = getName(e).includes(search.toLowerCase());
        const depMatch = depFilter.length === 0 || depFilter.some(d => Number(d.id) === Number(e.depId));

        return searchMatch && depMatch;
    }).sort((a, b) => b.empSalary - a.empSalary)

    const handleFilter = (value, checked) => {
        if(value){
            checked ? setDepFilter(prev => [...prev, value]) : setDepFilter(prev => prev.filter(d => d.id !== value.id))
        }
    }

    const handleSearch = (e) => {
        e.preventDefault();

        setSearch(e.currentTarget.value);
    }

	const fetchEmployees = async () => {
		const res = await api.get(`${BASE_URL}/employees`);
		return res.data;
	};

	const fetchDepartments = async () => {
		const res = await api.get(`${BASE_URL}/departments`);
		return res.data;
	};

	useEffect(() => {
		const initial = async () => {
			const employees = await fetchEmployees();
			setEmployees(employees);

            const departments = await fetchDepartments();
            setDepartments(departments);

            const resProjects = await api.get(`${BASE_URL}/projects`);
            setProjects(resProjects.data);

            const resWorkons = await api.get(`${BASE_URL}/workons`);
            setWorkons(resWorkons.data);
		};
		initial();
	}, []);

	return {
		fetchEmployees,
		employees,
        fetchDepartments,
        departments,
        projects,
        workons,
        shownEmployees,
        handleFilter,
        handleSearch,
        handleDelete
	};
};
