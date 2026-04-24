import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { login, type LoginRequest } from '../services/api';
import BuyCorn from './BuyCorn';
import './Login.css';

export default function Login() {
  const [username, setUsername] = useState(''); 
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data: LoginRequest = { username, password };
      const response = await login(data);
      
      localStorage.setItem('token', response.token);
      
      Swal.fire({
        title: 'Welcome!',
        text: 'Login successful',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false
      });

      setIsLoggedIn(true);
    } catch (err: unknown) {
      let message = 'Could not connect to the server';
      
      if (axios.isAxiosError(err)) {
        message = err.response?.status === 401 
          ? 'Invalid username or password' 
          : 'Error connecting to the farm';
      }

      Swal.fire({
        title: 'Error',
        text: message,
        icon: 'error',
        confirmButtonText: 'Try Again'
      });
    } finally {
      setLoading(false);
    }
  };

  if (isLoggedIn) {
    return <BuyCorn />;
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Bob's Corn Shop</h2>
        
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="e.g. bob_client"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
          />
        </div>
        
        <button type="submit" disabled={loading} className="login-button">
          {loading ? 'Authenticating...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}