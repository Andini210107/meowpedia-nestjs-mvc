import React from 'react';

export default function Header({
  dark,
  onToggleTheme,
  user,
  onLogout,
}) {
  return (
    <header className="site-header">
      <nav className="nav wrap">
        <a className="brand" href="#beranda">
          <span className="brand-icon">🐱</span>
          <span>
            <b>
              meow<span>pedia</span>
            </b>
            <small>CAT LOVERS CLUB</small>
          </span>
        </a>

        <div className="nav-links">
          <a href="#ras-kucing">Ras Kucing</a>
          <a href="#panduan">Panduan</a>
          <a href="#artikel">Artikel</a>
          <a href="#adopsi">Adopsi</a>
        </div>

        <div className="nav-actions">
          <span className="header-user">
            {user?.email || 'Pengguna'}
          </span>

          <button
            type="button"
            className="icon-button"
            onClick={onToggleTheme}
            aria-label="Ganti tema"
            aria-pressed={dark}
          >
            {dark ? '☀️' : '🌙'}
          </button>

          <button
            type="button"
            className="button button-dark nav-logout"
            onClick={onLogout}
          >
            Logout
          </button>
        </div>
      </nav>
    </header>
  );
}