const express = require('express');
const pool = require('./../db');
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const result = {settings: {}, prices: {}, orders: {}};
        result.settings = await pool.query("SELECT set_name, value FROM settings WHERE set_name IN ('address', 'phone', 'working_hours', 'announcement')");
        result.prices = await pool.query('SELECT * FROM prices ORDER BY id');
        result.orders = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
        res.json({
            settings: result.settings.rows,
            prices: result.prices.rows,
            orders: result.orders.rows
        });
    } catch (error) {
        res.status(500).send(`Error data: ${error}`);
    };
});

module.exports = router;