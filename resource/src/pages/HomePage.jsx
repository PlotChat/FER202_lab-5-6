import { Col, Row } from "react-bootstrap";
import { useEmployees } from "../hooks/useEmployees";
import EmployeesFilter from "./../components/EmployeesFilter";
import EmployeesList from "./../components/EmployeesList";

const HomePage = () => {
	const employeesState = useEmployees();

	return (
		<div className="px-5 pt-3">
			<h1 className="text-center fw-semibold mb-4">EMPLOYEE MANAGEMENT SYSTEM</h1>
			<Row>
				<Col sm="2">
					<EmployeesFilter employeesState={employeesState}></EmployeesFilter>
				</Col>
				<Col sm="10">
					<EmployeesList employeesState={employeesState}></EmployeesList>
				</Col>
			</Row>
		</div>
	);
};
export default HomePage;
