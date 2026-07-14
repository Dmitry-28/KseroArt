import './send-file.css';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const SendFile = () => {

    const navigate = useNavigate();

    const [order, setOrder] = useState({
        comment: '', 
        file: null, 
        client_data: {name: '', secondname: '', number: ''}, 
        print_data: {type: '', format: '', copies: '1'}
    });

    const [error, setError] = useState('');
    const [formDataUs, setFormDataUs] = useState(null);
    const [isUserSubmitOrder, setIsUserSubmitOrder] = useState(false);

    const allowedExtensions = [
        ".pdf",
        ".doc",
        ".docx",
        ".xls",
        ".xlsx",
        ".jpg",
        ".jpeg",
        ".png",
        ".webp",
        ".tiff",
        ".zip",
    ];

    function newDataForClient(type_of_data, value) {

        if (type_of_data === 'number') {
            let cleaned = value.replace(/[^\d+]/g, '');
            cleaned = cleaned.replace(/(?!^)\+/g, '');

            if (cleaned.indexOf('+') > 0) {
                cleaned = cleaned.replace(/\+/g, '');
            }

            setOrder({
                ...order,
                client_data: {
                    ...order.client_data,
                    number: cleaned
                }
            })

        }else{
            setOrder({
                ...order,
                client_data: {
                    ...order.client_data,
                    [type_of_data]: value
                }
            })
        }
    }

    function validateOrder(order) {

        if (isUserSubmitOrder) {
            return false;
        }

        if (!order.client_data.name.trim() || 
            !order.client_data.secondname.trim() || 
            !order.client_data.number.trim() || 
            !order.print_data.type || 
            !order.print_data.format || 
            !order.print_data.copies || 
            !order.file) {
            setError('Wszystkie pola wymagane (oprócz komentarza) muszą być wypełnione');
            return false;
        }

        const nameRegex = /^[A-Za-ząćęłńóśźżĄĆĘŁŃÓŚŹŻ\s\-]+$/;

        if (!nameRegex.test(order.client_data.name)) {
            setError('Imię może zawierać tylko litery alfabetu polskiego');
            return false;
        }

        if (!nameRegex.test(order.client_data.secondname)) {
            setError('Nazwisko może zawierać tylko litery alfabetu łacińskiego i polskiego');
            return false;
        }

        const phoneRegex = /^[0-9\+\s]+$/;
        if (!phoneRegex.test(order.client_data.number)) {
            setError('Numer telefonu może zawierać tylko cyfry i znak +');
            return false; 
        }

        if (parseInt(order.print_data.copies, 10) < 1 || parseInt(order.print_data.copies, 10) > 10000) {
            setError('Liczba kopii musi wynosić od 1 do 10000');
            return false;
        }

        return true;
    }


    async function saveOrder() {

        const formData = new FormData();

        formData.append("file", order.file);

        formData.append("name", order.client_data.name);
        formData.append("secondname", order.client_data.secondname);
        formData.append("number", order.client_data.number);

        formData.append("print_type", order.print_data.type);
        formData.append("format", order.print_data.format);
        formData.append("copies", order.print_data.copies);

        formData.append("comment", order.comment || "");

        if (!validateOrder(order)) {
            return;
        }

        setIsUserSubmitOrder(true);

        try {
            const res = await fetch("/api/submitOrders", {
                method: "POST",
                body: formData
            });

            setError("");

            if (!res.ok) {
                const data = await res.json().catch(() => null);

                throw new Error(data?.message || "Błąd serwera. Upewnij się, że wszystkie pola są wypełnione poprawnie");
            }

            navigate('/order-success', {
                state: {submitted: true},
            });
        } catch (error) {
            setError(error.message);
            setIsUserSubmitOrder(false);
        }
    }

    return (
        <div className='send-file-container'>
            <h2>Wyślij plik do druku</h2>
            <Link to="/">Główna strona</Link>
            <section>
                <div>
                    <input 
                        placeholder="Imię" 
                        type="text" 
                        value={order.client_data.name}
                        onChange={(el) => newDataForClient('name', el.target.value)}
                    />
                    <input 
                        placeholder="Nazwisko" 
                        type="text" 
                        value={order.client_data.secondname}
                        onChange={(el) => newDataForClient('secondname', el.target.value)}
                    />
                    <input 
                        placeholder="Telefon" 
                        type="tel"
                        value={order.client_data.number}
                        onChange={(el) => newDataForClient('number', el.target.value)} 
                    />
                </div>
                <div>
                    <h3>Rodzaj</h3>
                    <label><input
                        type="radio"
                        name="type"
                        value="bw"
                        checked={order.print_data.type === "bw"}
                        onChange={(e) =>
                            setOrder(prev => ({
                                ...prev,
                                print_data: {
                                    ...prev.print_data,
                                    type: e.target.value
                                }
                            }))
                        }
                    />Czarno-biały</label>

                    <label><input 
                        type="radio"
                        name="type"
                        value="color"
                        checked={order.print_data.type === "color"}
                        onChange={(e) =>
                            setOrder(prev => ({
                                ...prev,
                                print_data: {
                                    ...prev.print_data,
                                    type: e.target.value
                                }
                            }))
                        }
                    />Kolorowy</label>
                </div>
                <div>
                    <h3>Format</h3>
                    <label><input 
                        type="radio"
                        name="format"
                        value="A5"
                        checked={order.print_data.format === "A5"}
                        onChange={(e) =>
                            setOrder(prev => ({
                                ...prev,
                                print_data: {
                                    ...prev.print_data,
                                    format: e.target.value
                                }
                            }))
                        }
                    />A5</label>
                    <label><input 
                        type="radio"
                        name="format"
                        value="A4"
                        checked={order.print_data.format === "A4"}
                        onChange={(e) =>
                            setOrder(prev => ({
                                ...prev,
                                print_data: {
                                    ...prev.print_data,
                                    format: e.target.value
                                }
                            }))
                        }
                    />A4</label>
                    <label><input 
                        type="radio"
                        name="format"
                        value="A3"
                        checked={order.print_data.format === "A3"}
                        onChange={(e) =>
                            setOrder(prev => ({
                                ...prev,
                                print_data: {
                                    ...prev.print_data,
                                    format: e.target.value
                                }
                            }))
                        }
                    />A3</label>
                </div>
                <div>
                    <h3>Ilość kopii</h3>
                    <input 
                        className='amount-papers' 
                        type="number" 
                        min="1" 
                        max="10000" 
                        value={order.print_data.copies}
                        onChange={(e) =>
                            setOrder({
                                ...order,
                                print_data: {
                                    ...order.print_data,
                                    copies: e.target.value
                                }
                            })
                        }
                    />
                </div>
                <div className='select-file'>
                    <h3>Plik</h3>
                    <input 
                        id='fileInput' 
                        type="file" 
                        hidden
                        type="file"
                        onChange={(e) => {
                            const file = e.target.files[0];

                            if (!file) return;

                            const extension = "." + file.name.split(".").pop().toLowerCase();

                            if (!allowedExtensions.includes(extension)) {
                                setError("Nieobsługiwany format pliku");
                                e.target.value = "";
                                return;
                            }

                            setError("");

                            setOrder(prev => ({
                                ...prev,
                                file
                            }));
                        }}
                    />
                    <label htmlFor="fileInput">{order.file ? order.file.name : "Wybierz plik (do 60MB)"}</label>
                </div>
                <div>
                    <textarea 
                        placeholder="Komentarz (opcjonalnie)"
                        onChange={(e) =>
                            setOrder(prev => ({
                                ...prev,
                                comment: e.target.value
                            }))
                        }
                    ></textarea>
                </div>
                <button disabled={isUserSubmitOrder} onClick={() => saveOrder()}>{isUserSubmitOrder ? "Wysyłanie..." : "Wyślij"}</button>
                <h3>{error}</h3>
            </section>
            <h4>
                Można wysyłać pliki tylko w następujących formatach: 
                .pdf, .doc, .docx, .xls, .xlsx, .jpg, .jpeg, .png, .webp, .tiff, .zip 
                (maksymalnie do 60MB). 
            </h4>
        </div>
    )
}

export default SendFile;