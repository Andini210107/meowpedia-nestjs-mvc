import React, { useState } from 'react';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/$/, '');

const AUTH_URL = `${API_BASE_URL}/auth`;

export default function AuthPanel({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`${AUTH_URL}/${mode}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(', ')
            : data.message || 'Terjadi kesalahan.'
        );
      }

      if (mode === 'register') {
        setMessage('Registrasi berhasil! Silakan login dengan akunmu.');
        setIsError(false);
        setMode('login');
        setPassword('');
      } else {
        onLogin(data);
      }
    } catch (error) {
      setMessage(error.message);
      setIsError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <a className="auth-brand" href="#beranda">
          meow<span>pedia</span>
        </a>

        <p className="eyebrow">CAT LOVERS CLUB</p>

        <h1>
          {mode === 'login'
            ? 'Selamat datang kembali!'
            : 'Gabung bersama kami!'}
        </h1>

        <p className="auth-description">
          {mode === 'login'
            ? 'Login untuk menjelajahi dunia Meowpedia dan mengelola data ras kucing.'
            : 'Buat akun Meowpedia untuk mulai menjelajahi dan mengelola koleksi ras kucing.'}
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => {
              setMode('login');
              setMessage('');
            }}
          >
            Login
          </button>

          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            onClick={() => {
              setMode('register');
              setMessage('');
            }}
          >
            Register
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="nama@email.com"
            autoComplete="email"
            required
          />

          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimal 8 karakter"
            autoComplete={
              mode === 'login' ? 'current-password' : 'new-password'
            }
            minLength={8}
            maxLength={72}
            required
          />

          {message && (
            <p className={`auth-message ${isError ? 'error' : 'success'}`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            className="button button-dark auth-submit"
            disabled={loading}
          >
            {loading
              ? 'Memproses...'
              : mode === 'login'
                ? 'Login ke Meowpedia'
                : 'Buat Akun'}
          </button>
        </form>

        <p className="auth-footer">
          Temukan sahabat berbulu dan kenali dunia mereka.
          <span> 🐾</span>
        </p>
      </section>
    </main>
  );
}