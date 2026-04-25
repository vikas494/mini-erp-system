import express from 'express';
import { createProject, getProjects } from '../controllers/projectController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Both routes are protected by the middleware
router.route('/')
  .get(protect, getProjects)
  .post(protect, createProject);

export default router;