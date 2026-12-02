import Form from '../models/Form.js';
import { nanoid } from 'nanoid';

// Create a new form
export const createForm = async (req, res) => {
  try {
    const { title, description, fields } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const uniqueUrl = nanoid(10);

    const form = new Form({
      title,
      description: description || '',
      fields: fields || [],
      uniqueUrl,
    });

    const savedForm = await form.save();
    res.status(201).json(savedForm);
  } catch (error) {
    res.status(500).json({ message: 'Error creating form', error: error.message });
  }
};

// Get all forms
export const getAllForms = async (req, res) => {
  try {
    const forms = await Form.find().sort({ createdAt: -1 });
    res.status(200).json(forms);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching forms', error: error.message });
  }
};

// Get a single form by ID
export const getFormById = async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }
    
    res.status(200).json(form);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching form', error: error.message });
  }
};

// Get form by unique URL (for public access)
export const getFormByUrl = async (req, res) => {
  try {
    const form = await Form.findOne({ uniqueUrl: req.params.uniqueUrl });
    
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }
    
    res.status(200).json(form);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching form', error: error.message });
  }
};

// Update a form
export const updateForm = async (req, res) => {
  try {
    const { title, description, fields, isPublished } = req.body;
    
    const form = await Form.findById(req.params.id);
    
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }

    if (title) form.title = title;
    if (description !== undefined) form.description = description;
    if (fields) form.fields = fields;
    if (isPublished !== undefined) form.isPublished = isPublished;

    const updatedForm = await form.save();
    res.status(200).json(updatedForm);
  } catch (error) {
    res.status(500).json({ message: 'Error updating form', error: error.message });
  }
};

// Delete a form
export const deleteForm = async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    
    if (!form) {
      return res.status(404).json({ message: 'Form not found' });
    }

    await form.deleteOne();
    res.status(200).json({ message: 'Form deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting form', error: error.message });
  }
};
