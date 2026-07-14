const express = require('express');
const router = express.Router();
const pool = require('./../db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
require('dotenv').config();

const SECRET = process.env.JWT_SECRET;

router.post("/login", async (req, res) => {
    try {
        const { password } = req.body;

        const result = await pool.query(
            "SELECT value FROM settings WHERE set_name = 'password_for_admin'"
        );

        if (result.rows.length === 0) {
            return res.status(500).json({ error: 'Admin password is not configured in DB' });
        }

        const ADMIN_PASSWORD_HASH = result.rows[0].value;

        const isMatch = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);

        if (!isMatch) {
            return res.status(401).json({
                error: 'Wrong password!'
            });
        }
        
        const token = jwt.sign(
            { isAdmin: true },
            SECRET,
            { expiresIn: '490m' } 
        );

        res.json({ token });

    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
