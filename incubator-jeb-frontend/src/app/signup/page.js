"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';
import { faGoogle } from '@fortawesome/free-brands-svg-icons/faGoogle';

const SignUp = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [startup_name, setStartup_name] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch('http://127.0.0.1:8000/authentication/register/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name, role, startup_name }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Registration failed: ${errorData.detail || 'Unknown error'}`);
      }

      const data = await response.json();
      alert('Registration successful! Please log in.');
      window.location.href = '/login'; // Redirect to login page
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-8 w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-white">
          <span className="bg-gradient-to-r text-transparent bg-[#F18585] bg-clip-text">SignUp</span>
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-1">
            <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2" required>
              Name
            </label>
            <div>
              <input
                id="name"
                type="text"
                autoComplete="off"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:shadow-outline"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mb-1">
            <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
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
                required
              />
            </div>
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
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
                required
              />
            </div>
          </div>
          <div className="mb-6">
            <label htmlFor="role" className="block text-gray-700 text-sm font-bold mb-2">
              Role
            </label>
            <div>
              <select
                id="role"
                className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="" disabled>Select a role</option>
                <option value="founder">Founder</option>
                <option value="investor">Investor</option>
              </select>
            </div>
            {role === 'founder' && (
              <div className="mt-4 space-y-4">
                <div>
                  <label htmlFor="startupName" className="block text-gray-700 text-sm font-bold mb-2">
                    Startup Name
                  </label>
                  <input
                    id="startupName"
                    type="text"
                    autoComplete="off"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:shadow-outline"
                    placeholder="Enter your startup name"
                    value={startup_name}
                    onChange={(e) => setStartup_name(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="startupDescription" className="block text-gray-700 text-sm font-bold mb-2">
                    Startup Description
                  </label>
                  <textarea
                    id="startupDescription"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:shadow-outline"
                    placeholder="Describe your startup"
                  />
                </div>
                <div>
                  <label htmlFor="foundingDate" className="block text-gray-700 text-sm font-bold mb-2">
                    Founding Date
                  </label>
                  <input
                    id="foundingDate"
                    type="date"
                    className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:shadow-outline"
                  />
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center justify-center">
            <button
              type="submit"
              className="bg-[#F18585] from-blue-500 to-purple-500 hover:bg-[#F49C9C] hover:to-purple-700 text-white font-bold py-3 px-4 rounded focus:shadow-outline w-full"
            >
              SignUp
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
          Do you have an account?{' '}
          <Link href="/login" className="text-blue-500 hover:underline px-1">
            Login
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

export default SignUp;