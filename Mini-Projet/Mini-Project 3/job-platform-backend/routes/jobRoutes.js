        // routes/jobRoutes.js
        const express = require('express');
        const router = express.Router();
        const jobController = require('../controllers/jobController');
        const authMiddleware = require('../middleware/authMiddleware');
        router.post('/', authMiddleware, jobController.createJob);
        router.get('/', jobController.getJobs);
        // Add other job-related routes (update, delete)
        module.exports = router;