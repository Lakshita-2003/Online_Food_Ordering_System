import { useEffect, useState } from "react";
import API from "../api";

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    API.get("/orders", {
      headers: { Authorization: token }
    }).then(res => setOrders(res.data));
  }, []);

  const markDelivered = async (id) => {
    await API.put(`/orders/${id}`, {}, {
      headers: { Authorization: token }
    });
    alert("Delivered");
    window.location.reload();
  };

  return (
    <div className="dashboard">
      <h2>Admin Orders</h2>

      {orders.map(order => (
        <div key={order._id}>
          <p>{order.userEmail} - {order.status}</p>
          {order.status !== "Delivered" && (
            <button onClick={() => markDelivered(order._id)}>
              Mark Delivered
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
