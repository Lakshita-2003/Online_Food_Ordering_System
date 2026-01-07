import API from "../api";

export default function Cart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const payNow = async () => {
    const res = await API.post("/payment", { amount: total });

    const options = {
      key: "YOUR_RAZORPAY_KEY_ID",
      amount: res.data.amount,
      currency: "INR",
      name: "Food Order",
      order_id: res.data.id,
      handler: () => {
        alert("Payment successful");
        localStorage.removeItem("cart");
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="container">
      <h2>Cart</h2>

      {cart.map((item, i) => (
        <p key={i}>
          {item.name} - ₹{item.price}
        </p>
      ))}

      <h3>Total: ₹{total}</h3>
      <button onClick={payNow}>Pay Now</button>
    </div>
  );
}
