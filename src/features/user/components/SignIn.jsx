import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import Button from '../../../components/Button';
import { loginSuccess } from "../store/authSlice";

function SignIn() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const from = location.state?.from || "/";

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await axios.post("http://localhost:3001/api/v1/user/signin", formData);

        const { id, email, jwt } = response?.data?.data;

        localStorage.setItem("auth", JSON.stringify({ user: { id, email }, token: jwt }));

        dispatch(loginSuccess({
          user: {id, email},
          token: jwt,
        }));

        navigate(from, { replace: true });
        
    } catch(error) {
        console.log(error.response?.data?.error?.explanation || error.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="max-w-md w-full p-6 border border-gray-400 rounded-xl shadow space-y-4 bg-white">
        <h2 className="text-2xl font-bold text-center">Sign In</h2>
        
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          className="w-full border border-gray-400  px-3 py-2 rounded"
        />
        
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
          className="w-full border border-gray-400 px-3 py-2 rounded"
        />
        
        <Button label="Sign In" handleChange={handleSubmit}/>
      </form>
    </div>
  );
}

export default SignIn;
