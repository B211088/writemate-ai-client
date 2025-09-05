import React from 'react'
import { loginWithGoogle } from '../services/auth.service';

const LoginPage = () => { 
    const handleLogin = async () => {
    try {
      const result = await loginWithGoogle();
      alert(`Xin chào ${result.user.displayName}`);
    } catch (err) {
      alert("Đăng nhập Google thất bại!");
    }
  };
  return (
    <button
      onClick={handleLogin}
      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
    >
      Đăng nhập với Google
    </button>
  )
}

export default LoginPage