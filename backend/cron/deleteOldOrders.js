const fs = require("fs/promises");
const pool = require("../db");

async function deleteOldOrders() {
    try {
        const expiredOrders = await pool.query(`SELECT * FROM orders WHERE status IN ('new', 'ready') AND created_at < NOW() - INTERVAL '30 days'`);

        for (const order of expiredOrders.rows) {
            try {
                await fs.unlink(order.file_path);
            } catch (error) {
                console.log(`Error delete file: ${order.file_path}`);
            }
        }

        await pool.query(`DELETE FROM orders WHERE status IN ('new', 'ready') AND created_at < NOW() - INTERVAL '30 days'`);


        const oldOrders = await pool.query(
            "SELECT * FROM orders WHERE status = 'picked_up' AND created_at < NOW() - INTERVAL '7 days'"
        );

        for (const order of oldOrders.rows) {
            try {
                console.log(order.file_path);
                await fs.unlink(order.file_path);
            } catch (error) {
                console.log(`Error delete file: ${order.file_path}`);
            }
        }

        await pool.query(
            "DELETE FROM orders WHERE status = 'picked_up' AND created_at < NOW() - INTERVAL '30 days'"
        );
    } catch (error) {
        console.log(`Error pool to DB: ${error}`);
    }
}

module.exports = deleteOldOrders;