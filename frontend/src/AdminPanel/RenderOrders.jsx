import { Link } from "react-router-dom";

const RenderOrders = ({ order }) => {

    const names = {
        new: "Nowe",
        ready: "Gotowe",
        picked_up: "Odebrane",
    }

    const classForTR = 
        order.status === "ready" ? "ready" :
        order.status === "picked_up" ? "picked_up" : "";

    return (
        <tr className={classForTR}>
            <td>{order.id}</td>
            <td>{order.client_name + " " + order.client_secondname}</td>
            <td>{names[order.status]}</td>
            <td>{new Date(order.created_at).toLocaleString("pl-PL")}</td>
            <td><Link to={`/adminPanel/orders/${order.id}`}>+</Link></td>
        </tr>
    )
}

export default RenderOrders;