import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

const OrderPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!id) return;
    const fetchOrder = async () => {
      let res = await fetch(`/api/getorder?id=${id}`);
      let data = await res.json();
      setOrder(data.order);
    };
    fetchOrder();
  }, [id]);

  if (!order) {
    return <div>Loading your order...</div>;
  }

  return (
    <section className="text-gray-600 body-font overflow-hidden">
      <div className="container px-5 py-24 mx-auto">
        <div className="lg:w-4/5 mx-auto flex flex-wrap">
          <div className="lg:w-1/2 w-full lg:pr-10 lg:py-6 mb-6 lg:mb-0">
            <h2 className="text-sm title-font text-gray-500 tracking-widest">BoxZone.com</h2>
            <h1 className="text-gray-900 text-3xl title-font font-medium mb-4">Order Id: #{order._id}</h1>
            <p className="leading-relaxed mb-4">Your order has been successfully placed.</p>

            <div className="flex mb-4">
              <div className="flex-grow text-center py-2 text-lg px-1">Item Description</div>
              <div className="flex-grow text-center border-gray-300 py-2 text-lg px-1">Quantity</div>
            </div>

            {order.products.map((prod, index) => (
              <div key={index} className="flex border-t border-gray-200 py-2">
                <span className="text-gray-500">{prod.productId}</span>
                <span className="ml-auto text-gray-900">{prod.quantity}</span>
              </div>
            ))}

            <div className="flex flex-col mt-6">
              <span className="title-font font-medium text-2xl text-gray-900">
                SubTotal: ₹{order.amount}
              </span>
            </div>
          </div>
          <img alt="ecommerce" className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded" src="/5631827.jpg"/>
        </div>
      </div>
    </section>
  );
};

export default OrderPage;
