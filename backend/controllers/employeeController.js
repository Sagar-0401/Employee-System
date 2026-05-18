const Employee = require('../models/Employee');

exports.addEmployee = async (req, res) => {
  try {
    const { name, email, department, skills, performanceScore, experience } = req.body;
    
    let employee = await Employee.findOne({ email });
    if (employee) {
      return res.status(400).json({ message: 'Employee with this email already exists' });
    }

    if (performanceScore === undefined) {
      return res.status(400).json({ message: 'Performance score is required' });
    }

    employee = new Employee({
      name, email, department, skills, performanceScore, experience
    });

    await employee.save();
    res.status(201).json({ message: 'Employee stored successfully', employee });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.searchEmployees = async (req, res) => {
  try {
    const { department } = req.query;
    let query = {};
    if (department) {
      query.department = new RegExp(department, 'i');
    }
    const employees = await Employee.find(query);
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Employee removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updatePerformance = async (req, res) => {
  try {
    const { performanceScore } = req.body;
    const employee = await Employee.findByIdAndUpdate(
      req.params.id, 
      { performanceScore },
      { new: true }
    );
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Performance score updated', employee });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
