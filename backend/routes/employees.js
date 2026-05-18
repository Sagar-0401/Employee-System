const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { 
  addEmployee, 
  getAllEmployees, 
  searchEmployees, 
  deleteEmployee, 
  updatePerformance 
} = require('../controllers/employeeController');

router.post('/', auth, addEmployee);
router.get('/', auth, getAllEmployees);
router.get('/search', auth, searchEmployees);
router.delete('/:id', auth, deleteEmployee);
router.put('/:id/performance', auth, updatePerformance);

module.exports = router;
