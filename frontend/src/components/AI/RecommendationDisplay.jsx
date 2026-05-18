import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Sparkles, Loader2, User } from 'lucide-react';

const RecommendationDisplay = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await api.get('/employees');
        setEmployees(res.data);
      } catch (err) {
        console.error('Failed to fetch employees', err);
      }
    };
    fetchEmployees();
  }, []);

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setRecommendation('');
    
    try {
      const payload = selectedEmployee ? { employeeId: selectedEmployee } : {};
      const res = await api.post('/ai/recommend', payload);
      setRecommendation(res.data.recommendation);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate recommendation');
    } finally {
      setLoading(false);
    }
  };

  // Helper to format AI markdown-like text nicely
  const formatText = (text) => {
    return text.split('\n').map((line, idx) => {
      if (line.startsWith('###')) return <h4 key={idx} className="mt-4 mb-2 text-primary">{line.replace('###', '').trim()}</h4>;
      if (line.startsWith('##')) return <h3 key={idx} className="mt-5 mb-3 gradient-text">{line.replace('##', '').trim()}</h3>;
      if (line.startsWith('- ') || line.startsWith('* ')) return <li key={idx} className="ml-4 mb-1">{line.substring(2)}</li>;
      if (line.match(/^\d+\./)) return <li key={idx} className="ml-4 mb-1 font-medium text-secondary">{line}</li>;
      return <p key={idx} className="mb-2">{line}</p>;
    });
  };

  return (
    <div className="mt-8 animate-fade-in">
      <div className="flex items-center gap-3 mb-8">
        <Sparkles size={32} className="text-secondary" />
        <div>
          <h1 className="gradient-text mb-0">AI HR Insights</h1>
          <p className="text-muted">Powered by OpenAI / OpenRouter</p>
        </div>
      </div>

      <div className="glass-panel p-6 mb-8">
        <h3 className="mb-4">Generate Insights</h3>
        <p className="text-muted mb-4 text-sm">Select an employee for personalized recommendations, or leave blank for a company-wide ranking and analysis.</p>
        
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="form-group mb-0 flex-grow">
            <label className="form-label">Target Employee</label>
            <select 
              className="form-input" 
              value={selectedEmployee} 
              onChange={(e) => setSelectedEmployee(e.target.value)}
            >
              <option value="">-- Company Wide Analysis --</option>
              {employees.map(emp => (
                <option key={emp._id} value={emp._id}>{emp.name} ({emp.department}) - Score: {emp.performanceScore}</option>
              ))}
            </select>
          </div>
          <button 
            className="btn btn-primary" 
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
            {loading ? 'Analyzing...' : 'Generate Insights'}
          </button>
        </div>
        
        {error && <div className="mt-4 p-3 rounded bg-red-500 bg-opacity-20 text-red-400 border border-red-500/30">{error}</div>}
      </div>

      {recommendation && (
        <div className="glass-panel p-8 animate-fade-in border-t-4 border-secondary">
          <h3 className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
            <User className="text-secondary" /> 
            AI Analysis Result
          </h3>
          <div className="text-gray-200 leading-relaxed">
            {formatText(recommendation)}
          </div>
        </div>
      )}
    </div>
  );
};

export default RecommendationDisplay;
