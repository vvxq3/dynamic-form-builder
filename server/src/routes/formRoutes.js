import express from 'express';
import {
  createForm,
  getAllForms,
  getFormById,
  getFormByUrl,
  updateForm,
  deleteForm,
} from '../controllers/formController.js';

const router = express.Router();

router.post('/', createForm);
router.get('/', getAllForms);
router.get('/:id', getFormById);
router.get('/url/:uniqueUrl', getFormByUrl);
router.put('/:id', updateForm);
router.delete('/:id', deleteForm);

export default router;
