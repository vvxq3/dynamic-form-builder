import mongoose from 'mongoose';

const fieldSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    enum: ['text', 'number', 'dropdown', 'radio', 'checkbox', 'date'],
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    default: '',
  },
  required: {
    type: Boolean,
    default: false,
  },
  options: [{
    type: String,
  }],
  order: {
    type: Number,
    required: true,
  },
});

const formSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: '',
  },
  fields: [fieldSchema],
  uniqueUrl: {
    type: String,
    required: true,
    unique: true,
  },
  isPublished: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

const Form = mongoose.model('Form', formSchema);

export default Form;
