const express = require('express');
const pool = require('./../db');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT id, client_name, client_secondname, status, created_at FROM orders ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).send(`Error data: ${error}`);
    };
});

module.exports = router;