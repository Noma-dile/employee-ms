import React, { useState } from 'react';
import '../../styles/admin/Departments.css';

const Departments = () => {
  const [departments, setDepartments] = useState([
    { id: 1, name: 'Engineering' },
    { id: 2, name: 'Marketing' },
    { id: 3, name: 'Human Resources' },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [newDepartment, setNewDepartment] = useState({ name: '' });
  const [editingDepartment, setEditingDepartment] = useState(null);

  const handleAddDepartment = () => {
    setDepartments([
      ...departments,
      { ...newDepartment, id: departments.length + 1 },
    ]);
    setNewDepartment({ name: '' });
    setIsAddModalOpen(false);
  };

  const handleDeleteDepartment = (id) => {
    setDepartments(departments.filter((department) => department.id !== id));
  };

  const handleOpenEditModal = (department) => {
    setEditingDepartment(department);
    setIsEditModalOpen(true);
  };

  const handleUpdateDepartment = () => {
    setDepartments(
      departments.map((department) =>
        department.id === editingDepartment.id ? editingDepartment : department
      )
    );
    setIsEditModalOpen(false);
    setEditingDepartment(null);
  };

  return (
    <div className="departments-container">
      <div className="departments-header">
        <h2>Departments</h2>
        <button
          className="add-department-btn"
          onClick={() => setIsAddModalOpen(true)}
        >
          Add Department
        </button>
      </div>
      <table className="departments-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((department) => (
            <tr key={department.id}>
              <td>{department.id}</td>
              <td>{department.name}</td>
              <td>
                <button
                  className="action-btn edit"
                  onClick={() => handleOpenEditModal(department)}
                >
                  Edit
                </button>
                <button
                  className="action-btn delete"
                  onClick={() => handleDeleteDepartment(department.id)}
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
            <h2>Add Department</h2>
            <input
              type="text"
              placeholder="Name"
              value={newDepartment.name}
              onChange={(e) => setNewDepartment({ name: e.target.value })}
            />
            <button onClick={handleAddDepartment}>Add</button>
            <button onClick={() => setIsAddModalOpen(false)}>Cancel</button>
          </div>
        </div>
      )}

      {isEditModalOpen && editingDepartment && (
        <div className="modal">
          <div className="modal-content">
            <h2>Edit Department</h2>
            <input
              type="text"
              placeholder="Name"
              value={editingDepartment.name}
              onChange={(e) =>
                setEditingDepartment({ ...editingDepartment, name: e.target.value })
              }
            />
            <button onClick={handleUpdateDepartment}>Update</button>
            <button onClick={() => setIsEditModalOpen(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Departments;
