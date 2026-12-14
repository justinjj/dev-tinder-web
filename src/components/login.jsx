import React from 'react'
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addUser } from '../store/userSlice';
import { useNavigate } from 'react-router-dom';
import { API_ENDPOINTS, BASE_API_URL } from '../utils/constants';

const Login = () => {
  const [email, setEmail] = useState('abdul@yopmail.com');
  const [password, setPassword] = useState('Pass@1234');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const handleLogin = async () => {
    try {
      const response =await fetch(`${BASE_API_URL}${API_ENDPOINTS.LOGIN}`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          emailId: email,
          password: password,
        }),
      });

      if (!response.ok) {
        throw new Error('Login failed', response.json());
      }

      const data = await response.json();

      if (data.data) {
        dispatch(addUser(data.data));
        console.log('User data added to Redux store:', data.data);
        navigate('/profile');
      }


    } catch (error) {
      console.error('Error during login:', error);
    }


  };

  return (
    <div className="flex justify-center items-center">
      <div className="card bg-base-100 w-96 shadow-sm mt-20">
        <div className="card-body items-center text-center">
          <h2 className="card-title">Login</h2>
          <fieldset className="fieldset">
            <label className="label" htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              className="input" 
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} />
          </fieldset>
          <fieldset className="fieldset">
              <label className="label" htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password" 
                className="input" 
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)} />
            </fieldset>
          <div className="card-actions">
            <button className="btn btn-primary" onClick={handleLogin}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login