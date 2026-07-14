import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "./admin-panel.css";

const Orders = () => {
    const { id } = useParams();

    const [order, setOrder] = useState(null);
    const [filePath, setFilePath] = useState('');


    const names = {
        bw: "Czarno-biały",
        color: "Kolorowy",

        new: "Nowe",
        ready: "Gotowe",
        picked_up: "Odebrane",
    }

    useEffect(() => {
        async function checkAdmin() {
            try {
                const res = await fetch(
                    `/api/checkForOrder/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("tokenForAdmin")}`
                        }
                    }
                );
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data?.message || 'Error');
                }

                setOrder(data);

                console.log(data);

            } catch (error) {
                console.log(error.message);
            }
        }
        checkAdmin();


    }, [id]);

    function newStatusOfOrder() {
        let newStatus;

        if (order.status === "new") {
            newStatus = 'ready';
        }
        else if (order.status === "ready") {
            newStatus = 'picked_up';
        }
        else if (order.status === "picked_up") {
            return;
        }

        async function newStatusOfOrderFun () {
           try {
                const res = await fetch(
                    `http://192.168.0.157:3000/newStatusOfOrder/${id}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${localStorage.getItem("tokenForAdmin")}`
                        },
                        body: JSON.stringify({newStatus}),
                    }
                );
                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data?.message || 'Error');
                }

                setOrder(data);

            } catch (error) {
                console.log(error.message);
            } 
        }

        newStatusOfOrderFun();
    }

    return(
        <div id="orders-container">

            <Link to={"/adminPanel"}>Admin panel</Link>

            {order && (
                <div>
                    <h1>Zamówienie #{order.id}</h1>

                    <p><b>Status:</b> { names[order.status] }</p>

                    <p><b>Imię klienta:</b> {order.client_name}</p>
                    <p><b>Nazwisko klienta:</b> {order.client_secondname}</p>
                    <p><b>Numer telefonu:</b> {order.client_phone}</p>

                    <p><b>Rodzaj druku:</b> { names[order.print_type] }</p>
                    <p><b>Format papieru:</b> {order.paper_format}</p>
                    <p><b>Liczba kopii:</b> {order.copies}</p>

                    <p><b>Komentarz:</b> {order.comment || "Brak"}</p>

                    <p><b>Nazwa pliku:</b> {order.file_name}</p>

                    <p>
                        <b>Data utworzenia:{" "}</b>
                        {new Date(order.created_at).toLocaleString("pl-PL")}
                    </p>

                    <h3>Plik:</h3>

                    <a 
                        href={`http://192.168.0.157:3000/uploads/${order.file_path}`}
                        download
                    >
                        {order.file_name}
                    </a>

                    <br />

                    { order.status !== "picked_up" && (<h4>Następny status:</h4>)}

                    <button disabled={order.status === "picked_up"} onClick={() => newStatusOfOrder()}>
                        {order.status === "new" && (<>Gotowe</>)}
                        {order.status === "ready" && (<>Odebrane</>)}
                        {order.status === "picked_up" && (<>Już odebrane</>)}
                    </button>
                </div>
            )}
        </div>
    )
};

export default Orders;