const express = require('express');
const router = express.Router();
const { createLead, getAllLeads, getLeadById } = require('../controllers/leadController');

// POST /api/leads - Create lead
router.post('/', createLead);

// GET /api/leads - Get all leads
router.get('/', getAllLeads);

// GET /api/leads/:id - Get single lead
router.get('/:id', getLeadById);

module.exports = router;
