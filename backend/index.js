const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const cron = require('node-cron');

const adminCheckToken = require('./middleware/adminCheckToken');
const authAdmin = require('./routes/authAdmin');
const admin = require('./routes/admin');
const contentDataForAdmin = require('./routes/contentDataForAdmin');
const contentDataForUsers = require('./routes/contentDataForUsers');
const saveNewData = require('./routes/saveNewData');
const prices = require('./routes/prices');
const submitOrders = require('./routes/submitOrders');
const deleteOldOrders = require('./cron/deleteOldOrders');
const getOrders = require('./routes/getOrders');
const checkForOrder = require('./routes/checkForOrder');
const newStatusOfOrder = require('./routes/newStatusOfOrder');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/login-for-admin', authAdmin);
app.use('/admin', adminCheckToken, admin);
app.use('/contentDataForAdmin', adminCheckToken, contentDataForAdmin);
app.use('/contentData', contentDataForUsers);
app.use('/saveNewData', adminCheckToken, saveNewData)
app.use('/prices', prices);
app.use('/submitOrders', submitOrders);
app.use('/getOrders', adminCheckToken, getOrders);
app.use('/checkForOrder', adminCheckToken, checkForOrder);
app.use('/newStatusOfOrder', adminCheckToken, newStatusOfOrder)


cron.schedule('0 3 * * *', async ()=> {
    await deleteOldOrders();
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server started on port ${PORT}`);
});
