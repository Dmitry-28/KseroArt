const express = require('express');
const pool = require('./../db');
const router = express.Router();
const bcrypt = require('bcrypt');

router.put('/', async (req, res) => {
    const content = req.body.content;
    const prices = req.body.prices;

    try {
        for (const key in content) {
            let valueToSave = content[key];

            if (key === 'password_for_admin') {
                const saltRounds = 10;
                valueToSave = await bcrypt.hash(valueToSave, saltRounds);
            }

            await pool.query(
                `
                UPDATE settings
                SET value = $1
                WHERE set_name = $2
                `,
                [valueToSave, key]
            );
        };

        for (const key in prices) {
            await pool.query(`
                UPDATE prices
                SET data = $1
                WHERE name = $2
            `, [
                JSON.stringify(prices[key]),
                key
            ]);

        };
        res.sendStatus(200);
    } catch (error) {
        res.status(500).send(`Error data: ${error}`);
    };
});

module.exports = router;