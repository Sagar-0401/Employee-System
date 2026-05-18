import React, { useState } from 'react';
import api from '../../services/api';
import { Save, X } from 'lucide-react';

const EmployeeForm = ({ onAdded, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '', email: '', department: '', skills: '', performanceScore: '', experience: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
        performanceScore: Number(formData.performanceScore),
        experience: Number(formData.experience)
      };
      await api.post('/employees', payload);
      onAdded();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add employee');
    }
  };

  return (
    <div className="glass-panel p-6 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <h3>Add New Employee</h3>
        <button onClick={onCancel} className="text-muted hover:text-white">
          <X size={20} />
        </button>
      </div>

      {error && <div className="p-3 mb-4 rounded bg-red-500 bg-opacity-20 text-red-400 border border-red-500/30 text-sm">{error}</div>}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="form-group mb-0">
          <label className="form-label">Full Name</label>
          <input type="text" name="name" className="form-input" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group mb-0">
          <label className="form-label">Email</label>
          <input type="email" name="email" className="form-input" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group mb-0">
          <label className="form-label">Department</label>
          <select name="department" className="form-input" value={formData.department} onChange={handleChange} required>
            <option value="">Select Department</option>
            <option value="Development">Development</option>
            <option value="Marketing">Marketing</option>
            <option value="HR">HR</option>
            <option value="Sales">Sales</option>
            <option value="Design">Design</option>
          </select>
        </div>
        <div className="form-group mb-0">
          <label className="form-label">Skills (comma separated)</label>
          <input type="text" name="skills" className="form-input" placeholder="e.g. React, Node.js, MongoDB" value={formData.skills} onChange={handleChange} required />
        </div>
        <div className="form-group mb-0">
          <label className="form-label">Performance Score (0-100)</label>
          <input type="number" name="performanceScore" min="0" max="100" className="form-input" value={formData.performanceScore} onChange={handleChange} required />
        </div>
        <div className="form-group mb-0">
          <label className="form-label">Experience (Years)</label>
          <input type="number" name="experience" min="0" className="form-input" value={formData.experience} onChange={handleChange} required />
        </div>
        
        <div className="md:col-span-2 flex justify-end gap-3 mt-4">
          <button type="button" onClick={onCancel} className="btn btn-outline">Cancel</button>
          <button type="submit" className="btn btn-primary">
            <Save size={18} /> Save Employee
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
