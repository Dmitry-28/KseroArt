import './login-for-admin.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginForAdmin = () => {

    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const getToken = async () => {
        try {
            const res = await fetch('/api/login-for-admin/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ password: password }),
            });

            if (!res.ok) {
                setError('Nieprawidłowe hasło');
                return;
            }

            const data = await res.json();
            localStorage.setItem("tokenForAdmin", data.token);
            navigate('/adminPanel', { replace: true });
        } catch (error) {
            setError(error);
        }
    }

    return (
        <div className="login-for-admin-container">
            <section>
                <input value={password} onChange={(el) => {setPassword(el.target.value)}} placeholder='password' type="text" />
                <button onClick={getToken}>Zaloguj się</button>
                <h3>{error}</h3>
            </section>
        </div>
    );
};

export default LoginForAdmin;