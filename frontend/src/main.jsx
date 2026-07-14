import { createRoot } from 'react-dom/client';
import { Route, Routes, Link, BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import SendFile from './SendFile/SendFile.jsx';
import LoginForAdmin from './LoginForAdmin/LoginForAdmin.jsx';
import ProtectedRouter from './Admin/Admin.jsx';
import AdminPanel from './AdminPanel/AdminPanel.jsx';
import GoodSubmitOrder from './SendFile/GoodSubmitOrder.jsx';
import Orders from './AdminPanel/Orders.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<App/>}/>
            <Route path='/send-file' element={<SendFile/>}/>
            <Route path='/order-success' element={<GoodSubmitOrder/>}/>

            <Route path='/login-for-admin' element={<LoginForAdmin/>}/>

            <Route path='/adminPanel' element={<ProtectedRouter/>}>
                <Route index element={<AdminPanel/>}/>
                <Route path='orders/:id' element={<Orders/>}/>
            </Route>
        </Routes>
    </BrowserRouter>
)
