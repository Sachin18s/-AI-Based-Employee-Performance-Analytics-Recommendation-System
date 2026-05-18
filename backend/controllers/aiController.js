const axios = require('axios');

exports.getRecommendation = async (req, res) => {
    try {
        const { employee } = req.body;
        
        if (!employee) {
            return res.status(400).json({ message: 'Employee data is required' });
        }

        const prompt = `Analyze the following employee and provide a recommendation in strictly JSON format with keys: recommendation, training, and feedback.
Employee Data:
Name: ${employee.name}
Department: ${employee.department}
Skills: ${employee.skills.join(', ')}
Performance Score: ${employee.performanceScore}/100
Experience: ${employee.experience} years

Respond only with the JSON object, for example:
{
  "recommendation": "Eligible for promotion",
  "training": "Learn System Design",
  "feedback": "Strong technical performance"
}`;

        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model: 'openrouter/free',
                messages: [{ role: 'user', content: prompt }]
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        const aiText = response.data.choices[0].message.content;
        
        let aiResponse;
        try {
            aiResponse = JSON.parse(aiText);
        } catch (e) {
            // fallback if not valid json
            aiResponse = {
                recommendation: "Review manually",
                training: "N/A",
                feedback: aiText
            };
        }

        res.status(200).json(aiResponse);
    } catch (error) {
        console.error('AI Error:', error.response?.data || error.message);
        res.status(500).json({ message: 'Error generating recommendation', error: error.message });
    }
};
