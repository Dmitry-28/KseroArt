const express = require('express');
const router= express.Router();
const pool = require('./../db');

router.get('/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const result = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).send(`Error data: ${error}`);
    };
});

module.exports = router;