import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import EmployeeList from '../Employee/EmployeeList';
import EmployeeForm from '../Employee/EmployeeForm';
import SearchFilter from '../Employee/SearchFilter';
import { Plus } from 'lucide-react';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchEmployees = async (department = '') => {
    try {
      setLoading(true);
      const url = department ? `/employees/search?department=${department}` : '/employees';
      const res = await api.get(url);
      setEmployees(res.data);
    } catch (err) {
      console.error('Failed to fetch employees', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSearch = (department) => {
    fetchEmployees(department);
  };

  const handleEmployeeAdded = () => {
    fetchEmployees();
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await api.delete(`/employees/${id}`);
        fetchEmployees();
      } catch (err) {
        console.error('Failed to delete', err);
      }
    }
  };

  return (
    <div className="mt-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="gradient-text">Employee Directory</h1>
          <p className="text-muted">Manage your workforce and analyze performance</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={20} /> {showForm ? 'Cancel' : 'Add Employee'}
        </button>
      </div>

      {showForm && (
        <div className="mb-8">
          <EmployeeForm onAdded={handleEmployeeAdded} onCancel={() => setShowForm(false)} />
        </div>
      )}

      <div className="mb-6">
        <SearchFilter onSearch={handleSearch} />
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted">Loading directory...</div>
      ) : (
        <EmployeeList employees={employees} onDelete={handleDelete} />
      )}
    </div>
  );
};

export default Dashboard;
