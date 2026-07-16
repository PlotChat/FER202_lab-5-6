import { Col, Row, Table } from "react-bootstrap";

const EmployeeDetails = ({ e, depName, projects = [] }) => {
    const dependents = e.dependents || [];

	return (
		<div className="p-10">
			<h1>
				Employee Profile: {e.empName.lastName} {e.empName.firstName}
			</h1>
			<hr></hr>
			<Row>
				<Col>
					<p>Mã nhân viên: {e.id}</p>
					<p>Ngày sinh: {e.empBirthdate}</p>
					<p>Phòng ban: {depName}</p>
				</Col>
				<Col>
					<p>Giới tính: {e.empGender}</p>
          <p>Mức lương: {e.empSalary}</p>
          <p>Mã người giám sát: {e.supervisorId}</p>
				</Col>
			</Row>

            <h3 className="mt-4">Người phụ thuộc ({dependents.length})</h3>
            {dependents.length === 0 ? (
                <p>No dependents</p>
            ) : (
            <div className="rounded-3 overflow-hidden border border-2">
                <Table className="mb-0">
                    <thead>
                        <tr className="table-dark text-start">
                            <th>Họ và tên</th>
                            <th>Ngày sinh</th>
                            <th>Mối quan hệ</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dependents.map((dep, idx) => (
                            <tr key={idx}>
                                <td>{dep.fullName}</td>
                                <td>{dep.birthDate}</td>
                                <td>{dep.relationship}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
            )}

            <h3 className="mt-4">Dự án đang tham gia</h3>
            {projects.length === 0 ? (
                <p>Has not participated in any project</p>
            ) : (
                <ul>
                    {projects.map((proj, idx) => (
                        <li key={idx}>{proj.proName}</li>
                    ))}
                </ul>
            )}
		</div>
	);
};
export default EmployeeDetails;
