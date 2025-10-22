import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/login', {
                email,
                password,
            });
            // Simpan token ke local storage atau state management
            localStorage.setItem('token', response.data.access_token);
            // Arahkan ke halaman dashboard (misalnya)
            alert('Login Berhasil!');
            // navigate('/dashboard');
        } catch (error) {
            console.error('Login failed:', error.response.data);
            alert(error.response.data.message || 'Login Gagal!');
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-header">
                <div className="icon">🛡️</div>
                <h2>Admin Panel</h2>
                <p>SupplyChain UMKM</p>
            </div>
            <form className="auth-form" onSubmit={handleSubmit}>
                <h3>Login Admin</h3>
                <div className="input-group">
                    <input type="email" placeholder="Email Admin" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="input-group">
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <div className="form-options">
                    <div className="checkbox-group">
                        <input type="checkbox" id="remember" />
                        <label htmlFor="remember">Ingatkan saya</label>
                    </div>
                    <a href="#">Lupa password?</a>
                </div>
                <button type="submit" className="submit-btn">Masuk</button>
                <div className="switch-auth">
                    Belum punya akun Admin? <Link to="/register">Daftar sekarang</Link>
                </div>
            </form>
        </div>
    );
};

export default Login;
