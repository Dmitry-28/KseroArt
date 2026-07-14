import { Outlet, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const ProtectedRouter = () => {

    const [hasAccess, setHasAccess] = useState(false);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const verifyToken = async () => {

            const token = localStorage.getItem('tokenForAdmin');

            if (!token) {
                setHasAccess(false);
                setChecking(false);
                return;
            }

            try {
                const isAdmin = await fetch('/api/admin', {
                    method: 'GET',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                
                if (isAdmin.ok) {
                    setHasAccess(true);
                }
                else{
                    localStorage.removeItem('tokenForAdmin');
                    setHasAccess(false);
                }
            } catch (error) {
                console.log(error);
                setHasAccess(false);
            } finally {
                setChecking(false);
            }
        }

        verifyToken();
    }, []);

    if (checking) {
        return (
            <div>
                loading...
            </div>
        );
    }

    return hasAccess ? <Outlet/> : <Navigate to='/login-for-admin' replace />;
}

export default ProtectedRouter;