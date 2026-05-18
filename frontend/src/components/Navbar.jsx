import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, LogOut, Users, Sparkles } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="glass-nav">
      <Link to="/" className="nav-logo gradient-text">
        <Activity size={28} className="text-primary" />
        AI HR Analytics
      </Link>
      
      {token && (
        <div className="flex items-center gap-4">
          <Link to="/" className="btn btn-outline flex items-center gap-2">
            <Users size={18} /> Directory
          </Link>
          <Link to="/ai-insights" className="btn btn-outline flex items-center gap-2">
            <Sparkles size={18} className="text-secondary" /> AI Insights
          </Link>
          <button onClick={handleLogout} className="btn btn-danger flex items-center gap-2">
            <LogOut size={18} /> Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
