import express from 'express';
import {
  submitResponse,
  getResponsesByFormId,
  deleteResponse,
} from '../controllers/responseController.js';

const router = express.Router();

router.post('/', submitResponse);
router.get('/form/:formId', getResponsesByFormId);
router.delete('/:id', deleteResponse);

export default router;
