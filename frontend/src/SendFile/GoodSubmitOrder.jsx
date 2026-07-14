import { useLocation, Navigate, Link } from 'react-router-dom';
import './send-file.css';

const GoodSubmitOrder = () => {

    const location = useLocation();

    if (!location.state?.submitted) {
        return <Navigate to="/send-file" replace />;
    }

    return (
        <div className='good-submit'>
            <Link to="/">Główna strona</Link>
            <h2>Twoje zamówienie zostało wysłane! <br /> Zadzwonimy, kiedy zamówienie będzie gotowe</h2>
        </div>
    )
}

export default GoodSubmitOrder;