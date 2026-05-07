import EmployeeFilter from './EmployeeFilter.jsx';
import EmployeeAdd from './EmployeeAdd.jsx';

function EmployeeRow(props) {
  return (
    <tr>
      <td>{props.employee.name}</td>
      <td>{props.employee.extension}</td>
      <td>{props.employee.email}</td>
      <td>{props.employee.title}</td>
    </tr>
  );
}

function EmployeeTable(props) {
  const employeeRows = props.employees.map(employee =>
    <EmployeeRow key={employee.id} employee={employee} />
  );

  return (
    <table border="1">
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

export default class EmployeeList extends React.Component {
  render() {
    const employees = [
      {
        id: 1,
        name: 'Krish',
        extension: '101',
        email: 'krish@example.com',
        title: 'Developer'
      },
      {
        id: 2,
        name: 'John',
        extension: '102',
        email: 'john@example.com',
        title: 'Manager'
      }
    ];

    return (
      <React.Fragment>
        <EmployeeFilter />
        <hr />
        <EmployeeTable employees={employees} />
        <hr />
        <EmployeeAdd />
      </React.Fragment>
    );
  }
}