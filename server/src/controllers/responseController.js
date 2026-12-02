import Response from '../models/Response.js';
import Form from '../models/Form.js';

// Submit a form response
export const submitResponse = async (req, res) => {
  try {
    const { formId, answers } = req.body;

    if (!formId || !answers) {
      return res.status(400).json({ message: 'Form ID and answers are required' });
    }

    // Validate that the form exists
    const form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }

    // Validate required fields
    const requiredFields = form.fields.filter(field => field.required);
    for (const field of requiredFields) {
      if (!answers[field.id] || answers[field.id] === '') {
        return res.status(400).json({ 
          message: `Field "${field.label}" is required` 
        });
      }
    }

    const response = new Response({
      formId,
      answers: new Map(Object.entries(answers)),
    });

    const savedResponse = await response.save();
    res.status(201).json({ 
      message: 'Response submitted successfully',
      response: savedResponse 
    });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting response', error: error.message });
  }
};

// Get all responses for a specific form
export const getResponsesByFormId = async (req, res) => {
  try {
    const { formId } = req.params;

    const form = await Form.findById(formId);
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }

    const responses = await Response.find({ formId }).sort({ submittedAt: -1 });
    
    res.status(200).json({
      form,
      responses: responses.map(r => ({
        _id: r._id,
        answers: Object.fromEntries(r.answers),
        submittedAt: r.submittedAt,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching responses', error: error.message });
  }
};

// Delete a response
export const deleteResponse = async (req, res) => {
  try {
    const response = await Response.findById(req.params.id);
    
    if (!response) {
      return res.status(404).json({ message: 'Response not found' });
    }

    await response.deleteOne();
    res.status(200).json({ message: 'Response deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting response', error: error.message });
  }
};
