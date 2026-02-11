const Lead = require('../models/Lead');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

// Path to db.json
const DB_PATH = path.join(__dirname, '../../db.json');

const WEBHOOK_URL = process.env.WEBHOOK_URL || 'https://webhook.site/7eb7a83d-e6b3-469b-8f19-3f0402b8d002';


exports.createLead = async (req, res) => {
    try {
        const { name, email, phone, company, message, source } = req.body;


        const newLead = new Lead({
            name,
            email,
            phone,
            company,
            message,
            source
        });

        const savedLead = await newLead.save();

        
        try {
            const data = fs.readFileSync(DB_PATH, 'utf8');
            const db = JSON.parse(data);

            const leadForJson = {
                id: savedLead._id.toString().substring(0, 4), 
                name: savedLead.name,
                email: savedLead.email,
                phone: savedLead.phone,
                company: savedLead.company,
                message: savedLead.message,
                source: savedLead.source
            };

            db.leads.push(leadForJson);
            fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
            console.log('Lead mirrored to db.json');
        } catch (fileError) {
            console.error('Error writing to db.json:', fileError.message);
        }


        const webhookPayload = {
            name: savedLead.name,
            email: savedLead.email,
            source: savedLead.source,
            created_at: savedLead.created_at
        };


        let webhookStatus = 'Pending';
        try {
            const webhookResponse = await axios.post(WEBHOOK_URL, webhookPayload);
            webhookStatus = `Success: ${webhookResponse.status}`;
            console.log('Webhook triggered successfully');
        } catch (webhookError) {
            webhookStatus = `Failed: ${webhookError.message}`;
            console.error('Webhook trigger failed:', webhookError.message);
        }

        res.status(201).json({
            success: true,
            message: 'Lead captured successfully',
            lead: savedLead,
            webhookStatus
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


exports.getAllLeads = async (req, res) => {
    try {
        const leads = await Lead.find().sort({ created_at: -1 });
        res.status(200).json({
            success: true,
            count: leads.length,
            leads
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.getLeadById = async (req, res) => {
    try {
        const lead = await Lead.findById(req.params.id);
        if (!lead) {
            return res.status(404).json({
                success: false,
                message: 'Lead not found'
            });
        }
        res.status(200).json({
            success: true,
            lead
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
