import EmployeeFilter from "./employeeFilter";
import EmployeeTable from "./employeeTable";
import EmployeeAdd from "./employeeAdd";

function EmployeeRow(props) {
  const employee = props.employee;
  return (
    <tr>
      <td>{employee.name}</td>
      <td>{employee.ext}</td>
      <td>{employee.email}</td>
      <td>{employee.title}</td>
    </tr>
  );
}

function EmployeeTable(props) {
  const employeeRows = props.employees.map((employee) => (
    <EmployeeRow key={employee._id} employee={employee} />
  ));
  return (
    <table className="bordered-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Extension</th>
          <th>Email</th>
          <th>Title</th>
        </tr>
      </thead>
      <tbody>{employeeRows}</tbody>
    </table>
  );
}

class EmployeeList extends React.Component {
  constructor(props) {
    super(props);
    this.state = { employees: [] };
    this.createEmployee = this.createEmployee.bind(this);
  }

  createEmployee(employee) {
    fetch("/api/employees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee),
    })
      .then((response) => response.json())
      .then((newEmployee) => {
        newEmployee.dateHired = new Date(newEmployee.dateHired);
        const newEmployees = this.state.employees.concat(newEmployee);
        this.setState({ employees: newEmployees });
      })
      .catch((err) => {
        console.error("Error creating employee:", err);
      });
  }

  render() {
    return (
      <React.Fragment>
        <h1>Employee Management Application</h1>
        <EmployeeFilter />
        <hr />
        <EmployeeTable employees={this.state.employees} />
        <hr />
        <EmployeeAdd createEmployee={this.createEmployee} />
      </React.Fragment>
    );
  }
}

import EmployeeList from "./employeeList";

reactDOM.render(
  <React.StrictMode>
    <EmployeeList />
  </React.StrictMode>,
  document.getElementById("content")
);
