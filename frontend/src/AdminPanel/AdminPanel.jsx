import { useState, useEffect } from 'react';
import './admin-panel.css';
import PriceEditor from './PriceEditor';
import RenderOrders from './RenderOrders';

const AdminPanel = () => {

    const [navCnst, setNavCnst] = useState({ 'isOrder': true, 'isContent': false, });
    const [content, setContent] = useState({ });
    const [prices, setPrices] = useState({ });
    const [orders, setOrders] = useState([]);
    const [isNewData, setIsNewData] = useState(false);
    
    function getOrders() {
        const getOrdersInterval = setInterval(async () => {
            try {
                const res = await fetch('/api/getOrders', {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('tokenForAdmin')}`,
                    },
                });

                const data = await res.json();

                setOrders(data);
            } catch (error) {
                alert(error);
                console.log(error);
            }
        }, 5000)

        return(getOrdersInterval);
    }

    useEffect(() => {
        (async () => {
            let res;
            try {
                res = await fetch('/api/contentDataForAdmin', {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('tokenForAdmin')}`,
                    },
                });
            } catch (error) {
                alert(error);
                console.log(error);
            }

            const data = await res.json();
            const formatted_settings = {};
            const formatted_prices = {};

            data.settings.forEach(item => {
                formatted_settings[item.set_name] = item.value;
            });

            data.prices.forEach(item => {
                formatted_prices[item.name] = item.data;
            });

            setContent(formatted_settings);
            setPrices(formatted_prices);
            setOrders(data.orders);

            console.log(formatted_settings);
        })();

        const interval = getOrders();

        return () => {
            clearInterval(interval);
        }
    }, []);

    function navFun(page) {
        for (const key in navCnst) {
            if (navCnst[key] === true) {
                setNavCnst({...navCnst, [key]: false, [page]: true})
            };
        };
    };

    function newContentFun(typeOfContent, value) {
        setContent(prev => ({
            ...prev,
            [typeOfContent]: value
        }));
    };

    function newPricesFun(typeOfPrices, value) {
        setPrices(prev => ({
            ...prev,
            [typeOfPrices]: value
        }));
    };

    async function saveNewData() {
        const newData = {content, prices};
        
        try {
            const req = await fetch('/api/saveNewData', {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorage.getItem('tokenForAdmin')}`,
                },
                body: JSON.stringify(newData)
            });

            window.location.reload();
        } catch (error) {
            console.log(error);
            alert(error);
        };
    }

    function updatePrice(path, value) {

    setPrices(prev => {

        const copy = structuredClone(prev);

        let current = copy;

        for (let i = 0; i < path.length - 1; i++) {
            current = current[path[i]];
        }

        current[path[path.length - 1]] = value;
        return copy;
    });

}

    return (
        <div className='admin-panel-container'>
            <nav>
                <span>
                    <a onClick={() => navFun('isOrder')}>Zamówienia</a>
                    <a onClick={() => navFun('isContent')}>Treść strony</a>
                </span>
            </nav>
            
            {navCnst.isOrder && (
                <section id='orders'>
                    <h2>Zamówienia</h2>
                    <div>
                        <table>
                            <thead>
                                <tr>
                                    <th>Numer</th>
                                    <th>Imię i nazwisko</th>
                                    <th>Status</th>
                                    <th>Stworzone</th>
                                    <th>Więcej</th>
                                </tr>
                            </thead>

                            <tbody>
                                {orders.map(order => (
                                    <RenderOrders key={order.id} order={order}/>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            )}

            {navCnst.isContent && (
                <section className='content'>
                    <h2>Informacja</h2>
                    <div>
                        <h3>Adres</h3>
                        <input 
                            onChange={(el) => newContentFun('address', el.target.value)} 
                            value={content.address} 
                            placeholder='Adres' 
                            type="text" 
                        />
                        <h3>Godziny otwarcia</h3>
                        <input 
                            onChange={(el) => newContentFun('working_hours', el.target.value)} 
                            value={content.working_hours} 
                            placeholder='Godziny otwarcia' 
                            type="text" 
                        />
                        <h3>Telefon</h3>
                        <input 
                            onChange={(el) => newContentFun('phone', el.target.value)} 
                            value={content.phone} 
                            placeholder='Telefon' 
                            type="text" 
                        />
                        <h3>Ogłoszenie</h3>
                        <textarea
                            placeholder='Ogłoszenie'
                            value={content.announcement}
                            onChange={(e) => newContentFun('announcement', e.target.value)}
                        >

                        </textarea>
                    </div>
                    <div className='price-editor'>
                        <h2>Cennik</h2>
                        <PriceEditor
                            data={prices}
                            onChange={updatePrice}
                        />
                    </div>
                    <div id='new_password'>
                        <h2>Zmienić hasło admina</h2> 
                        <h3>Zapisz to hasło! Po zapisaniu nigdzie nie zostanie wyświetlone i nie da się go odzyskać</h3>
                        <input 
                            onChange={(el) => newContentFun('password_for_admin', el.target.value)} 
                            value={content.password_for_admin} 
                            placeholder='Nowe hasło' 
                            type="text" 
                        />
                    </div>
                    <button onClick={() => {saveNewData()}}>Zapisz zmiany</button>
                </section>
            )}

        </div>
    );
};

export default AdminPanel;