import React, { useState } from "react";
import { useRouter } from "next/router";
import { ToastContainer, toast } from 'react-toastify';

import { AiFillPlusSquare, AiFillMinusSquare, AiFillShopping } from "react-icons/ai";
import Link from "next/link";

const Checkout = ({ cart, addToCart, removeFromCart, clearCart, subTotal }) => {

  const router = useRouter(); // NEW
  // Form states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    setLoading(true);

    const randomUserId = Math.random().toString(36).substr(2, 9);

    const orderData = {
      userId: randomUserId, // TODO: Replace with real logged-in user ID
      products: Object.keys(cart).map((key) => ({
        productId: key,
        quantity: cart[key].qty,
      })),
      address: `${address}, ${city}, ${stateName} - Phone: ${phone}`,
      amount: subTotal,
      email: email,
      name: `${firstName} ${lastName}`,
    };

    let res = await fetch('/api/postorder', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    });

    let response = await res.json();
    setLoading(false);

    if (response.success) {
      clearCart();
      toast.success('Order placed successfully!', { position: "top-center", autoClose: 1300, hideProgressBar: false, closeOnClick: true, pauseOnHover: true, draggable: true, progress: undefined});
      // You can also redirect using router.push("/order");
      router.push(`/order?id=${response.order._id}`);
    } else {
      toast.error('Order could not be placed successfully.', { position: "top-center", autoClose: 1300, hideProgressBar: false, closeOnClick: true, pauseOnHover: true, draggable: true, progress: undefined});
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-center my-4">Check Out</h1>

      <form className="px-4 md:px-48">
        <h5 className="my-4">1. Delivery Details</h5>
        <div className="grid gap-6 mb-6 md:grid-cols-2">
          <div>
            <label htmlFor="first_name" className="block mb-2 text-sm text-gray-900">First name</label>
            <input type="text" id="first_name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full bg-white rounded border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 text-base outline-none text-gray-700 py-1 px-3 leading-transition-colors duration-200 ease-in-out" placeholder="John" required />
          </div>
          <div>
            <label htmlFor="last_name" className="block mb-2 text-sm text-gray-900">Last name</label>
            <input type="text" id="last_name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full bg-white rounded border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 text-base outline-none text-gray-700 py-1 px-3 leading-transition-colors duration-200 ease-in-out" placeholder="Doe" />
          </div>
          <div>
            <label htmlFor="email" className="block mb-2 text-sm text-gray-900">Email</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-white rounded border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 text-base outline-none text-gray-700 py-1 px-3 leading-transition-colors duration-200 ease-in-out" placeholder="email@gmail.com" required />
          </div>
          <div>
            <label htmlFor="phone" className="block mb-2 text-sm text-gray-900">Phone number</label>
            <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-white rounded border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 text-base outline-none text-gray-700 py-1 px-3 leading-transition-colors duration-200 ease-in-out" placeholder="123-45-678" required />
          </div>
          <div>
            <label htmlFor="city" className="block mb-2 text-sm text-gray-900">City</label>
            <input type="text" id="city" value={city} onChange={(e) => setCity(e.target.value)} className="w-full bg-white rounded border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 text-base outline-none text-gray-700 py-1 px-3 leading-transition-colors duration-200 ease-in-out" placeholder="City" required />
          </div>
          <div>
            <label htmlFor="state" className="block mb-2 text-sm text-gray-900">State</label>
            <input type="text" id="state" value={stateName} onChange={(e) => setStateName(e.target.value)} className="w-full bg-white rounded border border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 text-base outline-none text-gray-700 py-1 px-3 leading-transition-colors duration-200 ease-in-out" placeholder="State" required />
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="address" className="block mb-2 text-sm text-gray-900">Address</label>
          <textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" rows="4" placeholder="Enter your address" required />
        </div>
      </form>

      <div className="px-4 md:px-48">
        <h5 className="my-4">2. Review Cart Item(s)</h5>

        <div className="sidebar p-2 pl-8 bg-purple-50 z-10">
          <ol className="list-decimal px-4">
            {Object.keys(cart).length === 0 && (
              <div className="m-1 text-center">No Items in Cart.</div>
            )}
            {Object.keys(cart).map((k) => (
              <li key={k} className="hover:text-black">
                <div className="item flex my-5">
                  <div className="font-semibold text-sm">
                    {cart[k].name} ({cart[k].size}/{cart[k].variant})
                  </div>
                  <div className="w-1/3 flex font-semibold text-center justify-center items-center text-lg">
                    <AiFillMinusSquare
                      onClick={() => removeFromCart(k, 1, cart[k].price, cart[k].name, cart[k].size, cart[k].variant)}
                      className="text-purple-600"
                    />
                    <span className="mx-2">{cart[k].qty}</span>
                    <AiFillPlusSquare
                      onClick={() => addToCart(k, 1, cart[k].price, cart[k].name, cart[k].size, cart[k].variant)}
                      className="text-purple-600"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <span className="font-bold py-2">SubTotal: ₹{subTotal}</span>
          <div className="flex items-start my-4">
            <div className="flex items-center h-5">
              <input id="remember" type="checkbox" value="" className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300" required />
            </div>
            <label htmlFor="remember" className="ml-2 text-sm text-gray-900">I agree with the <a href="#" className="text-blue-600 hover:underline">terms and conditions</a>.</label>
          </div>

          <div className="flex mt-2">
            <button
              onClick={handlePay}
              disabled={loading}
              type="button"
              className="text-white bg-purple-600 hover:bg-purple-950 focus:ring-4 focus:outline-none focus:ring-[#FF9119]/50 font-medium rounded-lg text-sm px-5 py-2 text-center inline-flex items-center mr-2 mb-2"
            >
              {loading ? "Processing..." : `Pay ₹${subTotal}`}
            </button>
            <button
              onClick={() => clearCart()}
              type="button"
              className="text-white bg-purple-600 hover:bg-purple-950 focus:ring-4 focus:outline-none focus:ring-[#FF9119]/50 font-medium rounded-lg text-sm px-5 py-2 text-center inline-flex items-center mr-2 mb-2"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
