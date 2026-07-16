import { Form } from "react-bootstrap";

const EmployeesFilter = ({ employeesState }) => {
  const {departments, handleFilter} = employeesState;
	return (
		<div>
			<h3>Departments</h3>
			<hr></hr>
			<div>
        {departments && departments.map((d,index) =>
          <div key={d.id} className="mb-3">
            <Form.Check onChange={(e) => handleFilter(d, e.currentTarget.checked)} type="checkbox" label={d.depName} value={d.id}/>
          </div>
        )}
			</div>
		</div>
	);
};
export default EmployeesFilter;
