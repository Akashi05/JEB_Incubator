"use client"
import React, { useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';
import { faGoogle } from '@fortawesome/free-brands-svg-icons/faGoogle';

const LogInForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch('http://127.0.0.1:8000/authentication/login/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        throw new Error('Login failed: enter your details correctly');
      }
      const data = await response.json();
      const token = data.token; 
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({
        id: data.user.id,
        email: data.user.email,
        name: data.user.name,
        role: data.user.role,
      }));
      window.location.href = '/startups'; 
    } catch (err) {
      setError(err.message);
    }
  };
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-8 w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-white">
          <span className="bg-gradient-to-r text-transparent bg-[#C174F2] bg-clip-text">LogIn</span>
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
              <FontAwesomeIcon icon={faEnvelope} className="mr-2 inline-block w-3.5" />
              Email
            </label>
            <div>
              <input
                id="email"
                type="email"
                autoComplete="off"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:shadow-outline"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
              <FontAwesomeIcon icon={faLock} className="mr-2 inline-block w-3.5" />
              Password
            </label>
            <div>
              <input
                id="password"
                type="password"
                autoComplete="off"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:shadow-outline"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center justify-center">
            <button
              type="submit"
              className="bg-[#C174F2] from-blue-500 to-purple-500 hover:bg-[#EED5FB] hover:to-purple-700 text-white font-bold py-3 px-4 rounded focus:shadow-outline w-full"
            >
              Login
            </button>
          </div>
          {error && <p className="text-red-500 text-center mt-2">{error}</p>}
          <div className="text-center mt-4">
            <Link href="/" className="text-gray-600 hover:underline">
              Forgot Password ?
            </Link>
          </div>
        </form>
        <p className="text-center text-gray-600 mt-6">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="text-blue-500 hover:underline">
            Sign up
          </Link>
        </p>
        <div className="mt-4">
          <p className="text-center text-gray-600">or log in with:</p>
          <div className="flex justify-center mt-2">
            <Link href="/" className="bg-black hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mx-2">
              <FontAwesomeIcon icon={faGoogle} className="w-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogInForm;