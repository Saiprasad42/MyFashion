import React from "react";

const App = () => {
    const employeeDetails = [
      { id: 1, name: 'Sai', email: 'sai1234@gmail.com' },
      { id: 2, name: 'Rohit', email: 'rohit.smith1@gmail.com' },
      { id: 3, name: 'Poojitha', email: 'pooji345@gmail.com' },
      { id: 4, name: 'Venkatesh', email: 'venky345@gmail.com' },
      { id: 5, name: 'Sonu', email: 'sonu.luvky1@gamilcom' },
    ];
    const tableCellStyle = {
      border: '1px solid black',
    };
    return (
      <div>
        <h1>Employee Details</h1>
        <table style={{ border: '1px solid black', borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th style={{...tableCellStyle,backgroundColor: 'cyan'}}>Employee ID</th>
              <th style={{...tableCellStyle,backgroundColor: 'cyan'}}>Employee Name</th>
              <th style={{...tableCellStyle,backgroundColor: 'cyan'}}>Employee Email ID</th>
            </tr>
          </thead>
          <tbody>
            {employeeDetails.map((employee, index) => (
              <tr key={index}>
              <td style={tableCellStyle}>{employee.id}</td>
              <td style={tableCellStyle}>{employee.name}</td>
              <td style={tableCellStyle}>{employee.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };
  export default App;