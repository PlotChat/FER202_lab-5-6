import { Button, Form, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const EmployeesList = ({ employeesState }) => {
	const { shownEmployees, handleSearch, handleDelete, departments, projects, workons } = employeesState;
	const navigate = useNavigate();

	return (
		<div>
			<div className="d-flex gap-2 mb-2">
				<Form.Control onChange={(e) => handleSearch(e)} placeholder="Tìm kiếm nhân viên theo họ tên"></Form.Control>
				<Button className="text-nowrap">Create Employee</Button>
			</div>

			<div className="rounded-3 overflow-hidden border border-2">
				<Table className="mb-0">
					<thead>
			<tr className="table-dark text-start">
				<td>ID</td>
				<td>Full Name</td>
				<td>Salary</td>
				<td>Gender</td>
				<td>Department</td>
				<td>Dependents</td>
				<td>Projects (Total Hours)</td>
				<td>Action</td>
			</tr>
			</thead>
					<tbody>
						{shownEmployees &&
							shownEmployees.map((e, index) => {
								const depName = departments?.find(d => Number(d.id) === Number(e.depId))?.depName || e.depId;
								const empWorkons = workons?.filter(w => Number(w.empId) === Number(e.id)) || [];
								
								return (
								<tr key={e.id}>
									<td>{e.id}</td>
					<td>{e.empName.lastName} {e.empName.firstName}</td>
					<td>{e.empSalary}</td>
					<td>{e.empGender}</td>
					<td>{depName}</td>
					<td>{e.dependents.length} người</td>
					<td>
					{empWorkons.length > 0 ? empWorkons.map((w, wIdx) => {
						const project = projects?.find(p => Number(p.id) === Number(w.proId));
						return (
						<div key={wIdx}>
							{project ? `${project.proName} (${w.workHours}) Giờ` : ""}
						</div>
						);
					}) : "Chưa tham gia"}
					</td>
					<td>
					<div className="d-flex gap-2">
						<Button onClick={() => navigate(`/details/${e.id}`)} variant="warning">Detail</Button>
						<Button onClick={() => handleDelete(e)} variant="danger">Delete</Button>
					</div>
					</td>
								</tr>
							)})}
					</tbody>
				</Table>
			</div>
		</div>
	);
};
export default EmployeesList;
