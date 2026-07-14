const express = require('express');
const pool = require('./../db');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM prices");
        res.json(result.rows);
    } catch (error) {
        res.status(500).send(`Error data: ${error}`);
    };
});

module.exports = router;