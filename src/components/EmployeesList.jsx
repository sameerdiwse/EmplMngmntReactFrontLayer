import axios from "axios";
import { useState, useEffect } from "react";

export default function EmployeesList() {
	const [employees, saveEmployees] = useState([]);
	//using useEffect hook to fetch the data through spring boot api on page load only.
	useEffect(() => {
		axios
			.get("http://localhost:8080/getAllEmp")
			.then((info) => saveEmployees(info.data))
			.catch((err) => console.error(err));
	}, []);

	return (
		<div>
			<ul>
				{employees.map((emp) => (
					<li key={emp.empId}>
						{emp.empName} - {emp.empCity} - {emp.empSalary}
					</li>
				))}
			</ul>
		</div>
	);
}

