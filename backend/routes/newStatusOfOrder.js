const express = require('express');
const router= express.Router();
const pool = require('./../db');

router.put('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const newStatus = req.body.newStatus;

        await pool.query('UPDATE orders SET status = ($1) WHERE id = $2', [newStatus, id]);

        const result = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).send(`Error data: ${error}`);
    };
});

module.exports = router;