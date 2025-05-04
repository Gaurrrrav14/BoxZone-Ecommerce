import React, { useEffect, useState } from 'react';

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      let res = await fetch('/api/getallorders');
      let data = await res.json();
      setOrders(data.orders);
    };
    fetchOrders();
  }, []);

  if (!orders.length) {
    return <div className="text-center mt-10 text-xl">No orders found!</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold my-6 text-center">All Orders</h1>

      {orders.map((order) => (
        <div key={order._id} className="border p-6 my-6 rounded-lg shadow-md">
          <h2 className="text-2xl mb-2 font-semibold">Order ID: {order._id}</h2>
          <p className="mb-2">User ID: {order.userId}</p>
          <p className="mb-2">Total Amount: ₹{order.amount}</p>
          <p className="mb-4">Status: {order.status}</p>

          <h3 className="text-xl mb-2 font-bold">Items:</h3>
          <ul className="list-disc pl-5">
            {order.products.map((prod, index) => (
              <li key={index} className="mb-1">
                <strong>Product ID:</strong> {prod.productId} — <strong>Qty:</strong> {prod.quantity}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Orders;
