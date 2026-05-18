const axios = require('axios');
const Employee = require('../models/Employee');

exports.getRecommendation = async (req, res) => {
  try {
    const { employeeId } = req.body;
    let employeeData = null;
    let prompt = '';

    if (employeeId) {
      const employee = await Employee.findById(employeeId);
      if (!employee) return res.status(404).json({ message: 'Employee not found' });
      employeeData = employee;
      prompt = `
        Analyze the following employee data and provide a detailed recommendation regarding promotion, training suggestions, and feedback.
        Employee Name: ${employee.name}
        Department: ${employee.department}
        Performance Score: ${employee.performanceScore}/100
        Experience: ${employee.experience} years
        Skills: ${employee.skills.join(', ')}

        Provide the analysis in a structured format with sections for Promotion Recommendation, Improvement Feedback, and Skill Enhancement Recommendations.
      `;
    } else {
      const employees = await Employee.find();
      prompt = `
        Analyze the following list of employees and provide a ranking based on performance score and experience, and overall suggestions.
        Employees: ${JSON.stringify(employees.map(e => ({ name: e.name, performanceScore: e.performanceScore, experience: e.experience })))}
        
        Provide a Ranked Recommendations list.
      `;
    }

    const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
      model: 'openai/gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are an expert HR AI assistant specializing in employee performance analytics and career development.' },
        { role: 'user', content: prompt }
      ]
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    const aiRecommendation = response.data.choices[0].message.content;
    res.json({ recommendation: aiRecommendation });

  } catch (error) {
    console.error('AI Error:', error.response ? error.response.data : error.message);
    res.status(500).json({ message: 'Failed to generate AI recommendation', error: error.message });
  }
};
