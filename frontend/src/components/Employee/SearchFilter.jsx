import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchFilter = ({ onSearch }) => {
  const [department, setDepartment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(department);
  };

  const handleClear = () => {
    setDepartment('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full md:w-1/2 lg:w-1/3">
      <div className="relative flex-grow">
        <input 
          type="text" 
          className="form-input w-full pl-10" 
          placeholder="Filter by Department..." 
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />
        <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" />
      </div>
      <button type="submit" className="btn btn-primary">Search</button>
      {department && (
        <button type="button" onClick={handleClear} className="btn btn-outline">Clear</button>
      )}
    </form>
  );
};

export default SearchFilter;
