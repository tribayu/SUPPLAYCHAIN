import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://127.0.0.1:8000/api/register', {
                name,
                email,
                password,
                password_confirmation: passwordConfirmation,
            });
            // Redirect to login page after successful registration
            navigate('/login');
        } catch (error) {
            console.error('Registration failed:', error.response.data);
            // Anda bisa menampilkan pesan error di sini
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-header">
                <div className="icon">🛡️</div>
                <h2>Daftar Admin Baru</h2>
                <p>Buat akun Administrator</p>
            </div>
            <form className="auth-form" onSubmit={handleSubmit}>
                <h3>Registrasi Admin</h3>
                <div className="input-group">
                    <input type="text" placeholder="Nama Lengkap" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="input-group">
                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                <div className="input-group">
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>
                <div className="input-group">
                    <input type="password" placeholder="Konfirmasi Password" value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} required />
                </div>
                <div className="form-options">
                    <div className="checkbox-group">
                        <input type="checkbox" id="terms" required />
                        <label htmlFor="terms">Saya setuju dengan <a href="#">syarat dan ketentuan</a> administrator</label>
                    </div>
                </div>
                <button type="submit" className="submit-btn">Masuk</button>
                <div className="switch-auth">
                    Belum punya akun Admin? <Link to="/login">Daftar sekarang</Link>
                </div>
            </form>
        </div>
    );
};

export default Register;
