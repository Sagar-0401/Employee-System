import React from 'react';
import { Trash2, Briefcase, Award, Star } from 'lucide-react';

const EmployeeList = ({ employees, onDelete }) => {
  if (employees.length === 0) {
    return (
      <div className="glass-panel p-8 text-center text-muted">
        No employees found. Add some to get started.
      </div>
    );
  }

  return (
    <div className="grid-cards">
      {employees.map(emp => (
        <div key={emp._id} className="glass-panel employee-card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="mb-1" style={{ color: 'var(--text-main)' }}>{emp.name}</h3>
              <p className="text-muted text-sm">{emp.email}</p>
            </div>
            <button 
              onClick={() => onDelete(emp._id)}
              className="text-red-400 hover:text-red-300 transition-colors"
              title="Delete Employee"
            >
              <Trash2 size={18} />
            </button>
          </div>
          
          <div className="flex items-center gap-2 mb-3 text-sm">
            <Briefcase size={16} className="text-primary" />
            <span>{emp.department}</span>
          </div>
          
          <div className="flex items-center gap-2 mb-4 text-sm">
            <Star size={16} className="text-secondary" />
            <span>{emp.experience} Years Exp.</span>
          </div>
          
          <div className="mb-4">
            <div className="text-sm text-muted mb-2">Skills:</div>
            <div className="flex flex-wrap gap-2">
              {emp.skills.map((skill, idx) => (
                <span key={idx} className="badge">{skill}</span>
              ))}
            </div>
          </div>
          
          <div className="mt-auto pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted flex items-center gap-1">
                <Award size={16} /> Performance
              </span>
              <span className="badge badge-score">{emp.performanceScore}/100</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmployeeList;
