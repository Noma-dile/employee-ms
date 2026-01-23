import React, { useState } from 'react';
import '../../styles/admin/Employees.css';

const Employees = () => {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      department: 'Engineering',
      position: 'Software Engineer',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      department: 'Marketing',
      position: 'Marketing Manager',
    },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: '',
    email: '',
    department: '',
    position: '',
  });
  const [editingEmployee, setEditingEmployee] = useState(null);

  const handleAddEmployee = () => {
    setEmployees([
      ...employees,
      { ...newEmployee, id: employees.length + 1 },
    ]);
    setNewEmployee({ name: '', email: '', department: '', position: '' });
    setIsAddModalOpen(false);
  };

  const handleDeleteEmployee = (id) => {
    setEmployees(employees.filter((employee) => employee.id !== id));
  };

  const handleOpenEditModal = (employee) => {
    setEditingEmployee(employee);
    setIsEditModalOpen(true);
  };

  const handleUpdateEmployee = () => {
    setEmployees(
      employees.map((employee) =>
        employee.id === editingEmployee.id ? editingEmployee : employee
      )
    );
    setIsEditModalOpen(false);
    setEditingEmployee(null);
  };

  return (
    <div className="employees-container">
      <div className="employees-header">
        <h2>Employees</h2>
        <button
          className="add-employee-btn"
          onClick={() => setIsAddModalOpen(true)}
        >
          Add Employee
        </button>
      </div>
      <table className="employees-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Position</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.department}</td>
              <td>{employee.position}</td>
              <td>
                <button
                  className="action-btn edit"
                  onClick={() => handleOpenEditModal(employee)}
                >
                  Edit
                </button>
                <button
                  className="action-btn delete"
                  onClick={() => handleDeleteEmployee(employee.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isAddModalOpen && (
        <div className="modal">
          <div className="modal-content">
            <h2>Add Employee</h2>
            <input
              type="text"
              placeholder="Name"
              value={newEmployee.name}
              onChange={(e) =>
                setNewEmployee({ ...newEmployee, name: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Email"
              value={newEmployee.email}
              onChange={(e) =>
                setNewEmployee({ ...newEmployee, email: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Department"
              value={newEmployee.department}
              onChange={(e) =>
                setNewEmployee({ ...newEmployee, department: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Position"
              value={newEmployee.position}
              onChange={(e) =>
                setNewEmployee({ ...newEmployee, position: e.target.value })
              }
            />
            <button onClick={handleAddEmployee}>Add</button>
            <button onClick={() => setIsAddModalOpen(false)}>Cancel</button>
          </div>
        </div>
      )}

      {isEditModalOpen && editingEmployee && (
        <div className="modal">
          <div className="modal-content">
            <h2>Edit Employee</h2>
            <input
              type="text"
              placeholder="Name"
              value={editingEmployee.name}
              onChange={(e) =>
                setEditingEmployee({ ...editingEmployee, name: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="Email"
              value={editingEmployee.email}
              onChange={(e) =>
                setEditingEmployee({ ...editingEmployee, email: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Department"
              value={editingEmployee.department}
              onChange={(e) =>
                setEditingEmployee({
                  ...editingEmployee,
                  department: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Position"
              value={editingEmployee.position}
              onChange={(e) =>
                setEditingEmployee({
                  ...editingEmployee,
                  position: e.target.value,
                })
              }
            />
            <button onClick={handleUpdateEmployee}>Update</button>
            <button onClick={() => setIsEditModalOpen(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;
