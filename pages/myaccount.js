import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

const MyAccount = () => {
  const router = useRouter();
  const [user, setUser] = useState({ name: '', email: '' });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
    } else {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        try {
          const userObj = JSON.parse(storedUser); // Try parsing as JSON
          setUser(userObj);
        } catch (error) {
          // If not JSON, assume it's plain email string
          setUser({ name: 'Guest', email: storedUser });
        }
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6 text-center">My Account</h1>

      <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6">
        <div className="mb-4">
          <h2 className="text-xl font-semibold mb-2">Account Details</h2>
          <p><strong>Name:</strong> {user.name || 'Guest'}</p>
          <p><strong>Email:</strong> {user.email || 'Not Available'}</p>
        </div>

        <div className="flex flex-col gap-4 mt-6">
          <button
            onClick={() => router.push('/orders')}
            className="bg-purple-600 text-white py-2 rounded hover:bg-purple-800"
          >
            View My Orders
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyAccount;
