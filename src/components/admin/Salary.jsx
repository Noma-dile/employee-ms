import React from 'react';
import '../../styles/admin/Salary.css';

const Salary = () => {
  const salaries = [
    {
      id: 1,
      employee: 'John Doe',
      amount: 5000,
      bonus: 500,
      deductions: 200,
    },
    {
      id: 2,
      employee: 'Jane Smith',
      amount: 6000,
      bonus: 700,
      deductions: 250,
    },
  ];

  return (
    <div className="salary-container">
      <h2>Employee Salaries</h2>
      <table className="salary-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee</th>
            <th>Amount</th>
            <th>Bonus</th>
            <th>Deductions</th>
            <th>Net Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {salaries.map((salary) => (
            <tr key={salary.id}>
              <td>{salary.id}</td>
              <td>{salary.employee}</td>
              <td>${salary.amount}</td>
              <td>${salary.bonus}</td>
              <td>${salary.deductions}</td>
              <td>${salary.amount + salary.bonus - salary.deductions}</td>
              <td>
                <button className="action-btn edit">Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Salary;
